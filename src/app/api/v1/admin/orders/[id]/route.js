import { requireAuth } from '@/lib/auth';
import { updateShopOrder } from '@/services/adminService';
import { adminOrderUpdateSchema } from '@/validations/admin';
import { successResponse, handleApiError } from '@/lib/apiResponse';

export async function PATCH(request, { params }) {
  try {
    const admin = await requireAuth(['DUDHAGHAR_ADMIN', 'SUPERADMIN']);
    const { id } = await params;
    const body = await request.json();
    const parsed = adminOrderUpdateSchema.parse(body);
    const order = await updateShopOrder(admin.id, id, parsed);
    return successResponse({ order }, 'Order updated successfully.');
  } catch (error) {
    return handleApiError(error);
  }
}
