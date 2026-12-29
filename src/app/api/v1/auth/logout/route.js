import { clearAuthCookie } from '@/lib/auth';
import { successResponse, handleApiError } from '@/lib/apiResponse';

export async function POST() {
  try {
    await clearAuthCookie();
    return successResponse(null, 'Signed out successfully.');
  } catch (error) {
    return handleApiError(error);
  }
}
