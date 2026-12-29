import { requireAuth } from '@/lib/auth';
import { updateUserById } from '@/services/superadminService';
import { superadminUpdateUserSchema } from '@/validations/admin';
import { successResponse, handleApiError } from '@/lib/apiResponse';

export async function PATCH(request, { params }) {
  try {
    await requireAuth(['SUPERADMIN']);
    const { id } = await params;
    const body = await request.json();
    const parsed = superadminUpdateUserSchema.parse(body);
    const user = await updateUserById(id, parsed);
    return successResponse({ user }, 'User updated successfully.');
  } catch (error) {
    return handleApiError(error);
  }
}
