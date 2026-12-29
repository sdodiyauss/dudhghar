const fs = require('fs');
const path = require('path');
const { PrismaClient } = require('@prisma/client');
const { PrismaMariaDb } = require('@prisma/adapter-mariadb');
const crypto = require('crypto');

// Ensure .env is loaded when running seed directly
const envPath = path.resolve(process.cwd(), '.env');
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    let val = trimmed.slice(eqIdx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

function buildMariaDbConfig() {
  const parsed = new URL(process.env.DATABASE_URL);
  return {
    host: parsed.hostname === 'localhost' ? '127.0.0.1' : parsed.hostname,
    port: Number(parsed.port) || 3308,
    user: decodeURIComponent(parsed.username || 'root'),
    password: decodeURIComponent(parsed.password || ''),
    database: parsed.pathname.replace(/^\//, ''),
    connectionLimit: 5,
  };
}

const adapter = new PrismaMariaDb(buildMariaDbConfig());
const prisma = new PrismaClient({ adapter });

function hashDevPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

const categoriesData = [
  {
    slug: 'cow-milk',
    name: 'Cow Milk',
    shortName: 'Cow Milk',
    description: 'Light, wholesome milk from pasture-raised native cows.',
    image: '/images/products/cow-milk.jpg',
    showOnHome: true,
    sortOrder: 1,
  },
  {
    slug: 'buffalo-milk',
    name: 'Buffalo Milk',
    shortName: 'Buffalo Milk',
    description: 'Extra creamy, rich milk ideal for tea, curd, and sweets.',
    image: '/images/products/buffalo-milk.jpg',
    showOnHome: false,
    sortOrder: 2,
  },
  {
    slug: 'organic-milk',
    name: 'Organic Milk',
    shortName: 'Organic Milk',
    description: 'Certified fodder, hormone-free, pure morning milk.',
    image: '/images/products/organic-milk.jpg',
    showOnHome: false,
    sortOrder: 3,
  },
  {
    slug: 'full-cream-milk',
    name: 'Full Cream Milk',
    shortName: 'Full Cream',
    description: 'Thick velvety malai and rich natural dairy nutrition.',
    image: '/images/products/full-cream-milk.jpg',
    showOnHome: false,
    sortOrder: 4,
  },
  {
    slug: 'toned-milk',
    name: 'Toned Milk',
    shortName: 'Toned Milk',
    description: 'Balanced protein and lighter fat for daily wellness.',
    image: '/images/products/toned-milk.jpg',
    showOnHome: false,
    sortOrder: 5,
  },
  {
    slug: 'curd-yogurt',
    name: 'Curd & Yogurt',
    shortName: 'Curd',
    description: 'Slow-set probiotic dahi crafted in clean earthen tradition.',
    image: '/images/products/curd-yogurt.jpg',
    showOnHome: true,
    sortOrder: 6,
  },
  {
    slug: 'paneer',
    name: 'Paneer',
    shortName: 'Paneer',
    description: 'Soft, spongy homemade cottage cheese pressed fresh daily.',
    image: '/images/products/paneer.jpg',
    showOnHome: true,
    sortOrder: 7,
  },
  {
    slug: 'butter-ghee',
    name: 'Butter & Ghee',
    shortName: 'Butter & Ghee',
    description: 'Hand-churned cultured makhan and aromatic Bilona desi ghee.',
    image: '/images/products/ghee.jpg',
    showOnHome: true,
    sortOrder: 8,
  },
  {
    slug: 'other-dairy',
    name: 'Other Dairy Products',
    shortName: 'More Dairy',
    description: 'Refreshing spiced chaas and artisanal farmstead cheese.',
    image: '/images/products/buttermilk.jpg',
    showOnHome: true,
    sortOrder: 9,
  },
];

const productsData = [
  {
    slug: 'fresh-cow-milk',
    categorySlug: 'cow-milk',
    name: 'Fresh Cow Milk',
    productType: 'Fresh Milk',
    price: 72,
    originalPrice: 80,
    unit: '1L',
    availableQty: 48,
    inStock: true,
    featured: true,
    badges: ['Bestseller', 'Farm Fresh'],
    rating: 4.9,
    reviewCount: 214,
    shortDescription:
      'Pure, naturally light cow milk delivered chilled in returnable glass bottles every morning.',
    description:
      'Sourced before dawn from free-grazing indigenous cows across our partner family farms, DudhGhar Fresh Cow Milk reaches your doorstep within hours of milking. Zero preservatives, zero powder, and rigorously tested for 26 purity parameters.',
    image: '/images/products/cow-milk.jpg',
    gallery: [
      '/images/products/cow-milk.jpg',
      '/images/products/full-cream-milk.jpg',
      '/images/banners/hero-milk.jpg',
    ],
    nutrition: {
      Energy: '67 kcal / 100ml',
      Protein: '3.3 g',
      Fat: '3.8 g',
      Calcium: '122 mg',
      'Shelf Life': '48 hrs refrigerated at 4°C',
      Packaging: 'Sanitized Glass Bottle',
    },
    sizes: [
      { label: '250ml', price: 24, originalPrice: 28 },
      { label: '500ml', price: 38, originalPrice: 42 },
      { label: '1L', price: 72, originalPrice: 80 },
      { label: '2L', price: 138, originalPrice: 156 },
    ],
    reviews: [
      {
        reviewerName: 'Ananya Sharma',
        rating: 5,
        comment:
          'Reminds me of the fresh milk we used to get directly from our village dairy. Light, naturally sweet, and forms a lovely thin layer of cream.',
      },
      {
        reviewerName: 'Rohan Deshmukh',
        rating: 5,
        comment:
          'Always arrives before 6:30 AM ice-cold in spotless glass bottles. Never going back to plastic pouches.',
      },
    ],
  },
  {
    slug: 'buffalo-milk',
    categorySlug: 'buffalo-milk',
    name: 'Buffalo Milk',
    productType: 'Fresh Milk',
    price: 86,
    originalPrice: 94,
    unit: '1L',
    availableQty: 36,
    inStock: true,
    featured: true,
    badges: ['Rich Malai'],
    rating: 4.8,
    reviewCount: 168,
    shortDescription:
      'Thick, velvety full-bodied buffalo milk perfect for kadak chai, thick dahi, and homemade sweets.',
    description:
      'Collected from healthy Murrah buffaloes fed on natural green fodder and oilseed cakes, our Buffalo Milk boasts rich creaminess, high calcium, and thick malai that makes every cup of morning tea and bowl of curd extraordinary.',
    image: '/images/products/buffalo-milk.jpg',
    gallery: [
      '/images/products/buffalo-milk.jpg',
      '/images/products/curd-yogurt.jpg',
      '/images/banners/hero-milk.jpg',
    ],
    nutrition: {
      Energy: '97 kcal / 100ml',
      Protein: '4.1 g',
      Fat: '6.8 g',
      Calcium: '169 mg',
      'Shelf Life': '48 hrs refrigerated at 4°C',
      Packaging: 'Sanitized Glass Bottle',
    },
    sizes: [
      { label: '250ml', price: 28, originalPrice: 32 },
      { label: '500ml', price: 45, originalPrice: 50 },
      { label: '1L', price: 86, originalPrice: 94 },
      { label: '2L', price: 166, originalPrice: 184 },
    ],
    reviews: [
      {
        reviewerName: 'Meera Patel',
        rating: 5,
        comment:
          'The malai thickness is unreal! My kheer and homemade dahi turn out bakery-style every single time.',
      },
    ],
  },
  {
    slug: 'organic-milk',
    categorySlug: 'organic-milk',
    name: 'Organic Milk',
    productType: 'Organic',
    price: 105,
    originalPrice: 118,
    unit: '1L',
    availableQty: 24,
    inStock: true,
    featured: true,
    badges: ['Certified Organic'],
    rating: 4.9,
    reviewCount: 142,
    shortDescription:
      'Single-origin organic milk from cows grazing pesticide-free meadows with zero synthetic hormones.',
    description:
      'DudhGhar Organic Milk comes exclusively from chemical-free pastures where fodder is cultivated without synthetic fertilizers or pesticides. Every morning batch is chilled immediately at 4°C and bottled with zero human touch.',
    image: '/images/products/organic-milk.jpg',
    gallery: [
      '/images/products/organic-milk.jpg',
      '/images/about/dairy-farm.jpg',
      '/images/banners/subscription-banner.jpg',
    ],
    nutrition: {
      Energy: '69 kcal / 100ml',
      Protein: '3.5 g',
      Fat: '4.1 g',
      Calcium: '128 mg',
      'Shelf Life': '48 hrs refrigerated at 4°C',
      Packaging: 'UV-Safe Glass Bottle',
    },
    sizes: [
      { label: '250ml', price: 32, originalPrice: 36 },
      { label: '500ml', price: 56, originalPrice: 62 },
      { label: '1L', price: 105, originalPrice: 118 },
      { label: '2L', price: 202, originalPrice: 228 },
    ],
    reviews: [
      {
        reviewerName: 'Dr. Kavita Nair',
        rating: 5,
        comment:
          'We switched to organic milk for our toddler and the difference in taste and freshness is noticeable from day one.',
      },
    ],
  },
  {
    slug: 'full-cream-milk',
    categorySlug: 'full-cream-milk',
    name: 'Full Cream Milk',
    productType: 'Fresh Milk',
    price: 82,
    originalPrice: 90,
    unit: '1L',
    availableQty: 40,
    inStock: true,
    featured: true,
    badges: ['Family Choice'],
    rating: 4.8,
    reviewCount: 193,
    shortDescription:
      'Whole, unskimmed creamy milk delivering rich flavour and natural energy for growing families.',
    description:
      'Packed with natural cream and essential fat-soluble vitamins A and D, our Full Cream Milk is pasteurized gently to keep its fresh-from-the-farm aroma intact. Ideal for smoothies, desserts, lattes, and everyday cooking.',
    image: '/images/products/full-cream-milk.jpg',
    gallery: [
      '/images/products/full-cream-milk.jpg',
      '/images/products/cow-milk.jpg',
      '/images/banners/hero-milk.jpg',
    ],
    nutrition: {
      Energy: '88 kcal / 100ml',
      Protein: '3.4 g',
      Fat: '6.0 g',
      Calcium: '140 mg',
      'Shelf Life': '48 hrs refrigerated at 4°C',
      Packaging: 'Sanitized Glass Bottle',
    },
    sizes: [
      { label: '250ml', price: 26, originalPrice: 30 },
      { label: '500ml', price: 43, originalPrice: 48 },
      { label: '1L', price: 82, originalPrice: 90 },
      { label: '2L', price: 158, originalPrice: 176 },
    ],
    reviews: [
      {
        reviewerName: 'Vikram Joshi',
        rating: 5,
        comment: 'Consistent richness every single morning. Froths beautifully for my filter coffee.',
      },
    ],
  },
  {
    slug: 'toned-milk',
    categorySlug: 'toned-milk',
    name: 'Toned Milk',
    productType: 'Fresh Milk',
    price: 62,
    originalPrice: 68,
    unit: '1L',
    availableQty: 52,
    inStock: true,
    featured: true,
    badges: ['Low Fat'],
    rating: 4.7,
    reviewCount: 118,
    shortDescription:
      'Crisp, light-fat everyday milk retaining full protein and calcium for health-conscious homes.',
    description:
      'Designed for fitness routines and balanced daily diets, DudhGhar Toned Milk keeps fat light at 3.0% without sacrificing creaminess or natural dairy sweetness. Wonderful over oats, muesli, or protein shakes.',
    image: '/images/products/toned-milk.jpg',
    gallery: [
      '/images/products/toned-milk.jpg',
      '/images/products/cow-milk.jpg',
      '/images/banners/subscription-banner.jpg',
    ],
    nutrition: {
      Energy: '58 kcal / 100ml',
      Protein: '3.2 g',
      Fat: '3.0 g',
      Calcium: '120 mg',
      'Shelf Life': '48 hrs refrigerated at 4°C',
      Packaging: 'Sanitized Glass Bottle',
    },
    sizes: [
      { label: '250ml', price: 20, originalPrice: 24 },
      { label: '500ml', price: 33, originalPrice: 36 },
      { label: '1L', price: 62, originalPrice: 68 },
      { label: '2L', price: 118, originalPrice: 132 },
    ],
    reviews: [
      {
        reviewerName: 'Siddharth Rao',
        rating: 4,
        comment: 'Great light taste for oats and cold brew. Very reliable morning delivery.',
      },
    ],
  },
  {
    slug: 'a2-gir-cow-milk',
    categorySlug: 'cow-milk',
    name: 'A2 Milk',
    productType: 'Organic',
    price: 115,
    originalPrice: 128,
    unit: '1L',
    availableQty: 20,
    inStock: true,
    featured: true,
    badges: ['Premium A2', 'Desi Gir'],
    rating: 5.0,
    reviewCount: 287,
    shortDescription:
      'Pure A2 beta-casein milk from ethically raised Gir cows—easy to digest and rich in nutrients.',
    description:
      'Obtained solely from purebred Desi Gir cows reared with love, open grazing, and Ayurvedic fodder care, DudhGhar A2 Milk contains only natural A2 protein. Gentle on the stomach and naturally golden with beta-carotene.',
    image: '/images/products/a2-milk.jpg',
    gallery: [
      '/images/products/a2-milk.jpg',
      '/images/about/dairy-farm.jpg',
      '/images/products/ghee.jpg',
    ],
    nutrition: {
      Energy: '71 kcal / 100ml',
      Protein: '3.6 g (A2)',
      Fat: '4.3 g',
      Calcium: '132 mg',
      'Shelf Life': '48 hrs refrigerated at 4°C',
      Packaging: 'Amber-Seal Glass Bottle',
    },
    sizes: [
      { label: '250ml', price: 34, originalPrice: 38 },
      { label: '500ml', price: 60, originalPrice: 68 },
      { label: '1L', price: 115, originalPrice: 128 },
      { label: '2L', price: 222, originalPrice: 248 },
    ],
    reviews: [
      {
        reviewerName: 'Priya Kulkarni',
        rating: 5,
        comment:
          'The absolute finest A2 milk in the city. Golden hue, delicate sweetness, and zero bloating.',
      },
      {
        reviewerName: 'Arjun Malhotra',
        rating: 5,
        comment: 'Worth every rupee. We have subscribed to 1L daily on the Family Milk Plan.',
      },
    ],
  },
  {
    slug: 'malai-matka-curd',
    categorySlug: 'curd-yogurt',
    name: 'Malai Matka Curd',
    productType: 'Cultured',
    price: 65,
    originalPrice: 75,
    unit: '500g',
    availableQty: 30,
    inStock: true,
    featured: false,
    badges: ['Probiotic', 'No Gelatine'],
    rating: 4.9,
    reviewCount: 156,
    shortDescription:
      'Thick, scoopable homemade dahi slow-set with natural live cultures for a creamy tangy finish.',
    description:
      'Set gently in breathable earthen-inspired batches using whole farm milk and heirloom starter culture, our Malai Matka Curd is silky, non-watery, and brimming with gut-friendly probiotics.',
    image: '/images/products/curd-yogurt.jpg',
    gallery: ['/images/products/curd-yogurt.jpg', '/images/products/buffalo-milk.jpg'],
    nutrition: {
      Energy: '98 kcal / 100g',
      Protein: '4.2 g',
      Fat: '5.5 g',
      Calcium: '149 mg',
      'Shelf Life': '5 days refrigerated',
      Packaging: 'Eco Ceramic-Finish Tub',
    },
    sizes: [
      { label: '250ml', price: 36, originalPrice: 42 },
      { label: '500ml', price: 65, originalPrice: 75 },
      { label: '1L', price: 122, originalPrice: 138 },
      { label: '2L', price: 235, originalPrice: 265 },
    ],
    reviews: [
      {
        reviewerName: 'Neha Verma',
        rating: 5,
        comment: 'So thick you can slice it! Tastes completely homemade with zero sourness.',
      },
    ],
  },
  {
    slug: 'fresh-malai-paneer',
    categorySlug: 'paneer',
    name: 'Fresh Malai Paneer',
    productType: 'Fresh Dairy',
    price: 135,
    originalPrice: 150,
    unit: '250g',
    availableQty: 28,
    inStock: true,
    featured: false,
    badges: ['Soft & Spongy'],
    rating: 4.9,
    reviewCount: 204,
    shortDescription:
      'Melt-in-mouth cottage cheese pressed fresh each morning using pure whole milk and lemon juice.',
    description:
      'Never frozen, never rubbery. Our artisanal Malai Paneer is curdled naturally using organic citric extracts, gently pressed in muslin cloth, and packed fresh so it stays pillowy soft in curries and tikkas.',
    image: '/images/products/paneer.jpg',
    gallery: ['/images/products/paneer.jpg', '/images/products/full-cream-milk.jpg'],
    nutrition: {
      Energy: '265 kcal / 100g',
      Protein: '18.3 g',
      Fat: '20.2 g',
      Calcium: '208 mg',
      'Shelf Life': '4 days refrigerated',
      Packaging: 'Vacuum Fresh Pack',
    },
    sizes: [
      { label: '250ml', price: 135, originalPrice: 150 },
      { label: '500ml', price: 258, originalPrice: 285 },
      { label: '1L', price: 495, originalPrice: 545 },
      { label: '2L', price: 960, originalPrice: 1050 },
    ],
    reviews: [
      {
        reviewerName: 'Shruti Iyer',
        rating: 5,
        comment:
          'Softest paneer I have ever bought! Barely needs soaking before adding to palak paneer.',
      },
    ],
  },
  {
    slug: 'farm-cultured-butter',
    categorySlug: 'butter-ghee',
    name: 'Farm Cultured Butter',
    productType: 'Cultured',
    price: 185,
    originalPrice: 205,
    unit: '250g',
    availableQty: 18,
    inStock: true,
    featured: false,
    badges: ['Hand-Churned'],
    rating: 4.8,
    reviewCount: 92,
    shortDescription:
      'Silky hand-churned cultured butter with a delicate nutty aroma and zero artificial colour.',
    description:
      'Slow-fermented cream churned in small batches yields rich golden butter bursting with natural flavor. Spread warm over parathas, sourdough toast, or use for flaky baking.',
    image: '/images/products/butter.jpg',
    gallery: ['/images/products/butter.jpg', '/images/products/ghee.jpg'],
    nutrition: {
      Energy: '717 kcal / 100g',
      Protein: '0.9 g',
      Fat: '81.0 g',
      Calcium: '24 mg',
      'Shelf Life': '21 days refrigerated',
      Packaging: 'Waxed Parchment Wrap',
    },
    sizes: [
      { label: '250ml', price: 185, originalPrice: 205 },
      { label: '500ml', price: 355, originalPrice: 390 },
      { label: '1L', price: 690, originalPrice: 760 },
      { label: '2L', price: 1340, originalPrice: 1480 },
    ],
    reviews: [
      {
        reviewerName: 'Kabir Mehta',
        rating: 5,
        comment: 'Rich cultured flavor—way better than commercial salted blocks.',
      },
    ],
  },
  {
    slug: 'bilona-a2-desi-ghee',
    categorySlug: 'butter-ghee',
    name: 'Bilona A2 Desi Ghee',
    productType: 'Organic',
    price: 495,
    originalPrice: 560,
    unit: '250ml',
    availableQty: 15,
    inStock: true,
    featured: false,
    badges: ['Vedic Bilona', 'A2 Gir'],
    rating: 5.0,
    reviewCount: 312,
    shortDescription:
      'Traditional wood-churned A2 Gir cow ghee with rich grainy texture and heavenly golden aroma.',
    description:
      'Crafted via the ancient five-step Vedic Bilona process: boiling A2 milk, setting whole curd, hand-churning cultured makhan with a wooden bilona, and slow-simmering over gentle flame until crystal-golden and danedar.',
    image: '/images/products/ghee.jpg',
    gallery: [
      '/images/products/ghee.jpg',
      '/images/products/a2-milk.jpg',
      '/images/products/butter.jpg',
    ],
    nutrition: {
      Energy: '897 kcal / 100g',
      Protein: '0 g',
      Fat: '99.6 g',
      'Vitamin A': '840 mcg',
      'Shelf Life': '9 months ambient',
      Packaging: 'Glass Mason Jar',
    },
    sizes: [
      { label: '250ml', price: 495, originalPrice: 560 },
      { label: '500ml', price: 940, originalPrice: 1080 },
      { label: '1L', price: 1820, originalPrice: 2050 },
      { label: '2L', price: 3550, originalPrice: 3980 },
    ],
    reviews: [
      {
        reviewerName: 'Suresh Agarwal',
        rating: 5,
        comment:
          'The aroma fills the whole kitchen the moment you open the jar. True danedar bilona ghee!',
      },
    ],
  },
  {
    slug: 'spiced-farm-buttermilk',
    categorySlug: 'other-dairy',
    name: 'Spiced Buttermilk (Chaas)',
    productType: 'Cultured',
    price: 38,
    originalPrice: 44,
    unit: '250ml',
    availableQty: 44,
    inStock: true,
    featured: false,
    badges: ['Refreshing'],
    rating: 4.8,
    reviewCount: 84,
    shortDescription:
      'Chilled probiotic chaas blended with roasted jeera, fresh mint, coriander, and rock salt.',
    description:
      'Whisked from our morning-set farm curd and infused with hand-ground roasted cumin, black salt, and fresh green herbs. Light, cooling, and wonderfully soothing after lunch.',
    image: '/images/products/buttermilk.jpg',
    gallery: ['/images/products/buttermilk.jpg', '/images/products/curd-yogurt.jpg'],
    nutrition: {
      Energy: '38 kcal / 100ml',
      Protein: '2.1 g',
      Fat: '1.6 g',
      Calcium: '92 mg',
      'Shelf Life': '3 days refrigerated',
      Packaging: 'Glass Bottle',
    },
    reviews: [
      {
        reviewerName: 'Aditi Kapoor',
        rating: 5,
        comment: 'Not too salty, super refreshing, and tastes just like fresh homemade masala chaas.',
      },
    ],
  },
  {
    slug: 'artisan-farmstead-cheese',
    categorySlug: 'other-dairy',
    name: 'Artisan Farmstead Cheese',
    productType: 'Fresh Dairy',
    price: 265,
    originalPrice: 295,
    unit: '250g',
    availableQty: 0,
    inStock: false,
    featured: false,
    badges: ['Small Batch', 'Sold Out'],
    rating: 4.9,
    reviewCount: 64,
    shortDescription:
      'Naturally aged vegetarian farmstead cheese crafted in small batches with rich buttery notes.',
    description:
      'Matured patiently for 6 weeks in our climate-controlled cellar, DudhGhar Farmstead Cheese offers a creamy sliceable texture with delicate savoury depth—crafted strictly with vegetarian rennet.',
    image: '/images/products/cheese.jpg',
    gallery: ['/images/products/cheese.jpg', '/images/products/butter.jpg'],
    nutrition: {
      Energy: '352 kcal / 100g',
      Protein: '22.4 g',
      Fat: '28.0 g',
      Calcium: '610 mg',
      'Shelf Life': '30 days refrigerated',
      Packaging: 'Breathable Cheese Paper',
    },
    reviews: [
      {
        reviewerName: 'Ria Chatterjee',
        rating: 5,
        comment: 'Divine on crackers and sourdough! Please restock the next batch soon.',
      },
    ],
  },
];

const couponsData = [
  {
    code: 'FRESH10',
    type: 'PERCENT',
    value: 10,
    minOrder: 200,
    label: '10% off on orders above ₹200',
  },
  {
    code: 'WELCOME50',
    type: 'FLAT',
    value: 50,
    minOrder: 250,
    label: 'Flat ₹50 off on orders above ₹250',
  },
  {
    code: 'DUDH100',
    type: 'FLAT',
    value: 100,
    minOrder: 600,
    label: 'Flat ₹100 off on orders above ₹600',
  },
];

const subscriptionPlansData = [
  {
    slug: 'plan-daily-fresh',
    name: 'Daily Fresh Plan',
    subtitle: 'Ideal for individuals & couples who love pure milk every morning.',
    badge: 'Starter Favorite',
    popular: false,
    defaultProduct: 'Fresh Cow Milk',
    defaultQty: '500ml',
    dailyPrice: 38,
    weeklyPrice: 252,
    monthlyPrice: 1020,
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
    slug: 'plan-family-milk',
    name: 'Family Milk Plan',
    subtitle: 'Balanced daily milk & curd for happy, growing households.',
    badge: 'Most Popular',
    popular: true,
    defaultProduct: 'A2 Milk',
    defaultQty: '1L',
    dailyPrice: 108,
    weeklyPrice: 715,
    monthlyPrice: 2880,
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
    slug: 'plan-premium-dairy',
    name: 'Premium Dairy Plan',
    subtitle: 'Complete organic farm-to-kitchen milk, paneer, curd & ghee basket.',
    badge: 'Best Value',
    popular: false,
    defaultProduct: 'Organic Milk',
    defaultQty: '2L',
    dailyPrice: 198,
    weeklyPrice: 1290,
    monthlyPrice: 5150,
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

async function main() {
  console.log('Seeding DudhGhar MySQL database...');

  // 1. Seed Demo Users (SUPERADMIN, DUDHAGHAR_ADMIN, USER)
  const superAdmin = await prisma.user.upsert({
    where: { email: 'superadmin@dudhghar.in' },
    update: {},
    create: {
      name: 'DudhGhar SuperAdmin',
      email: 'superadmin@dudhghar.in',
      phone: '+91 80412 39800',
      passwordHash: hashDevPassword('SuperAdmin@123'),
      role: 'SUPERADMIN',
    },
  });

  const shopAdmin = await prisma.user.upsert({
    where: { email: 'indiranagar.hub@dudhghar.in' },
    update: {},
    create: {
      name: 'Ramesh Gowda',
      email: 'indiranagar.hub@dudhghar.in',
      phone: '+91 98450 11223',
      passwordHash: hashDevPassword('ShopAdmin@123'),
      role: 'DUDHAGHAR_ADMIN',
    },
  });

  const customerUser = await prisma.user.upsert({
    where: { email: 'aarav.kulkarni@example.com' },
    update: {},
    create: {
      name: 'Aarav Kulkarni',
      email: 'aarav.kulkarni@example.com',
      phone: '+91 98201 44560',
      passwordHash: hashDevPassword('Customer@123'),
      role: 'USER',
    },
  });

  // 2. Seed Default Dudhaghar Hub
  const defaultShop = await prisma.dudhaghar.upsert({
    where: { slug: 'dudhghar-indiranagar-hub' },
    update: {},
    create: {
      name: 'DudhGhar Indiranagar Hub',
      slug: 'dudhghar-indiranagar-hub',
      ownerId: shopAdmin.id,
      phone: '+91 80 4123 9800',
      email: 'indiranagar.hub@dudhghar.in',
      address: '24 Green Meadow Estate, 100 Feet Road, Indiranagar',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560038',
      servicePincodes: ['560038', '560034', '560008', '560075'],
      isActive: true,
      isVerified: true,
    },
  });

  // 3. Seed Demo Customer Addresses (if none exist yet for customerUser)
  const existingAddresses = await prisma.address.count({
    where: { userId: customerUser.id },
  });
  if (existingAddresses === 0) {
    await prisma.address.createMany({
      data: [
        {
          userId: customerUser.id,
          label: 'Home',
          fullName: 'Aarav Kulkarni',
          phone: '+91 98201 44560',
          houseNo: 'Flat 402, Green Meadows Residency',
          street: '12th Main Road',
          area: 'Indiranagar',
          city: 'Bengaluru',
          state: 'Karnataka',
          pincode: '560038',
          isDefault: true,
        },
        {
          userId: customerUser.id,
          label: 'Parents Home',
          fullName: 'Sunita Kulkarni',
          phone: '+91 98201 77812',
          houseNo: 'Bungalow 18, Banyan Lane',
          street: '3rd Cross, Koramangala 4th Block',
          area: 'Koramangala',
          city: 'Bengaluru',
          state: 'Karnataka',
          pincode: '560034',
          isDefault: false,
        },
      ],
    });
  }

  // 4. Seed Categories
  const categoryMap = {};
  for (const cat of categoriesData) {
    const savedCat = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {
        name: cat.name,
        shortName: cat.shortName,
        description: cat.description,
        image: cat.image,
        showOnHome: cat.showOnHome,
        sortOrder: cat.sortOrder,
      },
      create: cat,
    });
    categoryMap[cat.slug] = savedCat.id;
  }

  // 5. Seed Products, Sizes & Reviews
  for (const prod of productsData) {
    const savedProduct = await prisma.product.upsert({
      where: { slug: prod.slug },
      update: {
        name: prod.name,
        productType: prod.productType,
        price: prod.price,
        originalPrice: prod.originalPrice,
        unit: prod.unit,
        availableQty: prod.availableQty,
        inStock: prod.inStock,
        featured: prod.featured,
        badges: prod.badges,
        rating: prod.rating,
        reviewCount: prod.reviewCount,
        shortDescription: prod.shortDescription,
        description: prod.description,
        image: prod.image,
        gallery: prod.gallery,
        nutrition: prod.nutrition,
      },
      create: {
        slug: prod.slug,
        dudhagharId: defaultShop.id,
        categoryId: categoryMap[prod.categorySlug],
        name: prod.name,
        productType: prod.productType,
        price: prod.price,
        originalPrice: prod.originalPrice,
        unit: prod.unit,
        availableQty: prod.availableQty,
        inStock: prod.inStock,
        featured: prod.featured,
        badges: prod.badges,
        rating: prod.rating,
        reviewCount: prod.reviewCount,
        shortDescription: prod.shortDescription,
        description: prod.description,
        image: prod.image,
        gallery: prod.gallery,
        nutrition: prod.nutrition,
      },
    });

    const sizes = prod.sizes || [];
    for (let i = 0; i < sizes.length; i++) {
      const s = sizes[i];
      await prisma.productSize.upsert({
        where: {
          productId_label: {
            productId: savedProduct.id,
            label: s.label,
          },
        },
        update: {
          price: s.price,
          originalPrice: s.originalPrice,
          sortOrder: i + 1,
        },
        create: {
          productId: savedProduct.id,
          label: s.label,
          price: s.price,
          originalPrice: s.originalPrice,
          sortOrder: i + 1,
        },
      });
    }

    const reviews = prod.reviews || [];
    const existingReviews = await prisma.productReview.count({
      where: { productId: savedProduct.id },
    });
    if (existingReviews === 0 && reviews.length > 0) {
      await prisma.productReview.createMany({
        data: reviews.map((r) => ({
          productId: savedProduct.id,
          reviewerName: r.reviewerName,
          rating: r.rating,
          comment: r.comment,
        })),
      });
    }
  }

  // 6. Seed Coupons
  for (const coupon of couponsData) {
    await prisma.coupon.upsert({
      where: { code: coupon.code },
      update: {
        type: coupon.type,
        value: coupon.value,
        minOrder: coupon.minOrder,
        label: coupon.label,
      },
      create: coupon,
    });
  }

  // 7. Seed Subscription Plans
  for (const plan of subscriptionPlansData) {
    await prisma.subscriptionPlan.upsert({
      where: { slug: plan.slug },
      update: {
        name: plan.name,
        subtitle: plan.subtitle,
        badge: plan.badge,
        popular: plan.popular,
        defaultProduct: plan.defaultProduct,
        defaultQty: plan.defaultQty,
        dailyPrice: plan.dailyPrice,
        weeklyPrice: plan.weeklyPrice,
        monthlyPrice: plan.monthlyPrice,
        savingsLabel: plan.savingsLabel,
        benefits: plan.benefits,
      },
      create: plan,
    });
  }

  console.log('Seed completed:', {
    superAdmin: superAdmin.email,
    shopAdmin: shopAdmin.email,
    customer: customerUser.email,
    shop: defaultShop.name,
    categories: categoriesData.length,
    products: productsData.length,
    coupons: couponsData.length,
    subscriptionPlans: subscriptionPlansData.length,
  });
}

main()
  .catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
