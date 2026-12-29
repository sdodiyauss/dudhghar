import { z } from 'zod';

export const couponValidateSchema = z.object({
  code: z.string({ required_error: 'Coupon code is required.' }).trim().min(1, 'Please enter a coupon code.'),
  subtotal: z.coerce.number().min(0, 'Subtotal must be 0 or greater.'),
});

export const createReviewSchema = z.object({
  rating: z.coerce.number().int().min(1, 'Rating must be between 1 and 5.').max(5, 'Rating must be between 1 and 5.'),
  comment: z.string({ required_error: 'Review comment is required.' }).trim().min(5, 'Please write at least 5 characters.').max(1000),
});

export const contactInquirySchema = z.object({
  name: z.string({ required_error: 'Name is required.' }).trim().min(2, 'Please enter your name.').max(120),
  email: z.string({ required_error: 'Email is required.' }).trim().toLowerCase().email('Enter a valid email address.'),
  phone: z.string({ required_error: 'Phone is required.' }).trim().regex(/^[+\d\s-]{10,15}$/, 'Enter a valid mobile number.'),
  subject: z.string({ required_error: 'Subject is required.' }).trim().min(2, 'Please add a subject.').max(200),
  message: z.string({ required_error: 'Message is required.' }).trim().min(10, 'Please write at least 10 characters.').max(2000),
});

export const newsletterSchema = z.object({
  email: z.string({ required_error: 'Email is required.' }).trim().toLowerCase().email('Please enter a valid email address.'),
});
