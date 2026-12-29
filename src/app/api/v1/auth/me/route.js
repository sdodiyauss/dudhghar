import { getCurrentUser } from '@/lib/auth';
import { successResponse, handleApiError } from '@/lib/apiResponse';

export async function GET() {
  try {
    const user = await getCurrentUser();
    return successResponse(
      { user, authenticated: Boolean(user) },
      user ? 'Authenticated user fetched.' : 'No active session.'
    );
  } catch (error) {
    return handleApiError(error);
  }
}
