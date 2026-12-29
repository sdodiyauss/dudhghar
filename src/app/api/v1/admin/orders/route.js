import { requireAuth } from '@/lib/auth';
import { listShopOrders } from '@/services/adminService';
import { successResponse, handleApiError } from '@/lib/apiResponse';

export async function GET(request) {
  try {
    const admin = await requireAuth(['DUDHAGHAR_ADMIN', 'SUPERADMIN']);
    const { searchParams } = new URL(request.url);
    const data = await listShopOrders(admin.id, {
      status: searchParams.get('status') || undefined,
      page: searchParams.get('page') || 1,
      limit: searchParams.get('limit') || 20,
    });
    return successResponse(data, 'Shop orders fetched successfully.');
  } catch (error) {
    return handleApiError(error);
  }
}
