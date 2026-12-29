import { requireAuth } from '@/lib/auth';
import { getUserOrderById } from '@/services/orderService';
import { successResponse, errorResponse, handleApiError } from '@/lib/apiResponse';

export async function GET(_request, { params }) {
  try {
    const authUser = await requireAuth(['USER', 'DUDHAGHAR_ADMIN', 'SUPERADMIN']);
    const { id } = await params;
    const order = await getUserOrderById(authUser.id, id);

    if (!order) {
      return errorResponse('Order not found.', 404);
    }

    return successResponse({ order }, 'Order fetched successfully.');
  } catch (error) {
    return handleApiError(error);
  }
}
