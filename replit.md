# Green Narra Campsite Terminal

A mobile UI design kit for **Green Narra Campsite** — a real family-run campsite in
Tadiangan, Tuba, Benguet, Philippines. The app combines a **Guest App** (booking,
trips, gallery, account) and an **Admin Dashboard** (operations, management,
finance, settings) in a single Expo project, with a role toggle that swaps the
tab layout at runtime.

## Stack

- Expo Router 6 with NativeTabs (Liquid Glass on iOS 26+, classic Tabs + BlurView fallback)
- React Native 0.81 + React Compiler
- AsyncStorage for role persistence and bookings
- react-native-svg for the QR placeholder, occupancy map, and revenue bar chart
- expo-image, expo-linear-gradient, expo-haptics, expo-symbols, @expo/vector-icons (Feather)
- Inter font via @expo-google-fonts/inter (400/500/600/700)

## Design system

- Forest-green dark theme only (`userInterfaceStyle: dark` in app.json)
- `#0F1F15` background, `#1B3022` cards, `#2D5A27` moss, `#7FB069` leaf primary,
  `#F5F1E8` cream foreground, `#D4A574` warm gold, `#D97757` terracotta
- 16px radius, Inter typography, no emojis (Feather + SF Symbols only)
- All semantic tokens in `constants/colors.ts`, accessed via `useColors()` which
  also exposes `colors.brand.*` for non-semantic gradients/charts

## Architecture

```
app/
  _layout.tsx              — providers (RoleProvider, BookingsProvider, QueryClient)
  index.tsx                — redirects to /(guest) or /(admin) based on stored role
  (guest)/
    _layout.tsx            — 5-tab bottom bar (Home, Book, Trips, Gallery, Account)
    index.tsx              — Home (hero, weather, quick search, promotions, next trip)
    booking.tsx            — Calendar, spot selection, headcount stepper, sticky CTA
    bookings.tsx           — My Bookings list + QR ticket modal
    reviews.tsx            — Pinterest gallery / reviews / staff picks
    account.tsx            — Profile + menu + "Switch to Admin View"
  (admin)/
    _layout.tsx            — 4-tab bottom bar (Dashboard, Manage, Finance, Settings)
    index.tsx              — Stats grid, arrivals list, quick actions, occupancy map
    management.tsx         — Inquiry review with approve / request changes
    finance.tsx            — Live folio, revenue bar chart, guest insights
    settings.tsx           — Staff roles, price editor, "Switch to Guest View"
contexts/
  RoleContext.tsx          — guest|admin role persisted to AsyncStorage
  BookingsContext.tsx      — user-created bookings persisted to AsyncStorage
data/mockData.ts           — Inquiries, folio, staff, reviews, spot map, revenue, etc.
components/
  Screen, Card, StatCard, SegmentedTabs, Pill, Header, Buttons,
  Avatar, IconCircle, Stars, QRPlaceholder, CalendarGrid, BarChart, SpotMap
```

## How role switching works

- Default role is `guest`. Tapping "Switch to Admin View" on the guest Account
  screen calls `setRole('admin')` (persists to AsyncStorage) and
  `router.replace('/(admin)')`.
- The reverse happens on the admin Settings screen with "Switch to Guest View".
- On cold start, `app/index.tsx` reads the persisted role and redirects.
