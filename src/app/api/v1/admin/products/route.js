import { requireAuth } from '@/lib/auth';
import { listShopProducts, createShopProduct } from '@/services/adminService';
import { adminProductCreateSchema } from '@/validations/admin';
import { successResponse, handleApiError } from '@/lib/apiResponse';

export async function GET() {
  try {
    const admin = await requireAuth(['DUDHAGHAR_ADMIN', 'SUPERADMIN']);
    const products = await listShopProducts(admin.id);
    return successResponse({ products }, 'Shop products fetched successfully.');
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request) {
  try {
    const admin = await requireAuth(['DUDHAGHAR_ADMIN', 'SUPERADMIN']);
    const body = await request.json();
    const parsed = adminProductCreateSchema.parse(body);
    const product = await createShopProduct(admin.id, parsed);
    return successResponse({ product }, 'Product created successfully.', 201);
  } catch (error) {
    return handleApiError(error);
  }
}
