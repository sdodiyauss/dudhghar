import { z } from 'zod';

export const updateProfileSchema = z.object({
  name: z.string().trim().min(2, 'Name is required.').max(120),
  email: z.string().trim().toLowerCase().email('Enter a valid email.'),
  phone: z.string().trim().regex(/^[+\d\s-]{10,15}$/, 'Enter a valid mobile number.'),
});

export const addressSchema = z.object({
  label: z.string().trim().min(1, 'Label is required.').max(60),
  fullName: z.string().trim().min(2, 'Recipient name is required.').max(120),
  phone: z.string().trim().regex(/^[+\d\s-]{10,15}$/, 'Enter a valid mobile number.'),
  houseNo: z.string().trim().min(1, 'House/Flat number is required.').max(150),
  street: z.string().trim().min(1, 'Street is required.').max(150),
  area: z.string().trim().min(1, 'Area is required.').max(120),
  city: z.string().trim().min(1, 'City is required.').max(100),
  state: z.string().trim().min(1, 'State is required.').max(100),
  pincode: z.string().trim().regex(/^\d{6}$/, 'Enter a valid 6-digit pincode.'),
  isDefault: z.boolean().optional().default(false),
});

export const createOrderSchema = z.object({
  customerName: z.string().trim().min(2, 'Full name is required.').max(120),
  customerPhone: z.string().trim().regex(/^[+\d\s-]{10,15}$/, 'Enter a valid mobile number.'),
  customerEmail: z.string().trim().toLowerCase().email('Enter a valid email address.'),
  houseNo: z.string().trim().min(1, 'House / Flat number is required.').max(150),
  street: z.string().trim().min(1, 'Street name is required.').max(150),
  area: z.string().trim().min(1, 'Area / Locality is required.').max(120),
  city: z.string().trim().min(1, 'City is required.').max(100),
  state: z.string().trim().min(1, 'State is required.').max(100),
  pincode: z.string().trim().regex(/^\d{6}$/, 'Enter a valid 6-digit pincode.'),
  deliveryDate: z.string().trim().min(1, 'Delivery date is required.'),
  deliverySlot: z.string().trim().min(1, 'Delivery slot is required.').max(60),
  instructions: z.string().trim().max(500).optional().default(''),
  paymentMethod: z.enum(['COD', 'UPI', 'ONLINE']).default('COD'),
  couponCode: z.string().trim().max(40).optional().nullable(),
  items: z
    .array(
      z.object({
        productId: z.string().trim().min(1, 'Product ID is required.'),
        slug: z.string().trim().optional(),
        size: z.string().trim().min(1, 'Size is required.').max(40),
        quantity: z.coerce.number().int().min(1).max(20),
      })
    )
    .min(1, 'Your cart cannot be empty.'),
});

export const createSubscriptionSchema = z.object({
  planSlug: z.string().trim().min(1, 'Subscription plan is required.'),
  productName: z.string().trim().min(2, 'Milk variety is required.').max(120),
  quantity: z.string().trim().min(1, 'Daily quantity is required.').max(30),
  frequency: z.enum(['DAILY', 'WEEKLY', 'MONTHLY']),
  startDate: z.string().trim().min(1, 'Start date is required.'),
  timeSlot: z.string().trim().min(1, 'Delivery time slot is required.').max(60),
  pincode: z.string().trim().regex(/^\d{6}$/).optional(),
});

export const updateSubscriptionSchema = z.object({
  action: z.enum(['PAUSE', 'RESUME', 'CANCEL']),
});
