export const subscriptionPlans = [
  {
    id: 'plan-daily-fresh',
    name: 'Daily Fresh Plan',
    subtitle: 'Ideal for individuals & couples who love pure milk every morning.',
    badge: 'Starter Favorite',
    popular: false,
    defaultProduct: 'Fresh Cow Milk',
    defaultQty: '500ml',
    pricing: {
      daily: 38,
      weekly: 252,
      monthly: 1020,
    },
    savingsLabel: {
      daily: 'Pay per delivery',
      weekly: 'Save 5% weekly',
      monthly: 'Save 10% monthly',
    },
    benefits: [
      'Chilled glass bottle delivered before 7:00 AM',
      'Zero delivery charges on every morning drop',
      'Pause, skip or modify quantity anytime',
      '26-point daily purity & freshness check',
      'Complimentary bottle pickup from doorstep',
    ],
  },
  {
    id: 'plan-family-milk',
    name: 'Family Milk Plan',
    subtitle: 'Balanced daily milk & curd for happy, growing households.',
    badge: 'Most Popular',
    popular: true,
    defaultProduct: 'A2 Milk',
    defaultQty: '1L',
    pricing: {
      daily: 108,
      weekly: 715,
      monthly: 2880,
    },
    savingsLabel: {
      daily: 'Priority 6:00 AM slot',
      weekly: 'Save 8% weekly',
      monthly: 'Save 14% monthly',
    },
    benefits: [
      'Fresh 1L A2 or Full Cream Milk every morning',
      'Includes 1 free 250g Malai Curd every Sunday',
      'Flexible vacation pause up to 30 days',
      'Guaranteed insulated doorstep delivery crate',
      'Dedicated morning delivery partner support',
      'Priority access to seasonal Bilona Ghee',
    ],
  },
  {
    id: 'plan-premium-dairy',
    name: 'Premium Dairy Plan',
    subtitle: 'Complete organic farm-to-kitchen milk, paneer, curd & ghee basket.',
    badge: 'Best Value',
    popular: false,
    defaultProduct: 'Organic Milk',
    defaultQty: '2L',
    pricing: {
      daily: 198,
      weekly: 1290,
      monthly: 5150,
    },
    savingsLabel: {
      daily: 'VIP farm allocation',
      weekly: 'Save 10% weekly',
      monthly: 'Save 18% monthly',
    },
    benefits: [
      'Up to 2L Certified Organic or A2 Milk daily',
      'Weekly fresh Malai Paneer & Spiced Chaas',
      'Monthly 250ml jar of Vedic Bilona Desi Ghee',
      'Free contactless glass bottle exchange',
      'Early farm harvest alerts & tasting invites',
      'Zero pause or rescheduling fees ever',
    ],
  },
];

export const deliveryTimeSlots = [
  { id: 'early', label: '5:00 AM – 6:30 AM', note: 'Early riser drop' },
  { id: 'morning', label: '6:30 AM – 8:00 AM', note: 'Most popular' },
  { id: 'late-morning', label: '8:00 AM – 9:30 AM', note: 'Relaxed morning' },
  { id: 'evening', label: '5:30 PM – 7:30 PM', note: 'Fresh evening batch' },
];

export const milkChoices = [
  'Fresh Cow Milk',
  'Buffalo Milk',
  'Organic Milk',
  'Full Cream Milk',
  'Toned Milk',
  'A2 Milk',
];

export const quantityChoices = ['250ml', '500ml', '1L', '2L'];
