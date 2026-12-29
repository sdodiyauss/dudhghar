import { z } from 'zod';

export const shopUpdateSchema = z.object({
  name: z.string().trim().min(2).max(150).optional(),
  phone: z.string().trim().regex(/^[+\d\s-]{10,15}$/).optional(),
  email: z.string().trim().toLowerCase().email().optional().nullable(),
  address: z.string().trim().min(5).max(500).optional(),
  city: z.string().trim().min(2).max(100).optional(),
  state: z.string().trim().min(2).max(100).optional(),
  pincode: z.string().trim().regex(/^\d{6}$/).optional(),
  servicePincodes: z.array(z.string().trim().regex(/^\d{6}$/)).optional(),
  isActive: z.boolean().optional(),
});

export const adminProductCreateSchema = z.object({
  categoryId: z.string().trim().min(1, 'Category is required.'),
  name: z.string().trim().min(2).max(150),
  slug: z.string().trim().min(2).max(150).optional(),
  productType: z.string().trim().min(2).max(80),
  price: z.coerce.number().int().min(1),
  originalPrice: z.coerce.number().int().min(1).optional().nullable(),
  unit: z.string().trim().min(1).max(30),
  availableQty: z.coerce.number().int().min(0).default(0),
  inStock: z.boolean().optional().default(true),
  featured: z.boolean().optional().default(false),
  shortDescription: z.string().trim().min(5).max(300),
  description: z.string().trim().min(10).max(5000),
  image: z.string().trim().min(1).max(255),
  sizes: z
    .array(
      z.object({
        label: z.string().trim().min(1).max(40),
        price: z.coerce.number().int().min(1),
        originalPrice: z.coerce.number().int().min(1).optional().nullable(),
      })
    )
    .optional(),
});

export const adminProductUpdateSchema = adminProductCreateSchema.partial().extend({
  isActive: z.boolean().optional(),
});

export const adminOrderUpdateSchema = z.object({
  status: z.enum(['CONFIRMED', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED']).optional(),
  paymentStatus: z.enum(['PENDING', 'PAID', 'FAILED', 'REFUNDED']).optional(),
});

export const superadminCreateShopSchema = z.object({
  name: z.string().trim().min(2).max(150),
  ownerId: z.string().trim().min(1, 'Owner user ID is required.'),
  phone: z.string().trim().regex(/^[+\d\s-]{10,15}$/),
  email: z.string().trim().toLowerCase().email().optional().nullable(),
  address: z.string().trim().min(5).max(500),
  city: z.string().trim().min(2).max(100),
  state: z.string().trim().min(2).max(100),
  pincode: z.string().trim().regex(/^\d{6}$/),
  servicePincodes: z.array(z.string().trim().regex(/^\d{6}$/)).default([]),
  isVerified: z.boolean().optional().default(true),
});

export const superadminUpdateShopSchema = z.object({
  isVerified: z.boolean().optional(),
  isActive: z.boolean().optional(),
  servicePincodes: z.array(z.string().trim().regex(/^\d{6}$/)).optional(),
});

export const superadminUpdateUserSchema = z.object({
  role: z.enum(['USER', 'DUDHAGHAR_ADMIN', 'SUPERADMIN']).optional(),
  isActive: z.boolean().optional(),
});

export const superadminCouponSchema = z.object({
  code: z.string().trim().toUpperCase().min(3).max(40),
  type: z.enum(['PERCENT', 'FLAT']),
  value: z.coerce.number().int().min(1),
  minOrder: z.coerce.number().int().min(0).default(0),
  label: z.string().trim().min(3).max(180),
  isActive: z.boolean().optional().default(true),
  expiresAt: z.string().optional().nullable(),
});

export const superadminInquiryUpdateSchema = z.object({
  status: z.enum(['NEW', 'IN_PROGRESS', 'RESOLVED']),
});
