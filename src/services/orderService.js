import prisma from '@/lib/prisma';
import { validateCouponCode } from '@/services/catalogService';

const FREE_DELIVERY_THRESHOLD = 300;
const DELIVERY_FEE = 30;

export async function findDudhagharByPincode(pincode) {
  const shops = await prisma.dudhaghar.findMany({
    where: { isActive: true, isVerified: true },
    select: { id: true, pincode: true, servicePincodes: true },
  });

  if (!shops.length) return null;

  if (pincode) {
    const matched = shops.find((shop) => {
      if (shop.pincode === pincode) return true;
      const list = Array.isArray(shop.servicePincodes) ? shop.servicePincodes : [];
      return list.includes(pincode);
    });
    if (matched) return matched.id;
  }

  return shops[0].id;
}

export async function createOrder(userId, payload) {
  const productIds = [...new Set(payload.items.map((i) => i.productId))];
  const productSlugs = [...new Set(payload.items.map((i) => i.slug).filter(Boolean))];
  const dbProducts = await prisma.product.findMany({
    where: {
      isActive: true,
      OR: [
        { id: { in: productIds } },
        ...(productSlugs.length ? [{ slug: { in: productSlugs } }] : []),
      ],
    },
    include: { sizes: true },
  });

  const productById = new Map(dbProducts.map((p) => [p.id, p]));
  const productBySlug = new Map(dbProducts.map((p) => [p.slug, p]));
  const orderItemsData = [];
  const decrementItems = [];
  let subtotal = 0;

  for (const item of payload.items) {
    const product = productById.get(item.productId) || (item.slug ? productBySlug.get(item.slug) : null);
    if (!product) {
      const err = new Error('One or more selected products are no longer available.');
      err.statusCode = 400;
      throw err;
    }

    if (!product.inStock || product.availableQty < item.quantity) {
      const err = new Error(`Insufficient stock for ${product.name}.`);
      err.statusCode = 400;
      throw err;
    }

    const sizeObj = product.sizes.find((s) => s.label === item.size);
    const unitPrice = sizeObj ? sizeObj.price : product.price;
    subtotal += unitPrice * item.quantity;

    decrementItems.push({ dbProductId: product.id, quantity: item.quantity });
    orderItemsData.push({
      productId: product.id,
      productName: product.name,
      size: item.size,
      quantity: item.quantity,
      unitPrice,
      image: product.image,
    });
  }

  let discount = 0;
  let appliedCouponCode = null;
  if (payload.couponCode) {
    const couponResult = await validateCouponCode(payload.couponCode, subtotal);
    if (!couponResult.valid) {
      const err = new Error(couponResult.message);
      err.statusCode = 400;
      throw err;
    }
    discount = couponResult.discount;
    appliedCouponCode = couponResult.coupon.code;
  }

  const deliveryFee = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const total = Math.max(0, subtotal - discount + deliveryFee);
  const dudhagharId = await findDudhagharByPincode(payload.pincode);

  const deliveryAddress = `${payload.houseNo}, ${payload.street}, ${payload.area}, ${payload.city}, ${payload.state} - ${payload.pincode}`;
  const orderNumber = `DG-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
  const deliveryDate = new Date(payload.deliveryDate);

  return prisma.$transaction(async (tx) => {
    for (const item of decrementItems) {
      const updated = await tx.product.update({
        where: { id: item.dbProductId },
        data: { availableQty: { decrement: item.quantity } },
        select: { id: true, availableQty: true },
      });

      if (updated.availableQty <= 0) {
        await tx.product.update({
          where: { id: updated.id },
          data: { availableQty: 0, inStock: false },
        });
      }
    }

    return tx.order.create({
      data: {
        orderNumber,
        userId: userId || null,
        dudhagharId,
        customerName: payload.customerName,
        customerPhone: payload.customerPhone,
        customerEmail: payload.customerEmail,
        deliveryAddress,
        deliveryDate,
        estimatedDelivery: deliveryDate,
        deliverySlot: payload.deliverySlot,
        instructions: payload.instructions || null,
        paymentMethod: payload.paymentMethod,
        paymentStatus: 'PENDING',
        status: 'CONFIRMED',
        couponCode: appliedCouponCode,
        subtotal,
        deliveryFee,
        discount,
        total,
        items: { create: orderItemsData },
      },
      include: { items: true },
    });
  });
}

export async function listUserOrders(userId, page = 1, limit = 10) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeLimit = Math.min(50, Math.max(1, Number(limit) || 10));
  const skip = (safePage - 1) * safeLimit;

  const [orders, total] = await Promise.all([
    prisma.order.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      skip,
      take: safeLimit,
      include: { items: true },
    }),
    prisma.order.count({ where: { userId } }),
  ]);

  return {
    orders,
    meta: { page: safePage, limit: safeLimit, total, totalPages: Math.ceil(total / safeLimit) },
  };
}

export async function getUserOrderById(userId, orderId) {
  return prisma.order.findFirst({
    where: {
      userId,
      OR: [{ id: orderId }, { orderNumber: orderId }],
    },
    include: { items: true },
  });
}
