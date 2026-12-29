import { NextResponse } from 'next/server';
import { ZodError } from 'zod';

export function successResponse(data = null, message = 'Success', status = 200) {
  return NextResponse.json(
    {
      success: true,
      message,
      ...(data !== null ? { data } : {}),
    },
    { status }
  );
}

export function errorResponse(message = 'Something went wrong', status = 400, errors = null) {
  return NextResponse.json(
    {
      success: false,
      message,
      ...(errors ? { errors } : {}),
    },
    { status }
  );
}

export function handleApiError(error) {
  if (error instanceof ZodError) {
    const fieldErrors = {};
    for (const issue of error.issues) {
      const key = issue.path.join('.') || 'form';
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return errorResponse('Validation failed.', 400, fieldErrors);
  }

  if (error?.statusCode) {
    return errorResponse(error.message, error.statusCode);
  }

  if (error?.code === 'P2002') {
    return errorResponse('A record with this value already exists.', 409);
  }

  if (error?.code === 'P2025') {
    return errorResponse('Requested record was not found.', 404);
  }

  console.error('[API_ERROR]', error);
  return NextResponse.json(
    {
      success: false,
      message:
        process.env.NODE_ENV === 'development'
          ? error?.message || 'Internal server error.'
          : 'Internal server error.',
    },
    { status: 500 }
  );
}
