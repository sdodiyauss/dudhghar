import { requireAuth } from '@/lib/auth';
import { updateUserAddress, deleteUserAddress } from '@/services/userService';
import { addressSchema } from '@/validations/user';
import { successResponse, handleApiError } from '@/lib/apiResponse';

export async function PATCH(request, { params }) {
  try {
    const authUser = await requireAuth(['USER', 'DUDHAGHAR_ADMIN', 'SUPERADMIN']);
    const { id } = await params;
    const body = await request.json();
    const parsed = addressSchema.partial().parse(body);
    const address = await updateUserAddress(authUser.id, id, parsed);
    return successResponse({ address }, 'Address updated successfully.');
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(_request, { params }) {
  try {
    const authUser = await requireAuth(['USER', 'DUDHAGHAR_ADMIN', 'SUPERADMIN']);
    const { id } = await params;
    await deleteUserAddress(authUser.id, id);
    return successResponse(null, 'Address removed successfully.');
  } catch (error) {
    return handleApiError(error);
  }
}
