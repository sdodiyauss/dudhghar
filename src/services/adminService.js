import prisma from '@/lib/prisma';

async function getOwnedShop(ownerId) {
  const shop = await prisma.dudhaghar.findFirst({
    where: { ownerId },
  });

  if (!shop) {
    const err = new Error('No DudhGhar shop is assigned to your admin account.');
    err.statusCode = 404;
    throw err;
  }

  return shop;
}

export async function getAdminShopDashboard(ownerId) {
  const shop = await getOwnedShop(ownerId);

  const [totalOrders, pendingOrders, activeSubscriptions, totalProducts, revenueAgg] =
    await Promise.all([
      prisma.order.count({ where: { dudhagharId: shop.id } }),
      prisma.order.count({
        where: { dudhagharId: shop.id, status: { in: ['CONFIRMED', 'OUT_FOR_DELIVERY'] } },
      }),
      prisma.subscription.count({ where: { dudhagharId: shop.id, status: 'ACTIVE' } }),
      prisma.product.count({ where: { dudhagharId: shop.id, isActive: true } }),
      prisma.order.aggregate({
        where: { dudhagharId: shop.id, status: { not: 'CANCELLED' } },
        _sum: { total: true },
      }),
    ]);

  return {
    shop,
    stats: {
      totalOrders,
      pendingOrders,
      activeSubscriptions,
      totalProducts,
      totalRevenue: revenueAgg._sum.total || 0,
    },
  };
}

export async function updateOwnedShop(ownerId, data) {
  const shop = await getOwnedShop(ownerId);
  return prisma.dudhaghar.update({
    where: { id: shop.id },
    data,
  });
}

export async function listShopProducts(ownerId) {
  const shop = await getOwnedShop(ownerId);
  return prisma.product.findMany({
    where: { dudhagharId: shop.id },
    orderBy: { createdAt: 'desc' },
    include: {
      category: { select: { id: true, slug: true, name: true } },
      sizes: { orderBy: { sortOrder: 'asc' } },
    },
  });
}

export async function createShopProduct(ownerId, data) {
  const shop = await getOwnedShop(ownerId);
  const baseSlug = (data.slug || data.name)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  const uniqueSlug = `${baseSlug}-${Date.now().toString(36)}`;

  const { sizes, ...productData } = data;

  return prisma.product.create({
    data: {
      ...productData,
      slug: uniqueSlug,
      dudhagharId: shop.id,
      inStock: productData.availableQty > 0 ? productData.inStock : false,
      sizes: sizes?.length
        ? {
            create: sizes.map((s, idx) => ({
              label: s.label,
              price: s.price,
              originalPrice: s.originalPrice || null,
              sortOrder: idx + 1,
            })),
          }
        : undefined,
    },
    include: { sizes: true, category: true },
  });
}

export async function updateShopProduct(ownerId, productId, data) {
  const shop = await getOwnedShop(ownerId);
  const existing = await prisma.product.findFirst({
    where: { id: productId, dudhagharId: shop.id },
  });

  if (!existing) {
    const err = new Error('Product not found in your DudhGhar.');
    err.statusCode = 404;
    throw err;
  }

  const { sizes: _sizes, slug: _slug, ...updates } = data;
  if (typeof updates.availableQty === 'number' && updates.availableQty <= 0) {
    updates.availableQty = 0;
    updates.inStock = false;
  }

  return prisma.product.update({
    where: { id: existing.id },
    data: updates,
    include: { sizes: true, category: true },
  });
}

export async function listShopOrders(ownerId, { status, page = 1, limit = 20 }) {
  const shop = await getOwnedShop(ownerId);
  const safePage = Math.max(1, Number(page) || 1);
  const safeLimit = Math.min(50, Math.max(1, Number(limit) || 20));
  const skip = (safePage - 1) * safeLimit;

  const where = { dudhagharId: shop.id };
  if (status) where.status = status;

  const [orders, total] = await Promise.all([
    prisma.order.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip,
      take: safeLimit,
      include: { items: true },
    }),
    prisma.order.count({ where }),
  ]);

  return {
    orders,
    meta: { page: safePage, limit: safeLimit, total, totalPages: Math.ceil(total / safeLimit) },
  };
}

export async function updateShopOrder(ownerId, orderId, data) {
  const shop = await getOwnedShop(ownerId);
  const order = await prisma.order.findFirst({
    where: { id: orderId, dudhagharId: shop.id },
  });

  if (!order) {
    const err = new Error('Order not found for your DudhGhar.');
    err.statusCode = 404;
    throw err;
  }

  return prisma.order.update({
    where: { id: order.id },
    data,
    include: { items: true },
  });
}

export async function listShopSubscriptions(ownerId) {
  const shop = await getOwnedShop(ownerId);
  return prisma.subscription.findMany({
    where: { dudhagharId: shop.id },
    orderBy: { createdAt: 'desc' },
    include: {
      user: { select: { id: true, name: true, phone: true, email: true } },
    },
  });
}
