import { listProducts } from '@/services/catalogService';
import { successResponse, handleApiError } from '@/lib/apiResponse';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const result = await listProducts({
      category: searchParams.get('category'),
      productType: searchParams.get('productType'),
      search: searchParams.get('search'),
      inStock: searchParams.get('inStock'),
      featured: searchParams.get('featured'),
      sort: searchParams.get('sort') || 'featured',
      page: searchParams.get('page') || 1,
      limit: searchParams.get('limit') || 24,
    });

    return successResponse(result, 'Products fetched successfully.');
  } catch (error) {
    return handleApiError(error);
  }
}
