import prisma from '@/lib/prisma';
import { newsletterSchema } from '@/validations/catalog';
import { successResponse, handleApiError } from '@/lib/apiResponse';

export async function POST(request) {
  try {
    const body = await request.json();
    const parsed = newsletterSchema.parse(body);

    await prisma.newsletterSubscriber.upsert({
      where: { email: parsed.email },
      update: {},
      create: { email: parsed.email },
    });

    return successResponse(
      { couponCode: 'WELCOME50' },
      'Welcome to DudhGhar! Use code WELCOME50 on orders above ₹250.',
      201
    );
  } catch (error) {
    return handleApiError(error);
  }
}
