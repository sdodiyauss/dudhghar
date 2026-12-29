import prisma from '@/lib/prisma';

export async function listCategories() {
  const categories = await prisma.category.findMany({
    orderBy: { sortOrder: 'asc' },
    include: {
      _count: {
        select: { products: { where: { isActive: true } } },
      },
    },
  });

  return categories.map((cat) => ({
    id: cat.id,
    slug: cat.slug,
    name: cat.name,
    shortName: cat.shortName,
    description: cat.description,
    image: cat.image,
    showOnHome: cat.showOnHome,
    productCount: cat._count.products,
  }));
}

export async function listProducts({
  category,
  productType,
  search,
  inStock,
  featured,
  sort = 'featured',
  page = 1,
  limit = 24,
}) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeLimit = Math.min(50, Math.max(1, Number(limit) || 24));
  const skip = (safePage - 1) * safeLimit;

  const where = { isActive: true };

  if (category && category !== 'all') {
    where.category = { slug: category };
  }
  if (productType && productType !== 'All Types') {
    where.productType = productType;
  }
  if (inStock === 'true' || inStock === true) {
    where.inStock = true;
  }
  if (featured === 'true' || featured === true) {
    where.featured = true;
  }
  if (search && search.trim()) {
    const q = search.trim();
    where.OR = [
      { name: { contains: q } },
      { shortDescription: { contains: q } },
      { productType: { contains: q } },
    ];
  }

  let orderBy = [{ featured: 'desc' }, { createdAt: 'desc' }];
  if (sort === 'price-asc') orderBy = [{ price: 'asc' }];
  else if (sort === 'price-desc') orderBy = [{ price: 'desc' }];
  else if (sort === 'rating') orderBy = [{ rating: 'desc' }];

  const [items, total] = await Promise.all([
    prisma.product.findMany({
      where,
      orderBy,
      skip,
      take: safeLimit,
      include: {
        category: { select: { slug: true, name: true } },
        sizes: { orderBy: { sortOrder: 'asc' } },
      },
    }),
    prisma.product.count({ where }),
  ]);

  return {
    products: items.map(formatProduct),
    meta: {
      page: safePage,
      limit: safeLimit,
      total,
      totalPages: Math.ceil(total / safeLimit),
    },
  };
}

export async function getProductBySlug(slug) {
  const product = await prisma.product.findFirst({
    where: { slug, isActive: true },
    include: {
      category: { select: { id: true, slug: true, name: true } },
      sizes: { orderBy: { sortOrder: 'asc' } },
      reviews: { orderBy: { createdAt: 'desc' }, take: 20 },
    },
  });

  if (!product) return null;

  const related = await prisma.product.findMany({
    where: {
      isActive: true,
      id: { not: product.id },
      categoryId: product.categoryId,
    },
    take: 4,
    include: {
      category: { select: { slug: true, name: true } },
      sizes: { orderBy: { sortOrder: 'asc' } },
    },
  });

  return {
    product: formatProduct(product),
    relatedProducts: related.map(formatProduct),
  };
}

export async function validateCouponCode(rawCode, subtotal) {
  const code = String(rawCode || '').trim().toUpperCase();
  const coupon = await prisma.coupon.findUnique({ where: { code } });

  if (!coupon || !coupon.isActive) {
    return { valid: false, message: 'Invalid or inactive coupon code.' };
  }

  if (coupon.expiresAt && new Date(coupon.expiresAt) < new Date()) {
    return { valid: false, message: 'This coupon code has expired.' };
  }

  if (subtotal < coupon.minOrder) {
    return {
      valid: false,
      message: `Add ₹${coupon.minOrder - subtotal} more to apply ${coupon.code}.`,
    };
  }

  const discount =
    coupon.type === 'PERCENT'
      ? Math.round((subtotal * coupon.value) / 100)
      : Math.min(coupon.value, subtotal);

  return {
    valid: true,
    coupon: {
      code: coupon.code,
      type: coupon.type,
      value: coupon.value,
      minOrder: coupon.minOrder,
      label: coupon.label,
    },
    discount,
    message: `${coupon.code} applied! (${coupon.label})`,
  };
}

function formatProduct(p) {
  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    category: p.category?.slug || '',
    categoryLabel: p.category?.name || '',
    productType: p.productType,
    price: p.price,
    originalPrice: p.originalPrice,
    unit: p.unit,
    availableQty: p.availableQty,
    inStock: p.inStock,
    featured: p.featured,
    badges: p.badges || [],
    rating: Number(p.rating),
    reviewCount: p.reviewCount,
    shortDescription: p.shortDescription,
    description: p.description,
    image: p.image,
    gallery: p.gallery || [p.image],
    nutrition: p.nutrition || {},
    sizes: p.sizes || [],
    reviews: (p.reviews || []).map((r) => ({
      id: r.id,
      name: r.reviewerName,
      rating: r.rating,
      comment: r.comment,
      date: r.createdAt,
    })),
  };
}
