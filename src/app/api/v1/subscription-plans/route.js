import { listSubscriptionPlans } from '@/services/subscriptionService';
import { successResponse, handleApiError } from '@/lib/apiResponse';

export async function GET() {
  try {
    const plans = await listSubscriptionPlans();
    return successResponse({ plans }, 'Subscription plans fetched successfully.');
  } catch (error) {
    return handleApiError(error);
  }
}
