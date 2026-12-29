import { listCategories } from '@/services/catalogService';
import { successResponse, handleApiError } from '@/lib/apiResponse';

export async function GET() {
  try {
    const categories = await listCategories();
    return successResponse({ categories }, 'Categories fetched successfully.');
  } catch (error) {
    return handleApiError(error);
  }
}
