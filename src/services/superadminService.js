import prisma from '@/lib/prisma';

export async function getPlatformOverview() {
  const [totalUsers, totalShops, totalOrders, activeSubscriptions, pendingInquiries, revenueAgg] =
    await Promise.all([
      prisma.user.count(),
      prisma.dudhaghar.count(),
      prisma.order.count(),
      prisma.subscription.count({ where: { status: 'ACTIVE' } }),
      prisma.contactInquiry.count({ where: { status: 'NEW' } }),
      prisma.order.aggregate({
        where: { status: { not: 'CANCELLED' } },
        _sum: { total: true },
      }),
    ]);

  return {
    stats: {
      totalUsers,
      totalShops,
      totalOrders,
      activeSubscriptions,
      pendingInquiries,
      totalRevenue: revenueAgg._sum.total || 0,
    },
  };
}

export async function listAllShops() {
  return prisma.dudhaghar.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      owner: { select: { id: true, name: true, email: true, phone: true } },
      _count: { select: { products: true, orders: true, subscriptions: true } },
    },
  });
}

export async function createShop(data) {
  const owner = await prisma.user.findUnique({
    where: { id: data.ownerId },
    select: { id: true },
  });
  if (!owner) {
    const err = new Error('Selected owner user does not exist.');
    err.statusCode = 404;
    throw err;
  }

  const slug =
    data.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') +
    '-' +
    Date.now().toString(36);

  return prisma.$transaction(async (tx) => {
    await tx.user.update({
      where: { id: data.ownerId },
      data: { role: 'DUDHAGHAR_ADMIN' },
    });

    return tx.dudhaghar.create({
      data: {
        ...data,
        slug,
      },
    });
  });
}

export async function updateShopById(shopId, data) {
  return prisma.dudhaghar.update({
    where: { id: shopId },
    data,
  });
}

export async function listAllUsers({ role, page = 1, limit = 20 }) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeLimit = Math.min(50, Math.max(1, Number(limit) || 20));
  const skip = (safePage - 1) * safeLimit;
  const where = role ? { role } : {};

  const [users, total] = await Promise.all([
    prisma.user.findMany({
      where,
      skip,
      take: safeLimit,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        isActive: true,
        createdAt: true,
      },
    }),
    prisma.user.count({ where }),
  ]);

  return {
    users,
    meta: { page: safePage, limit: safeLimit, total, totalPages: Math.ceil(total / safeLimit) },
  };
}

export async function updateUserById(userId, data) {
  return prisma.user.update({
    where: { id: userId },
    data,
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      role: true,
      isActive: true,
    },
  });
}

export async function listAllCoupons() {
  return prisma.coupon.findMany({ orderBy: { createdAt: 'desc' } });
}

export async function createOrUpdateCoupon(data) {
  return prisma.coupon.upsert({
    where: { code: data.code },
    update: {
      type: data.type,
      value: data.value,
      minOrder: data.minOrder,
      label: data.label,
      isActive: data.isActive,
      expiresAt: data.expiresAt ? new Date(data.expiresAt) : null,
    },
    create: {
      code: data.code,
      type: data.type,
      value: data.value,
      minOrder: data.minOrder,
      label: data.label,
      isActive: data.isActive,
      expiresAt: data.expiresAt ? new Date(data.expiresAt) : null,
    },
  });
}

export async function listContactInquiries() {
  return prisma.contactInquiry.findMany({ orderBy: { createdAt: 'desc' } });
}

export async function updateContactInquiry(id, status) {
  return prisma.contactInquiry.update({
    where: { id },
    data: { status },
  });
}
