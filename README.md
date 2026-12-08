# Inbble - Same world. Closer.

Official product website for **Inbble (India Bubble)** by **Friends Universe Private Limited**.

Inbble is a free social networking and real-world community application built to help people connect authentically, turn strangers into genuine friends, and host or join local events offline.

---

## Core Product Pillars

- **Connect** - Meet genuine people nearby who share your vibe, language, and interests without awkward cold intros.
- **Make Friends** - Turn conversations, chats, and shared moments into real, lasting friendships across your city.
- **Host Event** - Plan coffee meetups, game nights, weekend walks, or hobby hangouts in seconds and invite your circle.
- **Join Event** - Discover local events happening around you, RSVP in one tap, and turn online connections into offline memories.

---

## Website Architecture & Sections

The single-page React + Vite application is structured into clean, responsive sections with unified horizontal grid alignment (`max-w-[1440px]`):

1. **Sticky Scroll-Aware Navbar (`src/components/Navbar.tsx`)**
   - Blends seamlessly into the Hero section background (`#CDBBFF`) at the top of the page while keeping the centered rounded pill navigation bar (`About`, `Features`, `Why Dolphin`, `Get App`, `Privacy`) crisp white.
   - Smoothly transitions to a white sticky bar once scrolled into the content sections, with a dedicated mobile drawer menu.

2. **Hero Section (`src/components/Hero.tsx`)**
   - Full-bleed brand lavender-violet canvas (`#CDBBFF` -> `#BFA8FF`) featuring the tightly cropped 3D **Inbble** logo alongside the oversized `Inbble` display wordmark (`Fredoka`) and tagline *"Same world. Closer."*

3. **Mission Showcase (`src/components/Showcase.tsx`, `#about`)**
   - Two-column editorial layout pairing the mission statement (*"We exist to turn strangers into real friends."*) with an `IntersectionObserver`-driven 3-card photo stack (`inbble-card-1.jpg`, `inbble-card-2.jpg`, `inbble-card-3.jpg`) that spotlights each image in sequence upon entry before settling into its staggered default layout.

4. **Feature Cards Grid (`src/components/Features.tsx`, `#features`)**
   - Responsive 2x2 grid (`1` column on mobile, `2` columns on tablet/desktop) for **Connect**, **Make Friends**, **Host Event**, and **Join Event**.
   - Full-bleed `16:9` lifestyle imagery paired with **Playfair Display** italic titles/CTAs and **Cormorant Garamond** descriptions inside luminous violet cards.

5. **Brand Philosophy - Why a Dolphin? (`src/components/DolphinStory.tsx`, `#why-dolphin`)**
   - Editorial quote layout explaining why Inbble uses the dolphin symbol - playful connection through sound and empathy - paired with a rounded-square dolphin feature visual (`inbble-dolphins.jpg`).

6. **Download CTA & Footer (`src/components/Footer.tsx`, `#get-app`)**
   - Highlights Inbble availability on **Google Play** and the **Apple App Store** with store download buttons, quick navigation, legal links, and copyright notice (`© 2026 Friends Universe Private Limited. All rights reserved.`).

7. **Legal & Compliance Pages**
   - **Privacy Policy**: `src/components/PrivacyPolicy.tsx` (`#privacy`) and standalone `public/privacy.html` (`/privacy.html`).
   - **Terms of Service**: `src/components/TermsOfService.tsx` (`#terms`) and standalone `public/terms.html` (`/terms.html`).
   - Authored for India's **Digital Personal Data Protection Act, 2023 (DPDP Act)** and **Information Technology Act, 2000**, clearly documenting the 18+ age requirement, zero fees/in-app purchases policy, opt-in map permissions, and Grievance Officer contact details.

---

## Tech Stack & Design Tokens

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite 5 (`tsc && vite build`)
- **Styling**: Tailwind CSS 3 + Lucide React Icons
- **Typography** (loaded via Google Fonts in `index.html`):
  - **Fredoka** (`font-display`) - Inbble wordmark
  - **Playfair Display** (`font-fancy`) - Feature card headings, index tags, and CTAs
  - **Cormorant Garamond** (`font-serif`) - Feature card body copy
  - **Plus Jakarta Sans** (`font-sans`) - UI, navigation, editorial headings, and legal docs
- **Brand Colors** (`tailwind.config.js`):
  - Hero / Card Violet Gradient: `#CDBBFF` to `#BFA8FF`
  - Primary Inbble Purple: `#7850EC`
  - Deep Charcoal Ink: `#26252E`
  - Accent Mint (`inbbl-emerald`): `#10B981`
  - Accent Cyan (`inbbl-cyan`): `#06B6D4`

---

## Project Structure

```text
inbbl/
├── index.html                        # App entry HTML, Google Fonts, and favicons
├── package.json                      # Dependencies & npm scripts
├── tailwind.config.js                # Custom fonts & brand color tokens
├── tsconfig.json                     # TypeScript configuration
├── vite.config.ts                    # Vite build & dev server config
├── .env.example                      # Optional store URL environment template
├── public/
│   ├── apple-touch-icon.png          # iOS home screen icon (180x180)
│   ├── favicon-16x16.png             # Browser tab icon (16x16)
│   ├── favicon-32x32.png             # Browser tab icon (32x32)
│   ├── favicon.ico                   # Multi-resolution ICO favicon
│   ├── privacy.html                  # Standalone static Privacy Policy page
│   ├── terms.html                    # Standalone static Terms of Service page
│   └── assets/
│       ├── inbble-logo.png           # Official 3D Inbble logo mark
│       ├── inbble-card-1.jpg         # Showcase card 1
│       ├── inbble-card-2.jpg         # Showcase card 2
│       ├── inbble-card-3.jpg         # Showcase card 3
│       ├── inbble-feature-connect.jpg
│       ├── inbble-feature-friends.jpg
│       ├── inbble-feature-host.jpg
│       ├── inbble-feature-join.jpg
│       └── inbble-dolphins.jpg       # Why a Dolphin visual
└── src/
    ├── App.tsx                       # Root layout & hash view routing (#privacy / #terms)
    ├── index.css                     # Tailwind directives
    ├── main.tsx                      # React DOM root mount
    ├── vite-env.d.ts                 # Vite env typings
    └── components/
        ├── Navbar.tsx                # Scroll-aware header & mobile drawer
        ├── Hero.tsx                  # Brand hero section
        ├── Showcase.tsx              # Animated 3-card mission section
        ├── Features.tsx              # 4 core pillars card grid
        ├── DolphinStory.tsx          # Editorial "Why a Dolphin?" section
        ├── Footer.tsx                # Play Store / App Store CTA & footer
        ├── InbblLogo.tsx             # Reusable Inbble logo mark component
        ├── PrivacyPolicy.tsx         # Interactive DPDP Privacy Policy view
        └── TermsOfService.tsx        # Interactive Terms of Service view
```

---

## Getting Started

1. **Install dependencies**

```bash
npm install
```

2. **Start local development server**

```bash
npm run dev
```

3. **Build for production**

```bash
npm run build
```

4. **Preview production bundle**

```bash
npm run preview
```

---

## Configuring App Store & Google Play Links

Copy `.env.example` to `.env` and add your live store URLs so the **Google Play** and **App Store** buttons in `src/components/Footer.tsx` link directly to your app listings:

```env
VITE_PLAY_STORE_URL="https://play.google.com/store/apps/details?id=YOUR_PACKAGE_ID"
VITE_APP_STORE_URL="https://apps.apple.com/app/idYOUR_APP_ID"
```

---

© 2026 Friends Universe Private Limited. All rights reserved.
