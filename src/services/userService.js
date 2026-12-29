import prisma from '@/lib/prisma';

export async function getUserProfile(userId) {
  const [user, orderCount, activeSubCount, addressCount] = await Promise.all([
    prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, name: true, email: true, phone: true, role: true, createdAt: true },
    }),
    prisma.order.count({ where: { userId } }),
    prisma.subscription.count({ where: { userId, status: 'ACTIVE' } }),
    prisma.address.count({ where: { userId } }),
  ]);

  return {
    user,
    stats: {
      totalOrders: orderCount,
      activeSubscriptions: activeSubCount,
      savedAddresses: addressCount,
    },
  };
}

export async function updateUserProfile(userId, data) {
  const existingWithEmail = await prisma.user.findFirst({
    where: { email: data.email, id: { not: userId } },
    select: { id: true },
  });

  if (existingWithEmail) {
    const err = new Error('This email address is already in use.');
    err.statusCode = 409;
    throw err;
  }

  return prisma.user.update({
    where: { id: userId },
    data: {
      name: data.name,
      email: data.email,
      phone: data.phone,
    },
    select: { id: true, name: true, email: true, phone: true, role: true, createdAt: true },
  });
}

export async function listUserAddresses(userId) {
  return prisma.address.findMany({
    where: { userId },
    orderBy: [{ isDefault: 'desc' }, { createdAt: 'desc' }],
  });
}

export async function createUserAddress(userId, data) {
  return prisma.$transaction(async (tx) => {
    const count = await tx.address.count({ where: { userId } });
    const shouldBeDefault = Boolean(data.isDefault) || count === 0;

    if (shouldBeDefault) {
      await tx.address.updateMany({
        where: { userId },
        data: { isDefault: false },
      });
    }

    return tx.address.create({
      data: {
        userId,
        ...data,
        isDefault: shouldBeDefault,
      },
    });
  });
}

export async function updateUserAddress(userId, addressId, data) {
  const existing = await prisma.address.findFirst({
    where: { id: addressId, userId },
  });

  if (!existing) {
    const err = new Error('Address not found.');
    err.statusCode = 404;
    throw err;
  }

  return prisma.$transaction(async (tx) => {
    if (data.isDefault) {
      await tx.address.updateMany({
        where: { userId, id: { not: addressId } },
        data: { isDefault: false },
      });
    }

    return tx.address.update({
      where: { id: addressId },
      data,
    });
  });
}

export async function deleteUserAddress(userId, addressId) {
  const existing = await prisma.address.findFirst({
    where: { id: addressId, userId },
  });

  if (!existing) {
    const err = new Error('Address not found.');
    err.statusCode = 404;
    throw err;
  }

  return prisma.$transaction(async (tx) => {
    await tx.address.delete({ where: { id: addressId } });

    if (existing.isDefault) {
      const nextDefault = await tx.address.findFirst({
        where: { userId },
        orderBy: { createdAt: 'asc' },
      });
      if (nextDefault) {
        await tx.address.update({
          where: { id: nextDefault.id },
          data: { isDefault: true },
        });
      }
    }
  });
}
