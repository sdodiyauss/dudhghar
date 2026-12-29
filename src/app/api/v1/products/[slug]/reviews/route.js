import prisma from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';
import { createReviewSchema } from '@/validations/catalog';
import { successResponse, errorResponse, handleApiError } from '@/lib/apiResponse';

export async function POST(request, { params }) {
  try {
    const user = await requireAuth(['USER', 'DUDHAGHAR_ADMIN', 'SUPERADMIN']);
    const { slug } = await params;
    const body = await request.json();
    const parsed = createReviewSchema.parse(body);

    const product = await prisma.product.findFirst({
      where: { slug, isActive: true },
      select: { id: true },
    });

    if (!product) {
      return errorResponse('Product not found.', 404);
    }

    const review = await prisma.$transaction(async (tx) => {
      const created = await tx.productReview.create({
        data: {
          productId: product.id,
          userId: user.id,
          reviewerName: user.name,
          rating: parsed.rating,
          comment: parsed.comment,
        },
      });

      const stats = await tx.productReview.aggregate({
        where: { productId: product.id },
        _avg: { rating: true },
        _count: { id: true },
      });

      await tx.product.update({
        where: { id: product.id },
        data: {
          rating: Number((stats._avg.rating || parsed.rating).toFixed(1)),
          reviewCount: stats._count.id,
        },
      });

      return created;
    });

    return successResponse({ review }, 'Review submitted successfully.', 201);
  } catch (error) {
    return handleApiError(error);
  }
}
