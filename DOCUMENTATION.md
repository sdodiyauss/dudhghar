# DudhGhar – Milk & Dairy Delivery Website (Documentation)

> **Tagline:** *Freshness Delivered to Your Doorstep.*  
> **Project Phase:** Phase 1 — Complete Frontend (Mock Data & Client State)  
> **Framework:** Next.js 15 App Router (JavaScript / JSX only — no TypeScript)

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Two-Phase Development Plan](#2-two-phase-development-plan)
3. [Technology Stack & Dependencies](#3-technology-stack--dependencies)
4. [Quick Start & Commands](#4-quick-start--commands)
5. [Folder & File Structure](#5-folder--file-structure)
6. [Design System & Branding](#6-design-system--branding)
7. [Pages & Routes Reference](#7-pages--routes-reference)
8. [Reusable Components Reference](#8-reusable-components-reference)
9. [State Management & LocalStorage](#9-state-management--localstorage)
10. [Mock Data & Utility Helpers](#10-mock-data--utility-helpers)
11. [Animations & Carousels](#11-animations--carousels)
12. [Media & Image Assets](#12-media--image-assets)
13. [Understanding the `.next/` Folder](#13-understanding-the-next-folder)
14. [Frontend Validation & User Flows](#14-frontend-validation--user-flows)
15. [Phase 2 Backend & SQL Database Blueprint](#15-phase-2-backend--sql-database-blueprint)
16. [Troubleshooting](#16-troubleshooting)

---

## 1. Project Overview

**DudhGhar** is a modern, organic milk and dairy delivery e-commerce website inspired by premium farm-to-home subscription brands. Customers can:

- Browse fresh milk (Cow, Buffalo, Organic, Full Cream, Toned, A2) and dairy staples (Curd, Paneer, Butter, Desi Ghee, Buttermilk, Cheese).
- Filter, search, sort, and preview products via a quick-view modal or full product detail pages.
- Choose pack sizes (`250ml`, `500ml`, `1L`, `2L`) and manage quantities dynamically.
- Add items to a persistent shopping cart drawer or full cart page, apply promo coupons, and complete a simulated checkout.
- Subscribe to **Daily**, **Weekly**, or **Monthly** milk delivery plans, and simulate pausing, resuming, or cancelling subscriptions.
- Manage their mock customer profile, order history, subscriptions, and saved delivery addresses.

All Phase 1 features run purely in the browser using React Context API, `localStorage`, and static mock data files.

---

## 2. Two-Phase Development Plan

| Phase | Scope | Status |
|---|---|---|
| **Phase 1** | Complete responsive frontend, UI/UX, design system, animations, mock data, cart, checkout simulation, subscriptions, customer dashboard | **Complete** |
| **Phase 2** | Backend API routes, SQL database, real authentication, payment gateway integration, live email/SMS notifications, live maps, admin panel | Pending (not started) |

> **Important:** Phase 1 intentionally contains **no** backend code, **no** database connections, **no** API routes (`src/app/api/`), **no** server actions, and **no** real payment/auth SDKs.

---

## 3. Technology Stack & Dependencies

### Core Configuration
- **Node.js:** v24.2.0 (verified)
- **Next.js Config:** `next.config.mjs` with `images: { unoptimized: true }`
- **Path Alias:** `jsconfig.json` maps `@/*` → `./src/*`
- **Language:** JavaScript & JSX only (no TypeScript)
- **Router:** Next.js App Router (`src/app/`)

### Installed Packages (`package.json`)

| Package | Version | Purpose |
|---|---|---|
| `next` | `^15.2.0` (installed `15.5.31`) | App Router framework, SSG, font optimization, routing |
| `react` | `^19.0.0` | UI library & hooks |
| `react-dom` | `^19.0.0` | React DOM rendering |
| `bootstrap` | `^5.3.3` | Responsive 12-column grid, spacing & utility classes |
| `framer-motion` | `^12.4.7` | Scroll reveals, hero entrance, modals, drawers, FAQ & toast animations |
| `swiper` | `^11.2.4` | Responsive Dairy Products showcase & Testimonials carousels |
| `lucide-react` | `^0.475.0` | Clean SVG icons across UI, navigation, forms, and badges |

---

## 4. Quick Start & Commands

> **Windows PowerShell Note:** If PowerShell execution policies block `npm`, use **`npm.cmd`** and **`npx.cmd`** instead.

```powershell
# Install dependencies
npm.cmd install

# Start local development server (http://localhost:3000)
npm.cmd run dev

# Build optimized production bundle (verifies all static routes)
npm.cmd run build

# Run production server locally after build
npm.cmd run start
```

If you ever need to clean a corrupted build cache:

```powershell
Remove-Item -Recurse -Force ".next"
npm.cmd run build
```

---

## 5. Folder & File Structure

```text
dudhghar-website/
├── jsconfig.json                      # Path alias (@/* -> ./src/*)
├── next.config.mjs                    # Next.js configuration
├── package.json                       # Dependencies & scripts
├── DOCUMENTATION.md                   # This documentation file
│
├── public/
│   └── images/
│       ├── about/
│       │   ├── dairy-farm.jpg
│       │   └── quality-lab.jpg
│       ├── banners/
│       │   ├── hero-milk.jpg
│       │   └── subscription-banner.jpg
│       ├── categories/                # Reserved for future category banners
│       ├── icons/                     # Reserved for future icon assets
│       └── products/
│           ├── a2-milk.jpg
│           ├── buffalo-milk.jpg
│           ├── butter.jpg
│           ├── buttermilk.jpg
│           ├── cheese.jpg
│           ├── cow-milk.jpg
│           ├── curd-yogurt.jpg
│           ├── full-cream-milk.jpg
│           ├── ghee.jpg
│           ├── organic-milk.jpg
│           ├── paneer.jpg
│           └── toned-milk.jpg
│
└── src/
    ├── app/                           # Next.js App Router pages
    │   ├── globals.css                # Imports Bootstrap, Swiper & custom CSS
    │   ├── icon.svg                   # Custom DudhGhar milk-drop favicon
    │   ├── layout.js                  # Root layout, Google fonts, metadata, Providers
    │   ├── loading.js                 # Route-level loading fallback
    │   ├── not-found.js               # Custom 404 page
    │   ├── page.js                    # Home page (/)
    │   ├── about/page.js              # About Us (/about)
    │   ├── addresses/page.js          # Saved Addresses CRUD (/addresses)
    │   ├── cart/page.js               # Shopping Cart (/cart)
    │   ├── checkout/page.js           # Checkout (/checkout)
    │   ├── contact/page.js            # Contact Us (/contact)
    │   ├── forgot-password/page.js    # Forgot Password (/forgot-password)
    │   ├── login/page.js              # Sign In (/login)
    │   ├── my-orders/page.js          # Order History (/my-orders)
    │   ├── my-subscriptions/page.js   # Subscription Manager (/my-subscriptions)
    │   ├── order-success/page.js      # Order Confirmation (/order-success)
    │   ├── profile/page.js            # Customer Profile (/profile)
    │   ├── register/page.js           # Create Account (/register)
    │   ├── shop/
    │   │   ├── page.js                # Shop Catalog (/shop)
    │   │   └── [slug]/page.js         # Product Details SSG (/shop/:slug)
    │   └── subscriptions/page.js      # Subscription Plans (/subscriptions)
    │
    ├── components/
    │   ├── account/
    │   │   └── AccountShell.jsx       # Shared account sidebar layout
    │   ├── cart/
    │   │   └── CartDrawer.jsx         # Slide-over shopping cart drawer
    │   ├── common/
    │   │   ├── BrandLogo.jsx          # SVG milk-drop + DudhGhar wordmark
    │   │   ├── Breadcrumbs.jsx        # Accessible breadcrumb navigation
    │   │   ├── ConfirmationDialog.jsx # Reusable confirm/cancel modal
    │   │   ├── ContactFormClient.jsx  # Contact form with validation
    │   │   ├── EmptyState.jsx         # Styled empty-view card
    │   │   ├── FormInput.jsx          # Unified input / select / textarea field
    │   │   ├── LoadingSpinner.jsx     # Branded loading indicator
    │   │   ├── MotionReveal.jsx       # Scroll-triggered reveal wrapper
    │   │   ├── PageBanner.jsx         # Subpage hero header with breadcrumbs
    │   │   ├── QuantitySelector.jsx   # +/- stepper control
    │   │   ├── SearchBar.jsx          # Reusable controlled/uncontrolled search bar
    │   │   ├── SectionHeading.jsx     # Consistent eyebrow + title + subtitle
    │   │   └── ToastContainer.jsx     # Floating toast notification stack
    │   ├── home/
    │   │   ├── DairyShowcase.jsx      # Swiper carousel of dairy categories
    │   │   ├── FAQAccordion.jsx       # Animated FAQ accordion
    │   │   ├── FeaturedProducts.jsx   # 6 featured milk products grid
    │   │   ├── HeroSection.jsx        # Hero with organic shapes & floating badges
    │   │   ├── HowItWorks.jsx         # 3-step onboarding cards
    │   │   ├── NewsletterSection.jsx  # Email signup box with WELCOME50 reveal
    │   │   ├── SubscriptionBanner.jsx # Full-width dark green CTA banner
    │   │   ├── TestimonialSlider.jsx  # Swiper carousel of customer reviews
    │   │   ├── TrustIndicators.jsx    # 4-column freshness trust bar
    │   │   └── WhyChooseUs.jsx        # 4 value proposition cards
    │   ├── layout/
    │   │   ├── AnnouncementBar.jsx    # Top announcement strip
    │   │   ├── Footer.jsx             # Brand footer, links, contact & socials
    │   │   ├── Header.jsx             # Sticky header, search overlay, mobile drawer
    │   │   └── Providers.jsx          # Wraps AppProvider, CartProvider & shell UI
    │   ├── shop/
    │   │   ├── CategoryCard.jsx       # Category showcase card
    │   │   ├── ProductCard.jsx        # Product card with qty + Add to Cart + Quick View
    │   │   ├── ProductDetailClient.jsx# Gallery, size selector, tabs & related grid
    │   │   ├── ProductGrid.jsx        # Responsive Bootstrap grid wrapper
    │   │   ├── ProductQuickView.jsx   # Animated product quick-view modal
    │   │   └── ShopClient.jsx         # Filters, search, sort & grid controller
    │   └── subscriptions/
    │       └── SubscriptionCard.jsx   # Pricing & benefits subscription card
    │
    ├── context/
    │   ├── AppContext.js              # User, addresses, orders, subscriptions, toasts
    │   └── CartContext.js             # Cart items, coupons, delivery math, drawer state
    │
    ├── data/
    │   ├── categories.js              # 10 shop categories + 7 home showcase items
    │   ├── faqs.js                    # 6 FAQ items
    │   ├── mockOrders.js              # Initial user, addresses, orders, subscriptions
    │   ├── products.js                # 12 realistic dairy products with sizes & nutrition
    │   ├── subscriptions.js           # 3 plans, time slots, milk & qty choices
    │   └── testimonials.js            # 5 customer testimonials
    │
    ├── styles/
    │   ├── theme.css                  # Design tokens, typography, buttons, forms, badges
    │   ├── layout.css                 # Announcement bar, header, drawers, footer
    │   └── pages.css                  # Section, card, filter, gallery & responsive styles
    │
    └── utils/
        └── format.js                  # Currency, dates, IDs, coupons, delivery constants
```

---

## 6. Design System & Branding

### Color Palette (`src/styles/theme.css`)

| CSS Variable | Hex Value | Usage |
|---|---|---|
| `--dg-primary` | `#234B35` | Primary brand dark green — headings, primary CTAs, announcement bar, active pills |
| `--dg-primary-dark` | `#193726` | Footer background, button hover states |
| `--dg-secondary` | `#3F7951` | Eyebrow text, secondary buttons, accents, focus rings |
| `--dg-light-green` | `#E8F0E5` | Soft green sections, badges, active nav pill, icon circles |
| `--dg-cream` | `#F7F2E6` | Primary warm cream page background |
| `--dg-cream-soft` | `#FBF8F1` | Input fields, subtle alternating sections, drawers |
| `--dg-white` | `#FFFFFF` | Cards, modals, dropdown panels |
| `--dg-gold` | `#DDBE83` | Golden accent — ribbons, stars, icon highlights, hero badges |
| `--dg-text` | `#25352B` | Body text color |
| `--dg-muted` | `#777E76` | Secondary descriptions, metadata, placeholders |

### Typography (`src/app/layout.js`)
Loaded via `next/font/google` as CSS variables attached to `<html>`:
- **Display / Headings:** `Fraunces` (variable font, normal + italic) → `--dg-font-display`
- **Body / UI:** `Plus Jakarta Sans` (variable font) → `--dg-font-body`

### Brand Identity
- **Logo (`BrandLogo.jsx`):** Text-based `DudhGhar` wordmark paired with a rounded dark-green mark housing a cream milk drop with a golden crescent shimmer and golden sunrise dot. Available in `dark` (header/auth) and `light` (footer) variants.
- **Favicon (`src/app/icon.svg`):** Matches the exact milk-drop emblem.

### Stylesheet Import Order (`src/app/globals.css`)
1. `bootstrap/dist/css/bootstrap.min.css`
2. `swiper/css`, `swiper/css/pagination`, `swiper/css/navigation`
3. `src/styles/theme.css`
4. `src/styles/layout.css`
5. `src/styles/pages.css`

All custom rules use the `.dg-*` prefix to avoid collisions with Bootstrap utilities.

---

## 7. Pages & Routes Reference

Next.js pre-renders **31 routes** statically (`next build`):

### Public Marketing & Commerce Routes
| Route | Rendering | Highlights |
|---|---|---|
| `/` | Static | 13 sections: Announcement bar, Header, Hero, Trust indicators, 6 Featured products, Why Choose Us, How It Works, Subscription banner, Dairy showcase slider, Testimonials slider, FAQ accordion, Newsletter signup, Footer |
| `/shop` | Static shell + Client filtering | Category filter sidebar (10 categories with live counts), Product Type pills (`Fresh Milk`, `Organic`, `Cultured`, `Fresh Dairy`), In Stock toggle, live search, sorting (`Featured`, `Price Low→High`, `Price High→Low`, `Highest Rated`), Quick View modal. Reads `?category=` and `?search=` URL params |
| `/shop/[slug]` | SSG (`generateStaticParams`) | Generates 12 static product pages (`/shop/fresh-cow-milk`, `/shop/buffalo-milk`, `/shop/organic-milk`, `/shop/full-cream-milk`, `/shop/toned-milk`, `/shop/a2-gir-cow-milk`, `/shop/malai-matka-curd`, `/shop/fresh-malai-paneer`, `/shop/farm-cultured-butter`, `/shop/bilona-a2-desi-ghee`, `/shop/spiced-farm-buttermilk`, `/shop/artisan-farmstead-cheese`). Includes image gallery, pack size switcher (`250ml`, `500ml`, `1L`, `2L`), qty selector, Add to Cart, Buy Now, Nutrition/Delivery/Reviews tabs, and 4 related products |
| `/subscriptions` | Static + Client state | Daily/Weekly/Monthly billing toggle, 3 plan cards (`Daily Fresh Plan`, `Family Milk Plan`, `Premium Dairy Plan`), customization form (milk type, qty, start date, time slot), activates plans into `AppContext`, plus live Pause/Resume/Cancel demo panel |
| `/cart` | Static + Client state | Cart items list, qty controls, remove button, free-delivery progress bar (`₹300` threshold), coupon validator with clickable demo chips, order summary, Continue Shopping & Checkout CTAs |
| `/checkout` | Static + Client state | 4-section form (Customer Details, Delivery Address with saved-address autofill buttons, Delivery Preferences, Payment UI for COD / UPI / Online), sticky order summary, validation, creates order in `AppContext`, clears cart, redirects to `/order-success` |
| `/order-success` | Static + Client state | Displays `lastOrder` (or latest order), animated checkmark, Order ID (`DG-YYYY-XXXXXX`), estimated delivery date/slot, address, itemized summary, CTAs |
| `/about` | Static | Farm-to-home story, partner farm stats, Mission & Vision cards, Freshness & Hygiene checklist, plastic-free commitment |
| `/contact` | Static + Client form | Validated contact form with success confirmation, contact details, support hours, social links, Google Maps placeholder panel |

### Customer Account Routes (Demo Simulation)
| Route | Features |
|---|---|
| `/login` | Demo email/password sign-in validation → sets `isLoggedIn = true` and navigates to `/profile` |
| `/register` | Full name, email, phone, password + confirm password validation → creates mock user & logs in |
| `/forgot-password` | Email validation → displays simulated reset confirmation |
| `/profile` | Stats overview (Orders, Active Subscriptions, Saved Addresses) + inline profile editor |
| `/my-orders` | Order history cards with status badges (`Delivered`, `Out for Delivery`, `Confirmed`) and expandable details |
| `/my-subscriptions` | Recurring plans with Pause / Resume / Cancel (via `ConfirmationDialog`) |
| `/addresses` | Full Add / Edit / Delete / Set Default address book |

### Special App Router Files
- `src/app/not-found.js` — Branded 404 page
- `src/app/loading.js` — Branded loading spinner fallback
- `src/app/icon.svg` — Site favicon

---

## 8. Reusable Components Reference

### Common UI (`src/components/common/`)
- **`BrandLogo`**: `{ variant?: 'dark' | 'light', showTagline?: boolean }`
- **`SectionHeading`**: `{ eyebrow, title, subtitle, align?: 'center' | 'left' | 'right', light?: boolean, className }`
- **`QuantitySelector`**: `{ value, min = 1, max = 20, size?: 'sm' | 'lg', onChange, label }`
- **`SearchBar`**: `{ value, onChange, onSubmit, placeholder, autoFocus, navigateOnSubmit, onClose }` — Supports both live controlled filtering (`/shop`) and global redirect search (Header & Mobile drawer).
- **`Breadcrumbs`**: `{ items: Array<{ label, href? }> }`
- **`PageBanner`**: `{ eyebrow, title, description, breadcrumbs }`
- **`LoadingSpinner`**: `{ label }`
- **`EmptyState`**: `{ icon, title, description, actionLabel, actionHref, onAction }`
- **`ConfirmationDialog`**: `{ open, title, message, confirmLabel, cancelLabel, danger, onConfirm, onClose }`
- **`FormInput`**: `{ label, name, type, value, onChange, error, placeholder, required, as?: 'input' | 'select' | 'textarea', rows, options, min }`
- **`ToastContainer`**: Renders global animated toast stack from `AppContext`.
- **`MotionReveal`**: `{ children, delay, y, className }` — Triggers once on viewport scroll (`amount: 0.16`).

### Layout & Feature Components
- **`Providers`**: Wraps `AppProvider` → `CartProvider` → `AnnouncementBar` + `Header` + `<main>` + `Footer` + `CartDrawer` + `ToastContainer`.
- **`Header`**: Tracks scroll elevation, highlights active nav links, toggles animated search bar, shows hydrated cart count badge, opens mobile drawer.
- **`CartDrawer`**: Slide-over drawer with free-delivery progress bar, item qty updates, removals, subtotal/delivery/total, and Checkout link.
- **`ProductCard`**: Displays badges, quick-view trigger, rating, price & strikethrough original price, pack unit, inline qty selector, and Add to Cart button (respects `inStock: false`).
- **`ProductQuickView`**: Animated modal with size selection, stock status, qty selector, Add to Cart (opens drawer), and link to full product page.
- **`SubscriptionCard`**: Displays plan pricing for active frequency (`daily` / `weekly` / `monthly`), savings badge, checklist of benefits, and select action.
- **`AccountShell`**: Sticky sidebar dashboard shell shared across `/profile`, `/my-orders`, `/my-subscriptions`, and `/addresses`.

---

## 9. State Management & LocalStorage

Two React Context providers handle all shared frontend state (both guard hydration before reading/writing `localStorage` to prevent SSR mismatches):

### `AppContext` (`src/context/AppContext.js`)
- **Storage key:** `dudhghar_app_state_v1`
- **State:** `user`, `isLoggedIn` (defaults `true` so dashboard pages are immediately previewable), `addresses`, `orders`, `subscriptions`, `lastOrder`, `toasts`, `hydrated`
- **Actions:**
  - `showToast(message, type = 'success' | 'error' | 'info')`, `removeToast(id)`
  - `updateProfile(updates)`, `mockLogin(email)`, `mockRegister({ name, email, phone })`, `mockLogout()`
  - `addAddress(addr)`, `updateAddress(id, updates)`, `deleteAddress(id)`, `setDefaultAddress(id)`
  - `placeOrder(orderPayload)` — generates `DG-YYYY-XXXXXX` ID, prepends to `orders`, stores `lastOrder`
  - `addSubscription(sub)`, `toggleSubscriptionStatus(id)`, `cancelSubscription(id)`

### `CartContext` (`src/context/CartContext.js`)
- **Storage key:** `dudhghar_cart_v1`
- **State:** `items`, `coupon`, `isDrawerOpen`, `hydrated`
- **Derived Values:** `subtotal`, `itemCount`, `deliveryFee`, `discount`, `total`, `amountToFreeDelivery`
- **Actions:** `addToCart(product, { size, price, quantity, openDrawer, silent })`, `removeFromCart(cartKey)`, `updateQuantity(cartKey, qty)`, `clearCart()`, `applyCoupon(code)`, `removeCoupon()`, `setIsDrawerOpen(bool)`
- **Cart Item Key Format:** `${product.id}__${size}` (allows keeping e.g. `500ml` and `1L` of the same milk as separate line items).

> **Tip:** To reset demo state back to initial defaults, clear `dudhghar_app_state_v1` and `dudhghar_cart_v1` from your browser's DevTools → Application → Local Storage.

---

## 10. Mock Data & Utility Helpers

### Business Constants (`src/utils/format.js`)
- **Currency:** Indian Rupee (`en-IN`, `INR`, 0 decimals) via `formatPrice()`
- **Free Delivery Threshold:** `₹300` (`FREE_DELIVERY_THRESHOLD = 300`)
- **Standard Delivery Fee:** `₹30` (`DELIVERY_FEE = 30`) when subtotal `< ₹300`
- **Mock Coupon Codes:**

| Code | Discount | Minimum Order |
|---|---|---|
| `FRESH10` | 10% off | ₹200 |
| `WELCOME50` | Flat ₹50 off | ₹250 |
| `DUDH100` | Flat ₹100 off | ₹600 |

### Catalog Summary (`src/data/products.js` — 12 Products)
- **Featured on Home (6):** Fresh Cow Milk (`₹72`), Buffalo Milk (`₹86`), Organic Milk (`₹105`), Full Cream Milk (`₹82`), Toned Milk (`₹62`), A2 Milk (`₹115`)
- **Additional Dairy (6):** Malai Matka Curd (`₹65`), Fresh Malai Paneer (`₹135`), Farm Cultured Butter (`₹185`), Bilona A2 Desi Ghee (`₹495`), Spiced Buttermilk / Chaas (`₹38`), Artisan Farmstead Cheese (`₹265` — intentionally marked `inStock: false` to showcase Sold Out UI and availability filter)

### Other Mock Files
- `categories.js`: 10 shop filter categories + 7 home pantry showcase entries.
- `subscriptions.js`: 3 subscription plans with daily/weekly/monthly pricing, 4 delivery time slots (`5:00–6:30 AM`, `6:30–8:00 AM`, `8:00–9:30 AM`, `5:30–7:30 PM`), 6 milk choices, 4 qty options.
- `testimonials.js`: 5 customer reviews with ratings, locations, and plan names.
- `faqs.js`: 6 FAQs covering freshness, delivery slots, pausing, glass bottles, free delivery, and testing.
- `mockOrders.js`: Pre-populated demo user (`Aarav Kulkarni`), 2 saved addresses, 3 orders, and 2 subscriptions (1 Active, 1 Paused).

---

## 11. Animations & Carousels

### Framer Motion Usage
- **Hero Entrance:** Smooth fade/slide on text & scale-in on photography plus staggered floating status cards.
- **Scroll Reveals (`MotionReveal`):** Subtle upward reveals (`viewport={{ once: true, amount: 0.16 }}`) across homepage sections and About cards.
- **Drawers & Modals:** Spring-animated `CartDrawer` and mobile navigation drawer; fade/scale `ProductQuickView` and `ConfirmationDialog`.
- **Interactive Transitions:** Animated `FAQAccordion` expand/collapse, search overlay dropdown, order-success emblem pop, and floating toast alerts.

### Swiper.js Carousels
- **`DairyShowcase.jsx`**: Autoplay category slider with pagination dots (`1.3` slides on mobile up to `5` on desktop).
- **`TestimonialSlider.jsx`**: Autoplay customer story slider (`1` on mobile, `2` on tablet, `3` on desktop).

---

## 12. Media & Image Assets

All images are stored locally inside `public/images/` (no external hotlinked URLs). Images were generated locally to match the brand's cream & forest green aesthetic with no watermarks or logos.

| File Path | Status |
|---|---|
| `public/images/banners/hero-milk.jpg` | Unique generated image |
| `public/images/banners/subscription-banner.jpg` | Unique generated image |
| `public/images/about/dairy-farm.jpg` | Unique generated image |
| `public/images/products/cow-milk.jpg` | Unique generated image |
| `public/images/products/buffalo-milk.jpg` | Unique generated image |
| `public/images/products/organic-milk.jpg` | Unique generated image |
| `public/images/products/full-cream-milk.jpg` | Unique generated image |
| `public/images/products/toned-milk.jpg` | Unique generated image |
| `public/images/products/curd-yogurt.jpg` | Unique generated image |
| `public/images/products/paneer.jpg` | Unique generated image |
| `public/images/products/butter.jpg` | Unique generated image |
| `public/images/products/ghee.jpg` | Unique generated image |
| `public/images/products/buttermilk.jpg` | Unique generated image |
| `public/images/products/a2-milk.jpg` | Local copy of `full-cream-milk.jpg` *(quota fallback)* |
| `public/images/products/cheese.jpg` | Local copy of `butter.jpg` *(quota fallback)* |
| `public/images/about/quality-lab.jpg` | Local copy of `hero-milk.jpg` *(quota fallback)* |

To replace any image later, overwrite the file using the same filename inside `public/images/`—no code updates required.

---

## 13. Understanding the `.next/` Folder

- `.next/` is **auto-generated by Next.js** during `npm run dev` or `npm run build`.
- `.next/server/` contains compiled static HTML and React rendering bundles used internally by Next.js — **it is NOT custom backend code**.
- **Do not** manually edit or delete individual subfolders inside `.next/` (e.g., deleting only `.next/server/` causes `ENOENT: app-paths-manifest.json`).
- Always edit code inside `src/` and `public/`, and add `.next/` to `.gitignore`.

---

## 14. Frontend Validation & User Flows

| Form / Flow | Validation Rules |
|---|---|
| Newsletter | Valid email regex; reveals `WELCOME50` code |
| Contact Form | Name ≥ 2 chars, valid email, valid phone (10–15 chars), required subject, message ≥ 10 chars |
| Login | Valid email, password ≥ 6 chars |
| Register | Name ≥ 2 chars, valid email, valid phone, password ≥ 6 chars, matching confirm password |
| Forgot Password | Valid email |
| Profile Edit | Name ≥ 2 chars, valid email, valid phone |
| Addresses CRUD | Label, recipient name, phone, house no, street, area, city, state, 6-digit pincode |
| Checkout | Customer details + address + 6-digit pincode; creates order, clears cart, redirects to `/order-success` |
| Coupons | Case-insensitive lookup against `COUPONS` + minimum order check |

---

## 15. Phase 2 Backend & SQL Database Blueprint

> Do **not** implement Phase 2 until explicitly approved.

### Recommended SQL Schema (PostgreSQL / MySQL adaptable)

```sql
CREATE TABLE users (
  id BIGSERIAL PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(160) UNIQUE NOT NULL,
  phone VARCHAR(20) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role VARCHAR(20) DEFAULT 'customer',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE addresses (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT REFERENCES users(id) ON DELETE CASCADE,
  label VARCHAR(40) NOT NULL,
  full_name VARCHAR(120) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  house_no VARCHAR(160) NOT NULL,
  street VARCHAR(160) NOT NULL,
  area VARCHAR(120) NOT NULL,
  city VARCHAR(80) NOT NULL,
  state VARCHAR(80) NOT NULL,
  pincode VARCHAR(10) NOT NULL,
  is_default BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE categories (
  id BIGSERIAL PRIMARY KEY,
  slug VARCHAR(80) UNIQUE NOT NULL,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  image_url TEXT
);

CREATE TABLE products (
  id BIGSERIAL PRIMARY KEY,
  category_id BIGINT REFERENCES categories(id),
  slug VARCHAR(120) UNIQUE NOT NULL,
  name VARCHAR(140) NOT NULL,
  product_type VARCHAR(60),
  short_description TEXT,
  description TEXT,
  base_price NUMERIC(10,2) NOT NULL,
  original_price NUMERIC(10,2),
  stock_qty INT DEFAULT 0,
  is_featured BOOLEAN DEFAULT FALSE,
  is_active BOOLEAN DEFAULT TRUE,
  nutrition_json JSONB,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE product_variants (
  id BIGSERIAL PRIMARY KEY,
  product_id BIGINT REFERENCES products(id) ON DELETE CASCADE,
  size_label VARCHAR(30) NOT NULL,
  price NUMERIC(10,2) NOT NULL,
  original_price NUMERIC(10,2),
  stock_qty INT DEFAULT 0
);

CREATE TABLE product_reviews (
  id BIGSERIAL PRIMARY KEY,
  product_id BIGINT REFERENCES products(id) ON DELETE CASCADE,
  user_id BIGINT REFERENCES users(id) ON DELETE SET NULL,
  rating SMALLINT CHECK (rating BETWEEN 1 AND 5),
  comment TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE coupons (
  id BIGSERIAL PRIMARY KEY,
  code VARCHAR(40) UNIQUE NOT NULL,
  discount_type VARCHAR(10) NOT NULL,
  discount_value NUMERIC(10,2) NOT NULL,
  min_order_amount NUMERIC(10,2) DEFAULT 0,
  expires_at TIMESTAMPTZ,
  is_active BOOLEAN DEFAULT TRUE
);

CREATE TABLE orders (
  id BIGSERIAL PRIMARY KEY,
  order_number VARCHAR(30) UNIQUE NOT NULL,
  user_id BIGINT REFERENCES users(id),
  address_snapshot JSONB NOT NULL,
  delivery_date DATE NOT NULL,
  delivery_slot VARCHAR(50) NOT NULL,
  payment_method VARCHAR(30) NOT NULL,
  payment_status VARCHAR(20) DEFAULT 'pending',
  order_status VARCHAR(30) DEFAULT 'confirmed',
  subtotal NUMERIC(10,2) NOT NULL,
  delivery_fee NUMERIC(10,2) DEFAULT 0,
  discount NUMERIC(10,2) DEFAULT 0,
  total NUMERIC(10,2) NOT NULL,
  instructions TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE order_items (
  id BIGSERIAL PRIMARY KEY,
  order_id BIGINT REFERENCES orders(id) ON DELETE CASCADE,
  product_id BIGINT REFERENCES products(id),
  variant_label VARCHAR(30) NOT NULL,
  quantity INT NOT NULL,
  unit_price NUMERIC(10,2) NOT NULL
);

CREATE TABLE subscription_plans (
  id BIGSERIAL PRIMARY KEY,
  slug VARCHAR(80) UNIQUE NOT NULL,
  name VARCHAR(100) NOT NULL,
  daily_price NUMERIC(10,2) NOT NULL,
  weekly_price NUMERIC(10,2) NOT NULL,
  monthly_price NUMERIC(10,2) NOT NULL,
  benefits_json JSONB
);

CREATE TABLE user_subscriptions (
  id BIGSERIAL PRIMARY KEY,
  sub_code VARCHAR(30) UNIQUE NOT NULL,
  user_id BIGINT REFERENCES users(id) ON DELETE CASCADE,
  plan_id BIGINT REFERENCES subscription_plans(id),
  product_id BIGINT REFERENCES products(id),
  address_id BIGINT REFERENCES addresses(id),
  quantity_label VARCHAR(30) NOT NULL,
  frequency VARCHAR(20) NOT NULL,
  time_slot VARCHAR(50) NOT NULL,
  start_date DATE NOT NULL,
  status VARCHAR(20) DEFAULT 'active',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE contact_messages (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL,
  phone VARCHAR(20),
  subject VARCHAR(160),
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Planned Phase 2 Integration Mapping
- Replace `src/data/products.js` & `categories.js` reads with DB-backed API routes or Server Components (`/api/products`, `/api/categories`).
- Replace `AppContext` mock auth with HTTP-only session cookies / JWT (`/api/auth/login`, `/api/auth/register`, `/api/auth/logout`, `/api/auth/forgot-password`).
- Replace `localStorage` cart/orders/subscriptions/addresses with REST endpoints (`/api/orders`, `/api/coupons/validate`, `/api/subscriptions`, `/api/addresses`, `/api/profile`).
- Wire `ContactFormClient` & `NewsletterSection` to `/api/contact` and `/api/newsletter`.
- Integrate Razorpay/UPI gateway on `/checkout` and Google Maps embed on `/contact`.

---

## 16. Troubleshooting

| Issue | Solution |
|---|---|
| `npm.ps1 cannot be loaded because running scripts is disabled` | Use `npm.cmd` and `npx.cmd` in Windows PowerShell. |
| `ENOENT: ... .next\server\app-paths-manifest.json` | A subfolder inside `.next/` was deleted. Run `Remove-Item -Recurse -Force ".next"; npm.cmd run build` and restart `npm.cmd run dev`. |
| Stale demo orders/subscriptions/cart | Clear `dudhghar_app_state_v1` and `dudhghar_cart_v1` from browser Local Storage. |
| CSS edits not showing | Make sure you are editing files in `src/styles/` (`theme.css`, `layout.css`, `pages.css`), **never** `.next/static/css/...`. |

---

*Documentation generated for DudhGhar Phase 1 Frontend (`d:\new-plan\dudhghar-website`).*
