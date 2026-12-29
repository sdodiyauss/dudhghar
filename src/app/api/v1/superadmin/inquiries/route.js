import { requireAuth } from '@/lib/auth';
import { listContactInquiries, updateContactInquiry } from '@/services/superadminService';
import { superadminInquiryUpdateSchema } from '@/validations/admin';
import { successResponse, errorResponse, handleApiError } from '@/lib/apiResponse';

export async function GET() {
  try {
    await requireAuth(['SUPERADMIN']);
    const inquiries = await listContactInquiries();
    return successResponse({ inquiries }, 'Contact inquiries fetched successfully.');
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(request) {
  try {
    await requireAuth(['SUPERADMIN']);
    const body = await request.json();
    const { id, ...rest } = body || {};
    if (!id) {
      return errorResponse('Inquiry ID is required.', 400);
    }
    const parsed = superadminInquiryUpdateSchema.parse(rest);
    const inquiry = await updateContactInquiry(id, parsed.status);
    return successResponse({ inquiry }, 'Inquiry status updated.');
  } catch (error) {
    return handleApiError(error);
  }
}
