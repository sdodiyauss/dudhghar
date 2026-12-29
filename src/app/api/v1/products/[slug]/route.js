import { getProductBySlug } from '@/services/catalogService';
import { successResponse, errorResponse, handleApiError } from '@/lib/apiResponse';

export async function GET(_request, { params }) {
  try {
    const { slug } = await params;
    const result = await getProductBySlug(slug);

    if (!result) {
      return errorResponse('Product not found.', 404);
    }

    return successResponse(result, 'Product fetched successfully.');
  } catch (error) {
    return handleApiError(error);
  }
}
