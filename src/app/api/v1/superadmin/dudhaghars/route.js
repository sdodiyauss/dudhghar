import { requireAuth } from '@/lib/auth';
import { listAllShops, createShop } from '@/services/superadminService';
import { superadminCreateShopSchema } from '@/validations/admin';
import { successResponse, handleApiError } from '@/lib/apiResponse';

export async function GET() {
  try {
    await requireAuth(['SUPERADMIN']);
    const shops = await listAllShops();
    return successResponse({ shops }, 'All DudhGhar shops fetched successfully.');
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request) {
  try {
    await requireAuth(['SUPERADMIN']);
    const body = await request.json();
    const parsed = superadminCreateShopSchema.parse(body);
    const shop = await createShop(parsed);
    return successResponse({ shop }, 'DudhGhar shop created successfully.', 201);
  } catch (error) {
    return handleApiError(error);
  }
}
