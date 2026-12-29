import { requireAuth } from '@/lib/auth';
import { listAllUsers } from '@/services/superadminService';
import { successResponse, handleApiError } from '@/lib/apiResponse';

export async function GET(request) {
  try {
    await requireAuth(['SUPERADMIN']);
    const { searchParams } = new URL(request.url);
    const data = await listAllUsers({
      role: searchParams.get('role') || undefined,
      page: searchParams.get('page') || 1,
      limit: searchParams.get('limit') || 20,
    });
    return successResponse(data, 'Users fetched successfully.');
  } catch (error) {
    return handleApiError(error);
  }
}
