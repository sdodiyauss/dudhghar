import { requireAuth } from '@/lib/auth';
import { listAllCoupons, createOrUpdateCoupon } from '@/services/superadminService';
import { superadminCouponSchema } from '@/validations/admin';
import { successResponse, handleApiError } from '@/lib/apiResponse';

export async function GET() {
  try {
    await requireAuth(['SUPERADMIN']);
    const coupons = await listAllCoupons();
    return successResponse({ coupons }, 'Coupons fetched successfully.');
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request) {
  try {
    await requireAuth(['SUPERADMIN']);
    const body = await request.json();
    const parsed = superadminCouponSchema.parse(body);
    const coupon = await createOrUpdateCoupon(parsed);
    return successResponse({ coupon }, 'Coupon saved successfully.', 201);
  } catch (error) {
    return handleApiError(error);
  }
}
