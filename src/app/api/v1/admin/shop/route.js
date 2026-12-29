import { requireAuth } from '@/lib/auth';
import { getAdminShopDashboard, updateOwnedShop } from '@/services/adminService';
import { shopUpdateSchema } from '@/validations/admin';
import { successResponse, handleApiError } from '@/lib/apiResponse';

export async function GET() {
  try {
    const admin = await requireAuth(['DUDHAGHAR_ADMIN', 'SUPERADMIN']);
    const data = await getAdminShopDashboard(admin.id);
    return successResponse(data, 'DudhGhar dashboard fetched successfully.');
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(request) {
  try {
    const admin = await requireAuth(['DUDHAGHAR_ADMIN', 'SUPERADMIN']);
    const body = await request.json();
    const parsed = shopUpdateSchema.parse(body);
    const shop = await updateOwnedShop(admin.id, parsed);
    return successResponse({ shop }, 'DudhGhar shop updated successfully.');
  } catch (error) {
    return handleApiError(error);
  }
}
