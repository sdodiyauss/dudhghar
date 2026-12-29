import { requireAuth } from '@/lib/auth';
import { updateShopProduct } from '@/services/adminService';
import { adminProductUpdateSchema } from '@/validations/admin';
import { successResponse, handleApiError } from '@/lib/apiResponse';

export async function PATCH(request, { params }) {
  try {
    const admin = await requireAuth(['DUDHAGHAR_ADMIN', 'SUPERADMIN']);
    const { id } = await params;
    const body = await request.json();
    const parsed = adminProductUpdateSchema.parse(body);
    const product = await updateShopProduct(admin.id, id, parsed);
    return successResponse({ product }, 'Product updated successfully.');
  } catch (error) {
    return handleApiError(error);
  }
}
