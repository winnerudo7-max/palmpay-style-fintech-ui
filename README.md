# PayPulse — PalmPay-Inspired Fintech UI Demo

A responsive, modern consumer fintech landing page inspired by PalmPay, built as an educational and portfolio demonstration using mock NGN (₦) data only.

> **Disclaimer:** Unofficial demo/portfolio project. Not affiliated with PalmPay. This application runs 100% client-side, makes no regulatory license claims, and never collects real credentials, PINs, or payment details.

## Live Demo

- **GitHub Pages:** `https://winnerudo7-max.github.io/palmpay-style-fintech-ui/`

## Highlights & Interactive Features

- **Sticky Responsive Navbar** with desktop links (`Personal`, `Business`, `Bills & Data`, `Savings`, `FAQ`), smooth mobile drawer, and a `Get the App` demo preview modal.
- **Hero & Interactive Mobile Wallet Mockup** featuring a toggleable NGN (`₦`) balance, `+ Add ₦25k` simulated top-up, quick actions (`Send`, `Airtime`, `Data`, `Bills`) with inline confirmations, cashback toast feedback, and a live sample transaction history.
- **Core Services Grid** covering Instant Bank Transfers, Airtime/Data & Utility Bills, Flexible Savings & Target Goals, Cashback & Rewards, Virtual & Physical Debit Cards, and Merchant POS & Business Accounts.
- **PayPulse Business Snapshot** highlighting a mock merchant settlement overview for counter POS, transfers, and QR Counter Pay.
- **Savings & Cashback Estimator** with interactive sliders for deposit amount (`₦10,000`–`₦5,000,000`) and duration (`1–12 months`), plan switcher (`Flex Vault 12% p.a.` vs `Target Lock 15% p.a.`), illustrative return breakdown, and milestone bar visualization.
- **Quick Bill Preview** with animated tabs (`Airtime`, `Data`, `Electricity`, `Cable TV`), mock provider & package selectors, transparent `₦0.00` convenience fee summary, and simulated receipt preview.
- **Security & Trust Section** presenting generic demo security pillars (encryption, PIN/biometric concepts, alert monitoring, and 24/7 support) plus a Safe Demo Guarantee callout.
- **FAQ Accordion** with smooth expand/collapse transitions.
- **Footer** with organized links, client-side newsletter mockup, social icons, and project disclaimer.

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** Lucide React
- **Animations:** Framer Motion (with `reducedMotion="user"` support)
- **Typography:** Plus Jakarta Sans & Inter (Google Fonts)
- **Deployment:** GitHub Actions + GitHub Pages

## Local Setup

```bash
# 1. Clone the repository
git clone https://github.com/winnerudo7-max/palmpay-style-fintech-ui.git
cd palmpay-style-fintech-ui

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Run type-check and build for production
npm run build

# 5. Preview the production bundle locally
npm run preview
```

## GitHub Pages Configuration

- `vite.config.ts` sets `base: '/palmpay-style-fintech-ui/'` for production builds (and supports overriding via `VITE_BASE_PATH`).
- `.github/workflows/deploy.yml` builds and publishes `dist/` automatically to GitHub Pages on every push to `main` (or manually via `workflow_dispatch`).
- Make sure **Settings → Pages → Build and deployment → Source** is set to **GitHub Actions** in the repository settings.
