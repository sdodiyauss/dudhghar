import { getCurrentUser, requireAuth } from '@/lib/auth';
import { createOrder, listUserOrders } from '@/services/orderService';
import { createOrderSchema } from '@/validations/user';
import { successResponse, handleApiError } from '@/lib/apiResponse';

export async function GET(request) {
  try {
    const authUser = await requireAuth(['USER', 'DUDHAGHAR_ADMIN', 'SUPERADMIN']);
    const { searchParams } = new URL(request.url);
    const result = await listUserOrders(
      authUser.id,
      searchParams.get('page') || 1,
      searchParams.get('limit') || 10
    );
    return successResponse(result, 'Orders fetched successfully.');
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request) {
  try {
    const authUser = await getCurrentUser();
    const body = await request.json();
    const parsed = createOrderSchema.parse(body);
    const order = await createOrder(authUser?.id || null, parsed);
    return successResponse({ order }, `Order ${order.orderNumber} placed successfully.`, 201);
  } catch (error) {
    return handleApiError(error);
  }
}
