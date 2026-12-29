import prisma from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';
import { hashPassword, verifyPassword } from '@/lib/password';
import { changePasswordSchema } from '@/validations/auth';
import { successResponse, errorResponse, handleApiError } from '@/lib/apiResponse';

export async function POST(request) {
  try {
    const currentUser = await requireAuth();
    const body = await request.json();
    const parsed = changePasswordSchema.parse(body);

    const userRecord = await prisma.user.findUnique({
      where: { id: currentUser.id },
      select: { id: true, passwordHash: true },
    });

    const isValid = await verifyPassword(parsed.currentPassword, userRecord?.passwordHash);
    if (!isValid) {
      return errorResponse('Current password is incorrect.', 400);
    }

    const newHash = await hashPassword(parsed.newPassword);
    await prisma.user.update({
      where: { id: currentUser.id },
      data: { passwordHash: newHash },
    });

    return successResponse(null, 'Password updated successfully.');
  } catch (error) {
    return handleApiError(error);
  }
}
