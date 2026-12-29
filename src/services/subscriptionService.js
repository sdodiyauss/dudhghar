import prisma from '@/lib/prisma';
import { findDudhagharByPincode } from '@/services/orderService';

export async function listSubscriptionPlans() {
  return prisma.subscriptionPlan.findMany({
    where: { isActive: true },
    orderBy: { dailyPrice: 'asc' },
  });
}

export async function listUserSubscriptions(userId) {
  return prisma.subscription.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
  });
}

export async function createSubscription(userId, payload) {
  const plan = await prisma.subscriptionPlan.findFirst({
    where: { slug: payload.planSlug, isActive: true },
  });

  if (!plan) {
    const err = new Error('Selected subscription plan was not found.');
    err.statusCode = 404;
    throw err;
  }

  let price = plan.monthlyPrice;
  if (payload.frequency === 'DAILY') price = plan.dailyPrice;
  else if (payload.frequency === 'WEEKLY') price = plan.weeklyPrice;

  const dudhagharId = await findDudhagharByPincode(payload.pincode);
  const startDate = new Date(payload.startDate);
  const subscriptionNumber = `SUB-${Math.floor(1000 + Math.random() * 9000)}`;

  return prisma.subscription.create({
    data: {
      subscriptionNumber,
      userId,
      dudhagharId,
      planId: plan.id,
      planName: plan.name,
      productName: payload.productName,
      quantity: payload.quantity,
      frequency: payload.frequency,
      startDate,
      nextDelivery: startDate,
      timeSlot: payload.timeSlot,
      price,
      status: 'ACTIVE',
    },
  });
}

export async function updateUserSubscriptionStatus(userId, subscriptionId, action) {
  const sub = await prisma.subscription.findFirst({
    where: {
      userId,
      OR: [{ id: subscriptionId }, { subscriptionNumber: subscriptionId }],
    },
  });

  if (!sub) {
    const err = new Error('Subscription not found.');
    err.statusCode = 404;
    throw err;
  }

  if (sub.status === 'CANCELLED') {
    const err = new Error('Cancelled subscriptions cannot be modified.');
    err.statusCode = 400;
    throw err;
  }

  let nextStatus = sub.status;
  let nextDelivery = sub.nextDelivery;

  if (action === 'PAUSE') {
    nextStatus = 'PAUSED';
    nextDelivery = null;
  } else if (action === 'RESUME') {
    nextStatus = 'ACTIVE';
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    nextDelivery = tomorrow;
  } else if (action === 'CANCEL') {
    nextStatus = 'CANCELLED';
    nextDelivery = null;
  }

  return prisma.subscription.update({
    where: { id: sub.id },
    data: { status: nextStatus, nextDelivery },
  });
}
