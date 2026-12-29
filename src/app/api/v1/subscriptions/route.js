import { requireAuth } from '@/lib/auth';
import { listUserSubscriptions, createSubscription } from '@/services/subscriptionService';
import { createSubscriptionSchema } from '@/validations/user';
import { successResponse, handleApiError } from '@/lib/apiResponse';

export async function GET() {
  try {
    const authUser = await requireAuth(['USER', 'DUDHAGHAR_ADMIN', 'SUPERADMIN']);
    const subscriptions = await listUserSubscriptions(authUser.id);
    return successResponse({ subscriptions }, 'Subscriptions fetched successfully.');
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request) {
  try {
    const authUser = await requireAuth(['USER', 'DUDHAGHAR_ADMIN', 'SUPERADMIN']);
    const body = await request.json();
    const parsed = createSubscriptionSchema.parse(body);
    const subscription = await createSubscription(authUser.id, parsed);
    return successResponse({ subscription }, `${subscription.planName} activated!`, 201);
  } catch (error) {
    return handleApiError(error);
  }
}
