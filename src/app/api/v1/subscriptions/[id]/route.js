import { requireAuth } from '@/lib/auth';
import { updateUserSubscriptionStatus } from '@/services/subscriptionService';
import { updateSubscriptionSchema } from '@/validations/user';
import { successResponse, handleApiError } from '@/lib/apiResponse';

export async function PATCH(request, { params }) {
  try {
    const authUser = await requireAuth(['USER', 'DUDHAGHAR_ADMIN', 'SUPERADMIN']);
    const { id } = await params;
    const body = await request.json();
    const parsed = updateSubscriptionSchema.parse(body);
    const subscription = await updateUserSubscriptionStatus(authUser.id, id, parsed.action);
    return successResponse({ subscription }, 'Subscription updated successfully.');
  } catch (error) {
    return handleApiError(error);
  }
}
