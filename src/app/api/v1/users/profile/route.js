import { requireAuth } from '@/lib/auth';
import { getUserProfile, updateUserProfile } from '@/services/userService';
import { updateProfileSchema } from '@/validations/user';
import { successResponse, handleApiError } from '@/lib/apiResponse';

export async function GET() {
  try {
    const authUser = await requireAuth(['USER', 'DUDHAGHAR_ADMIN', 'SUPERADMIN']);
    const data = await getUserProfile(authUser.id);
    return successResponse(data, 'Profile fetched successfully.');
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(request) {
  try {
    const authUser = await requireAuth(['USER', 'DUDHAGHAR_ADMIN', 'SUPERADMIN']);
    const body = await request.json();
    const parsed = updateProfileSchema.parse(body);
    const user = await updateUserProfile(authUser.id, parsed);
    return successResponse({ user }, 'Profile updated successfully.');
  } catch (error) {
    return handleApiError(error);
  }
}
