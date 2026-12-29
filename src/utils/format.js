export function formatPrice(amount) {
  const num = Number(amount) || 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num);
}

export function formatDate(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function getTomorrowISO() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split('T')[0];
}

export function generateOrderId() {
  const random = Math.floor(100000 + Math.random() * 900000);
  const year = new Date().getFullYear();
  return `DG-${year}-${random}`;
}

export function generateSubscriptionId() {
  const random = Math.floor(1000 + Math.random() * 9000);
  return `SUB-${random}`;
}

export const COUPONS = {
  FRESH10: { code: 'FRESH10', type: 'percent', value: 10, minOrder: 200, label: '10% off on orders above ₹200' },
  WELCOME50: { code: 'WELCOME50', type: 'flat', value: 50, minOrder: 250, label: 'Flat ₹50 off on orders above ₹250' },
  DUDH100: { code: 'DUDH100', type: 'flat', value: 100, minOrder: 600, label: 'Flat ₹100 off on orders above ₹600' },
};

export function validateCoupon(rawCode, subtotal) {
  const code = String(rawCode || '').trim().toUpperCase();
  if (!code) {
    return { valid: false, message: 'Please enter a coupon code.' };
  }
  const coupon = COUPONS[code];
  if (!coupon) {
    return { valid: false, message: 'Invalid coupon code. Try FRESH10 or WELCOME50.' };
  }
  if (subtotal < coupon.minOrder) {
    return {
      valid: false,
      message: `Add ${formatPrice(coupon.minOrder - subtotal)} more to apply ${coupon.code}.`,
    };
  }
  return { valid: true, coupon, message: `${coupon.code} applied! (${coupon.label})` };
}

export function calculateDiscount(coupon, subtotal) {
  if (!coupon) return 0;
  if (subtotal < coupon.minOrder) return 0;
  if (String(coupon.type).toLowerCase() === 'percent') {
    return Math.round((subtotal * coupon.value) / 100);
  }
  return Math.min(coupon.value, subtotal);
}

export const FREE_DELIVERY_THRESHOLD = 300;
export const DELIVERY_FEE = 30;
