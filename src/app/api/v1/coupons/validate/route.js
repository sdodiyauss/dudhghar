import { validateCouponCode } from '@/services/catalogService';
import { couponValidateSchema } from '@/validations/catalog';
import { successResponse, errorResponse, handleApiError } from '@/lib/apiResponse';

export async function POST(request) {
  try {
    const body = await request.json();
    const parsed = couponValidateSchema.parse(body);
    const result = await validateCouponCode(parsed.code, parsed.subtotal);

    if (!result.valid) {
      return errorResponse(result.message, 400);
    }

    return successResponse(result, result.message);
  } catch (error) {
    return handleApiError(error);
  }
}
