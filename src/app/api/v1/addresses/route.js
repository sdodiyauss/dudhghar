import { requireAuth } from '@/lib/auth';
import { listUserAddresses, createUserAddress } from '@/services/userService';
import { addressSchema } from '@/validations/user';
import { successResponse, handleApiError } from '@/lib/apiResponse';

export async function GET() {
  try {
    const authUser = await requireAuth(['USER', 'DUDHAGHAR_ADMIN', 'SUPERADMIN']);
    const addresses = await listUserAddresses(authUser.id);
    return successResponse({ addresses }, 'Addresses fetched successfully.');
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request) {
  try {
    const authUser = await requireAuth(['USER', 'DUDHAGHAR_ADMIN', 'SUPERADMIN']);
    const body = await request.json();
    const parsed = addressSchema.parse(body);
    const address = await createUserAddress(authUser.id, parsed);
    return successResponse({ address }, 'Address saved successfully.', 201);
  } catch (error) {
    return handleApiError(error);
  }
}
