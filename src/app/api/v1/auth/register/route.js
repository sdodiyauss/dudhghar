import prisma from '@/lib/prisma';
import { hashPassword } from '@/lib/password';
import { signAuthToken, setAuthCookie } from '@/lib/auth';
import { registerSchema } from '@/validations/auth';
import { successResponse, errorResponse, handleApiError } from '@/lib/apiResponse';

export async function POST(request) {
  try {
    const body = await request.json();
    const parsed = registerSchema.parse(body);

    const existing = await prisma.user.findUnique({
      where: { email: parsed.email },
      select: { id: true },
    });

    if (existing) {
      return errorResponse('An account with this email already exists.', 409);
    }

    const passwordHash = await hashPassword(parsed.password);

    const user = await prisma.user.create({
      data: {
        name: parsed.name,
        email: parsed.email,
        phone: parsed.phone,
        passwordHash,
        role: 'USER', // Public registration is always USER
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        createdAt: true,
      },
    });

    const token = await signAuthToken({ sub: user.id, role: user.role });
    await setAuthCookie(token);

    return successResponse({ user, token }, 'Account created successfully.', 201);
  } catch (error) {
    return handleApiError(error);
  }
}
