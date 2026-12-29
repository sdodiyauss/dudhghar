import prisma from '@/lib/prisma';
import { contactInquirySchema } from '@/validations/catalog';
import { successResponse, handleApiError } from '@/lib/apiResponse';

export async function POST(request) {
  try {
    const body = await request.json();
    const parsed = contactInquirySchema.parse(body);

    const inquiry = await prisma.contactInquiry.create({
      data: parsed,
      select: { id: true, status: true, createdAt: true },
    });

    return successResponse(
      { inquiry },
      'Thank you! Your message has been received by our dairy team.',
      201
    );
  } catch (error) {
    return handleApiError(error);
  }
}
