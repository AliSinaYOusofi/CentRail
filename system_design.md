# Landing Page — System Design

## What the App Is

A personal finance mobile app (iOS/Android) built with React Native / Expo. It covers the full loop of tracking where money goes: logging expenses, watching trends, managing subscriptions, and comparing months to understand behaviour changes over time. It also handles the social side of money — tracking what people owe you and what you owe them.

---

## Problems It Solves

| Problem | How the app addresses it |
|---|---|
| "I don't know where my money goes" | Every expense is categorised and surfaced in visual dashboards the moment it's added |
| Subscriptions pile up invisibly | Dedicated recurring-expense tracker with upcoming-payment alerts and a share-of-spend calculation |
| Month-to-month spending feels opaque | Side-by-side month comparison with delta %, biggest mover, new/dropped categories, and cumulative-spend curves |
| Multi-currency life (travel, freelance) | Per-expense currency selection, a built-in converter, and a currency carousel on the home screen |
| Budget discipline is hard | Per-category budgets with a live warning banner when you're close to the limit |
| Money between friends gets messy | A full customer/transaction ledger for tracking who owes what, with Excel export |
| Switching phones means losing history | Cloud sync keeps all data backed up and in sync across devices |

---

## Full Feature List

### 1. Expense Logging
- Quick-add bottom sheet: tap a category → amount → done in seconds
- Full add form: category, amount, currency, date, optional note
- Edit or delete any past expense
- Bulk delete with multi-select

### 2. Categories
- Custom categories with icon picker (brand icons + Ionicons library)
- Custom colour per category
- Reorder, rename, and delete categories
- Category details drill-down: total spend, expense history, trend

### 3. Home Dashboard (Stat Cards)
- **Monthly Spent** — total for the current month with a mini breakdown
- **6-Month Trend** — line chart showing monthly totals; month-over-month delta badge
- **Spending Trend** — daily rolling view of activity
- **Category Breakdown** — donut or bar chart, tap to drill into any category
- **Top Category** — biggest spend bucket this month
- **Biggest Expense** — single most expensive item logged
- **Recurring Summary** — total committed monthly recurring spend
- **Upcoming Recurrings** — next due dates at a glance
- **Net Balance** — money received vs money spent in transactions

### 4. Recurring Expenses
- Add recurring bills with name, amount, currency, frequency (daily / weekly / monthly / yearly), and start date
- Sort and filter recurring list (by name, amount, due date, status)
- Mark active/paused
- Summary card with total monthly commitment

### 5. Monthly Comparison
Pick any two months and compare them across six lenses:
- **Overview** — totals, avg daily spend per month
- **Transactions** — count and total value
- **Biggest Mover** — the category that changed the most in absolute terms
- **Category Shifts** — categories that appeared new or dropped entirely
- **Recurring Costs** — recurring share of total spend for each month
- **Cumulative Spend Sparkline** — day-by-day running totals overlaid; "Month B matched Month A's total by day N" callout
- Info modals throughout explaining each metric

### 6. Multi-Currency
- Per-expense currency (150+ currencies with flag icons)
- Built-in currency converter with live-feel UI
- Currency carousel on home screen showing balances by currency
- Default currency setting

### 7. Budget Management
- Set a monthly budget (global or per-category)
- Live warning banner when nearing the limit
- Visual progress in stat cards

### 8. Transaction Ledger (Money Between People)
- Add customers (from contacts or manually)
- Record transactions: money you paid for someone / money someone owes you
- Per-customer history and balance
- Search, filter, sort customer list
- Export all transactions to Excel

### 9. Search & Filter
- Full-text search across expenses
- Filter by date range, category, currency, amount range
- Sort by date, amount, category

### 10. Data Export
- Export expenses to a file (CSV / structured format)
- Per-month export via month picker

### 11. Cloud Sync
- Automatic sync across devices via cloud backend
- Offline-first: all data stored locally in SQLite, synced when online

### 12. Settings & Personalisation
- Default currency
- Theme (dark / light)
- Account management (sign in, sign up, forgot password, delete account)

---

## Landing Page Architecture

### Tech Stack
- **Framework**: Next.js latest (App Router)
- **Animation**: Framer Motion
- **Styling**: Tailwind CSS
- **Fonts**: Geist (clean, modern, matches the mobile app aesthetic)
- **Deployment**: Vercel

### Page Sections (in order)

#### 1. Hero
- Full-viewport section
- Headline: short, punchy — leads with the core promise (e.g. "Know exactly where your money goes.")
- Sub-headline: one sentence expanding on it
- CTA button: App Store / Google Play (or waitlist if not yet published)
- Animated phone mockup showing the home dashboard — use Framer Motion to animate stat cards fading in one by one, simulating the real app loading

#### 2. Problem Bar
- 3–4 short statements describing the pain before the app
- Each animates in on scroll with `whileInView`
- Dark background, minimal — creates contrast before the solution

#### 3. Core Features Showcase
Three alternating "feature + phone" rows, each with a scrolled-in animation:

| Row | Feature | Visual |
|---|---|---|
| A | Quick expense logging | Phone showing the quick-add sheet sliding up |
| B | Home dashboard | Phone showing stat cards with animated charts |
| C | Monthly comparison | Phone showing the two-month comparison layout |

Animation pattern: phone slides in from one side, text from the other — Framer Motion `initial/animate/exit` with viewport trigger.

#### 4. Feature Grid
Smaller cards for the full feature set, 2–3 columns on desktop, 1 on mobile:
- Custom categories
- Recurring tracker
- Multi-currency support
- Built-in converter
- Budget alerts
- Transaction ledger
- Cloud sync
- Data export

Each card has an icon, title, one-line description. Stagger in with `staggerChildren` on scroll.

#### 5. Stats / Social Proof
If available: number of expenses tracked, currencies supported (150+), months of data visualised. Animated number counters using Framer Motion's `useMotionValue` + `animate`.

#### 6. Monthly Comparison Deep-Dive
A dedicated section for the comparison feature — it's the most unique differentiator.
- Show a split screen or animated toggle between "Month A" and "Month B"
- Highlight the cumulative sparkline and biggest mover
- Copy: "Not just totals. Understand the shape of your spending."

#### 7. Testimonials (placeholder or real)
3 cards, subtle `y: 20 → 0` fade on scroll.

#### 8. Final CTA
- Repeat the download / waitlist CTA
- Clean, high contrast section

#### 9. Footer
- App name, tagline, links (Privacy, Terms, Contact)

---

## Animation Plan (Framer Motion)

| Element | Animation |
|---|---|
| Hero headline | `y: -20 → 0`, `opacity: 0 → 1`, stagger words or lines |
| Hero phone mockup | `scale: 0.9 → 1`, `opacity: 0 → 1` on load |
| Stat cards inside mockup | `y: 20 → 0` staggered with 100ms delay each |
| Problem bar items | `whileInView` slide-up |
| Feature rows (phone + text) | `x: ±60 → 0` slide in from opposite sides |
| Feature grid cards | `staggerChildren: 0.07` on parent, `y: 24 → 0` on each child |
| Number counters | `useMotionValue` counting up on viewport entry |
| CTA buttons | `whileHover: scale: 1.04`, `whileTap: scale: 0.97` |
| Section transitions | `useScroll` + `useTransform` for subtle parallax on hero |

---

## Visual Design Direction

- **Palette**: Near-black background (`#0a0a0a`), white text, one accent colour matching the app's primary (a clean blue or indigo)
- **Radius**: Large rounded corners (matching the app's `borderRadius: 50` modal style)
- **Type scale**: Large bold hero text (clamp 48–96px), medium section titles, small body
- **Phone mockups**: Use a clean device frame (CSS or SVG) with actual app screenshots or designed screen replicas inside
- **Motion feel**: Smooth, weighted — `easing: [0.16, 1, 0.3, 1]` (expo-out) for entrances, faster ease-in for exits

---

## File Structure (Next.js App Router)

```
app/
  layout.tsx          # root layout, fonts, metadata
  page.tsx            # composes all sections

components/
  sections/
    Hero.tsx
    ProblemBar.tsx
    FeatureShowcase.tsx
    FeatureGrid.tsx
    Stats.tsx
    ComparisonDeepDive.tsx
    Testimonials.tsx
    FinalCTA.tsx
    Footer.tsx
  ui/
    PhoneMockup.tsx   # reusable device frame
    FeatureCard.tsx
    AnimatedNumber.tsx
    SectionWrapper.tsx  # shared viewport-trigger wrapper

lib/
  features.ts         # feature card data
  stats.ts            # counter data

public/
  screenshots/        # app screenshots
  icons/              # app icon, store badges
```

---

## SEO & Metadata

```tsx
// app/layout.tsx
export const metadata = {
  title: 'AppName — Personal Expense Tracker',
  description: 'Track expenses, compare months, manage subscriptions, and understand your spending — all in one place.',
  openGraph: {
    images: ['/og-image.png'],  // 1200×630 hero screenshot
  },
}
```

---

## Key Copywriting Angles

**Headline options:**
- "Know exactly where your money goes."
- "Your finances, finally clear."
- "Track less. Understand more."

**The one differentiator to lead with:** The monthly comparison feature — most apps show you totals, this one shows you *change*. That's the hook.

**Tone:** Clean, confident, not corporate. Direct. No emoji overload. Match the aesthetic of the app itself — precise, minimal, purposeful.
