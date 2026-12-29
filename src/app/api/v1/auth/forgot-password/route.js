import { forgotPasswordSchema } from '@/validations/auth';
import { successResponse, handleApiError } from '@/lib/apiResponse';

export async function POST(request) {
  try {
    const body = await request.json();
    forgotPasswordSchema.parse(body);

    // Always return a generic response to prevent email enumeration.
    // Hook up SMTP / email provider here when ready for production mail delivery.
    return successResponse(
      null,
      'If an account matches this email, password reset instructions have been sent.'
    );
  } catch (error) {
    return handleApiError(error);
  }
}
