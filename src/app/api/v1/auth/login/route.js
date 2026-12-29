import prisma from '@/lib/prisma';
import { verifyPassword } from '@/lib/password';
import { signAuthToken, setAuthCookie } from '@/lib/auth';
import { loginSchema } from '@/validations/auth';
import { successResponse, errorResponse, handleApiError } from '@/lib/apiResponse';

export async function POST(request) {
  try {
    const body = await request.json();
    const parsed = loginSchema.parse(body);

    const user = await prisma.user.findUnique({
      where: { email: parsed.email },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        isActive: true,
        passwordHash: true,
        createdAt: true,
      },
    });

    if (!user) {
      return errorResponse('Invalid email or password.', 401);
    }

    if (!user.isActive) {
      return errorResponse('Your account has been deactivated. Contact support.', 403);
    }

    const isValid = await verifyPassword(parsed.password, user.passwordHash);
    if (!isValid) {
      return errorResponse('Invalid email or password.', 401);
    }

    const token = await signAuthToken({ sub: user.id, role: user.role });
    await setAuthCookie(token);

    const { passwordHash: _, ...safeUser } = user;

    return successResponse({ user: safeUser, token }, 'Signed in successfully.');
  } catch (error) {
    return handleApiError(error);
  }
}
