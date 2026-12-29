import { requireAuth } from '@/lib/auth';
import { getPlatformOverview } from '@/services/superadminService';
import { successResponse, handleApiError } from '@/lib/apiResponse';

export async function GET() {
  try {
    await requireAuth(['SUPERADMIN']);
    const data = await getPlatformOverview();
    return successResponse(data, 'Platform overview fetched successfully.');
  } catch (error) {
    return handleApiError(error);
  }
}
