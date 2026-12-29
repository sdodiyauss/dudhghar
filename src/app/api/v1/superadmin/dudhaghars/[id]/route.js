import { requireAuth } from '@/lib/auth';
import { updateShopById } from '@/services/superadminService';
import { superadminUpdateShopSchema } from '@/validations/admin';
import { successResponse, handleApiError } from '@/lib/apiResponse';

export async function PATCH(request, { params }) {
  try {
    await requireAuth(['SUPERADMIN']);
    const { id } = await params;
    const body = await request.json();
    const parsed = superadminUpdateShopSchema.parse(body);
    const shop = await updateShopById(id, parsed);
    return successResponse({ shop }, 'DudhGhar shop updated successfully.');
  } catch (error) {
    return handleApiError(error);
  }
}
