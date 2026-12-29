import { requireAuth } from '@/lib/auth';
import { listShopSubscriptions } from '@/services/adminService';
import { successResponse, handleApiError } from '@/lib/apiResponse';

export async function GET() {
  try {
    const admin = await requireAuth(['DUDHAGHAR_ADMIN', 'SUPERADMIN']);
    const subscriptions = await listShopSubscriptions(admin.id);
    return successResponse({ subscriptions }, 'Shop subscriptions fetched successfully.');
  } catch (error) {
    return handleApiError(error);
  }
}
