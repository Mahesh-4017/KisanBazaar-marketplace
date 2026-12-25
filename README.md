<div align="center">

<!-- Animated Header Banner -->
<img
  src="https://capsule-render.vercel.app/api?type=waving&color=0:151C17,50:1F5C3A,100:151C17&height=210&section=header&text=KisanBazaar&fontSize=64&fontColor=F7F5EF&fontAlignY=38&desc=Direct%20Tractor,%20Spare%20Parts%20%26%20Farm%20Machinery%20Exchange&descSize=18&descColor=56B87F&descAlignY=62&animation=fadeIn"
  alt="KisanBazaar Header Banner"
  width="100%"
/>

<!-- Animated Typing Subtitle -->
<a href="https://github.com/Mahesh-4017/KisanBazaar-marketplace">
  <img
    src="https://readme-typing-svg.demolab.com?font=Inter&weight=600&size=19&duration=2800&pause=900&color=1F5C3A&center=true&vCenter=true&width=760&lines=Buy+%26+Sell+Tractors+with+Private+In-Site+Chat;Shop+Compatible+Spare+Parts+%26+Accessories+in+%E2%82%B9;Interactive+Hairline+Isometric+%26+Framer+Motion+UI;EN+%7C+%E0%A4%B9%E0%A4%BF%E0%A4%A8%E0%A5%8D%E0%A4%A6%E0%A5%80+%7C+%E0%A8%AA%E0%A9%B0%E0%A8%9C%E0%A8%BE%E0%A8%AC%E0%A9%80+%7C+%E0%A4%AE%E0%A4%B0%E0%A4%BE%E0%A4%A0%E0%A5%80+Support;Live+Admin+Analytics+%26+Firebase+Backend"
    alt="Typing SVG"
  />
</a>

<br />

<!-- Live Demo Badge -->
<p>
  <a href="https://kisanbazaar-marketplace-kguq.netlify.app/" target="_blank">
    <img src="https://img.shields.io/badge/LIVE_DEMO-kisanbazaar--marketplace--kguq.netlify.app-1F5C3A?style=for-the-badge&logo=netlify&logoColor=56B87F" alt="Live Demo on Netlify" />
  </a>
</p>

<!-- Tech Stack Badges -->
<p>
  <img src="https://img.shields.io/badge/Next.js-16.2-151C17?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-1F5C3A?style=for-the-badge&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5-151C17?style=for-the-badge&logo=typescript&logoColor=56B87F" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-1F5C3A?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Framer_Motion-12-151C17?style=for-the-badge&logo=framer&logoColor=56B87F" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/Firebase-12-1F5C3A?style=for-the-badge&logo=firebase&logoColor=white" alt="Firebase" />
  <img src="https://img.shields.io/badge/@lucasmarkes%2Fhairline-0.5-151C17?style=for-the-badge" alt="Hairline" />
</p>

<p>
  <a href="https://kisanbazaar-marketplace-kguq.netlify.app/"><strong>Live Site</strong></a> •
  <a href="#features">Features</a> •
  <a href="#architecture-diagrams">Architecture</a> •
  <a href="#visual-showcase">Showcase</a> •
  <a href="#project-structure">Structure</a> •
  <a href="#local-setup">Setup</a> •
  <a href="#admin--security">Admin & Security</a>
</p>

</div>

---

## Overview

**KisanBazaar** is a full-stack agricultural machinery marketplace built for buying and selling **tractors**, **spare parts**, and **farm accessories** in ₹ INR — plus **equipment rentals**, **field repair booking**, **private in-website buyer–seller chat**, **multi-language UI**, and a **single-admin analytics dashboard** backed by Firebase.

It uses an industrial editorial palette (`#F7F5EF` paper, `#1C1F1A` ink, `#1F5C3A` farm green, `#151C17` obsidian, `#56B87F` emerald accent), hidden scrollbars, smooth spring-smoothed scroll progress, and interactive isometric line figures powered by **`@lucasmarkes/hairline/react`** and **`framer-motion`**.

---

## Visual Showcase

<div align="center">
  <img src="./public/Images/about-hero-fleet.jpg" alt="KisanBazaar Tractor Fleet" width="94%" />
</div>

<br />

<table>
  <tr>
    <td align="center" width="25%"><img src="./public/Images/hero-green-cab.png" alt="Flagship Cab Tractor" width="180" /><br /><sub><b>Cab Utility Tractor</b></sub></td>
    <td align="center" width="25%"><img src="./public/Images/hero-red-utility.png" alt="Heavy Utility Tractor" width="180" /><br /><sub><b>Heavy Utility Tractor</b></sub></td>
    <td align="center" width="25%"><img src="./public/Images/hp-mini-orchard.png" alt="Mini Orchard Tractor" width="180" /><br /><sub><b>Mini Orchard 4WD</b></sub></td>
    <td align="center" width="25%"><img src="./public/Images/part-hydraulic-pump.png" alt="Hydraulic Gear Pump" width="145" /><br /><sub><b>Hydraulic Gear Pump</b></sub></td>
  </tr>
  <tr>
    <td align="center" width="25%"><img src="./public/Images/part-filter-kit.png" alt="Filter Service Kit" width="145" /><br /><sub><b>Filter Service Kit</b></sub></td>
    <td align="center" width="25%"><img src="./public/Images/part-clutch-plate.png" alt="Clutch Plate Assembly" width="145" /><br /><sub><b>Clutch Plate Assembly</b></sub></td>
    <td align="center" width="25%"><img src="./public/Images/part-led-headlight.png" alt="LED Work Lights" width="145" /><br /><sub><b>LED Work Lights</b></sub></td>
    <td align="center" width="25%"><img src="./public/Images/cat-tractors-field.jpg" alt="Field Action" width="180" /><br /><sub><b>Field Ready Fleet</b></sub></td>
  </tr>
</table>

---

## Features

| Module | Highlights |
| --- | --- |
| **Interactive Showroom Hero** | Floating transparent tractor cutouts with spring drive-in transitions, outlined HP watermarks, scroll & pointer parallax, `layoutId` pill selector, brand marquee, and live `@lucasmarkes/hairline/react` plinth (`Terrain`, `Turntable`, `Exploded`). |
| **Shop By Horsepower** | Interactive power-band selector (`Under 30 HP`, `31–45 HP`, `46–60 HP`, `60+ HP`) with animated output bars, implement tags, studio cutouts, and live Hairline feature cards (`Padlock`, `Sieve`, `Plot`). |
| **Dual Buying Flow** | **Tractors:** Request Quote, Book Test Drive & Private In-Site Chat. **Spare Parts & Accessories:** Shopping cart and test-mode checkout in ₹ INR. |
| **Private In-Website Chat** | Real-time Firestore messaging (`chats/{id}/messages`) directly inside `/dashboard/messages`. Public listing cards **never expose phone numbers or WhatsApp links**. |
| **Privacy-First Contact Rules** | Phone number is **optional** in `/dashboard/settings` while browsing or chatting, and **required** (10-digit Indian mobile validation) only when **selling** (`/sell`) or **purchasing** (`/checkout`). Saved privately inside `users/{uid}`. |
| **Image Uploads (Zero-Block)** | `/sell`, `/dashboard/my-listings/[id]/edit`, and `/admin/products` compress images client-side via `<canvas>` so uploaded card photos save reliably and render immediately even if Firebase Storage rules aren't configured yet. |
| **Ratings & Reviews** | Live Firestore 1–5 star ratings and comments on `/listing/[id]`, aggregated inside the admin analytics dashboard. |
| **Equipment Compare Lab** | Side-by-side comparison for up to 3 machines with animated bars (Price, HP, Hours Run, Year), difference-only toggle, and snapshot winners. |
| **Rentals & Field Repair** | Hourly/daily rental estimator with live booking request modal, plus filterable workshop/on-farm repair services and booking flow. |
| **Multi-Language i18n** | Instant client-side switching between **English**, **हिन्दी (Hindi)**, **ਪੰਜਾਬੀ (Punjabi)**, and **मराठी (Marathi)** persisted in `localStorage`. |
| **Site-Wide Scroll System** | Spring-smoothed top emerald progress bar, floating circular SVG scroll-to-top ring, desktop section-jump rail, route entrance transitions, and full `prefers-reduced-motion` support. |
| **Admin Dashboard & Analytics** | Single-UID locked `/admin` panel with collapsible sidebar, product CRUD, enquiries & orders managers, total/new/inactive user tracking (`7d+` / `30d+` not returned), missing-phone filter, **Top Purchased Items**, and **Top Rated Items**. |

---

## Architecture Diagrams

### 1. System Architecture

```mermaid
flowchart LR
    U[Browser / Mobile Client] --> N[Next.js 16 App Router]
    N --> UI[Storefront, Dashboard & Admin UI]
    UI --> M[Framer Motion + @lucasmarkes/hairline]
    UI --> I18N[i18n Context: EN / HI / PA / MR]
    UI --> CART[Cart Context]
    UI --> API[Next.js Route Handlers]
    UI --> FBClient[Firebase Client SDK]

    API --> FBAuth[Firebase Auth REST]
    API --> FBRest[Firestore REST API]
    API --> FBStore[Firebase Storage REST]

    FBClient --> FBAuth
    FBClient --> FS[(Cloud Firestore)]
    FBClient --> FBAnalytics[Firebase Analytics]
    FBRest --> FS

    FS --> COL1[products]
    FS --> COL2[listings]
    FS --> COL3[users]
    FS --> COL4[chats / messages]
    FS --> COL5[orders & enquiries]
    FS --> COL6[ratings]
```

### 2. Dual Commerce Flow

```mermaid
flowchart TD
    V[Visitor Lands on KisanBazaar] --> BROWSE[Browse / Filter Catalog]
    BROWSE --> TYPE{Item Type?}

    TYPE -->|Tractor / Heavy Machine| DETAIL[Product Detail Page]
    DETAIL --> QUOTE[Get Quote]
    DETAIL --> DRIVE[Book Test Drive]
    DETAIL --> CHAT[Private In-Site Chat]
    DETAIL --> RATE[1-5 Star Rating & Review]
    QUOTE --> ENQ[(Firestore: enquiries)]
    DRIVE --> ENQ
    CHAT --> MSG[(Firestore: chats + messages)]

    TYPE -->|Spare Part / Accessory| CART[Add to Cart]
    CART --> CHECKOUT[Test-Mode Checkout]
    CHECKOUT --> VALIDATE{Valid Real Contact?}
    VALIDATE -->|Yes| ORDER[(Firestore: orders + users profile)]
    VALIDATE -->|No| ERR[Inline Validation Prompt]
```

### 3. Private Chat & Seller Privacy Sequence

```mermaid
sequenceDiagram
    participant B as Buyer
    participant UI as ListingCard / Page
    participant FS as Cloud Firestore
    participant S as Seller Dashboard
    participant A as Admin Console

    Note over B,UI: Phone number is NEVER exposed on public cards
    B->>UI: Click "Chat" on listing card
    UI->>FS: Open / create chats/{buyerId}_{listingId}
    B->>FS: Send message in chats/{id}/messages
    FS-->>S: Real-time onSnapshot update
    S->>FS: Reply directly inside KisanBazaar

    Note over S,FS: When posting on /sell, real phone is saved privately in users/{uid}
    S->>FS: Save phone in users/{uid} (owner + admin read only)
    S->>FS: Publish listing in listings (no phone field)
    A->>FS: View analytics, inactive users (7d+/30d+) & contact status
```

### 4. Admin Analytics Overview

```mermaid
flowchart LR
    AUTH[Admin Login + Single ADMIN_UID Gate] --> DASH[/admin Analytics Overview]
    DASH --> U1[Total Users & New Accounts 7d]
    DASH --> U2[Users Not Back in 7d+ / 30d+]
    DASH --> U3[Missing Phone Directory Filter]
    DASH --> O1[Orders & Test ₹ Volume]
    DASH --> O2[Top Purchased Items]
    DASH --> R1[Average Rating & Top Rated Items]
    DASH --> C1[Products, Enquiries & Orders CRUD]
```

---

## Project Structure

```text
kisanbazaar/
├── firebase/
│   ├── firestore.rules           # Role-locked Firestore security rules
│   └── storage.rules             # Admin-only Storage upload rules
├── public/
│   └── Images/                   # Cropped transparent cutouts & editorial banners
├── src/
│   ├── app/
│   │   ├── admin/                # Locked admin portal (analytics, products, users, orders, enquiries)
│   │   ├── api/                  # REST routes (products, orders, enquiries, admin CRUD & upload)
│   │   ├── buy/                  # Shop with search & filters (tractors + parts)
│   │   ├── cart/ & checkout/     # Spare parts cart & test-mode checkout
│   │   ├── categories/           # Animated taxonomy directory with live Hairline Riffle
│   │   ├── compare/              # 3-machine side-by-side comparison lab
│   │   ├── dashboard/            # Seller dashboard, messages, my-listings, saved, settings
│   │   ├── listing/[id]/         # Tractor detail, quote/trial, private chat & Firestore ratings
│   │   ├── rental/               # Hourly/daily rental fleet & booking request modal
│   │   ├── repair/               # Repair services catalog & booking flow
│   │   ├── sell/                 # 5-step seller wizard with live preview & photo upload
│   │   ├── about/ & help/        # Brand story & searchable FAQ/support desk
│   │   ├── login/ & register/    # Firebase Auth flows
│   │   └── page.tsx              # Animated showroom homepage
│   ├── components/
│   │   ├── admin/                # AdminShell (collapsible sidebar), Products, Users, Orders, Enquiries
│   │   ├── home/                 # Hero, SearchBar, VideoSection, Categories, FeaturedListings, PopularParts, WhyChooseUs, HowItWorks, Footer-Banner
│   │   ├── layout/               # AppShell, Navbar, Footer
│   │   ├── motion/               # MotionPrimitives, ScrollExperience, HairlineFigure
│   │   └── ui/                   # ListingCard, PartCard, primitives
│   ├── context/                  # AuthContext, CartContext, LanguageContext
│   ├── data/                     # Categories, spare parts, sample data
│   ├── hooks/                    # useStoreProducts, useAuth, helpers
│   └── lib/
│       ├── firebase/             # Server REST helpers & TypeScript DB types
│       ├── i18n/                 # EN, HI, PA, MR translation dictionaries
│       └── imageUpload.ts        # Client-side image compression for reliable card photos
└── next.config.ts
```

---

## Local Setup

### 1. Clone & Install

```bash
git clone https://github.com/Mahesh-4017/KisanBazaar-marketplace.git
cd KisanBazaar-marketplace
npm install
```

### 2. Configure Environment Variables

Create `.env.local` in the project root (never commit this file — it is ignored by `.gitignore`):

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=your_measurement_id

# Single authorized admin user's Firebase UID
ADMIN_UID=your_admin_firebase_uid
```

### 3. Publish Firebase Rules

1. Create a Firebase project with **Authentication (Email/Password)** and **Cloud Firestore** enabled.
2. Create your single admin user in **Authentication → Users** and paste that UID into `ADMIN_UID` in `.env.local` (and replace the UID check inside `firebase/firestore.rules` & `firebase/storage.rules`).
3. Publish [`firebase/firestore.rules`](./firebase/firestore.rules) in **Firestore Database → Rules**.
4. *(Optional)* Publish [`firebase/storage.rules`](./firebase/storage.rules) in **Storage → Rules** if enabling Firebase Storage uploads.

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) locally, or visit the live deployment at [https://kisanbazaar-marketplace-kguq.netlify.app/](https://kisanbazaar-marketplace-kguq.netlify.app/).

---

## Admin & Security

- **`/admin` Protection:** Server middleware blocks unauthenticated requests to `/admin/*` (except `/admin/login`), and all admin API routes verify the Firebase ID token against `ADMIN_UID`.
- **Fail-Closed Auth:** If `ADMIN_UID` (and `ADMIN_EMAIL`) are missing, admin access is denied automatically.
- **Data Privacy:** Public `listings` documents never store seller phone numbers; phone numbers live exclusively inside `users/{uid}` (readable only by the account owner and the authorized admin).
- **Test-Mode Payments:** Parts checkout runs strictly in test mode — no real cards or live payments are processed.

---

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Next.js 16 Turbopack development server |
| `npm run build` | Build production bundle |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint checks |

---

<div align="center">

<!-- Animated Footer Wave -->
<img
  src="https://capsule-render.vercel.app/api?type=waving&color=0:151C17,50:1F5C3A,100:151C17&height=120&section=footer&animation=fadeIn"
  alt="KisanBazaar Footer"
  width="100%"
/>

<sub>Built with Next.js 16, React 19, Tailwind CSS, Framer Motion, @lucasmarkes/hairline, and Firebase.</sub>

</div>
