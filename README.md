# Admin Dashboard

A SaaS-style admin dashboard and product management system built on the [DummyJSON](https://dummyjson.com/) products API, styled in a Stripe/Linear-inspired visual language.

## Tech Stack

- **React 19** + **Vite 8** (Rolldown)
- **React Compiler** (via `@rolldown/plugin-babel` + `babel-plugin-react-compiler`)
- **React Router DOM 6** — routing + URL state sync
- **Tailwind CSS v4** — CSS-first config via `@theme`, no `tailwind.config.js`
- **SCSS** — hand-written animations, mixins, and component styling that Tailwind utilities don't cover cleanly
- **Axios** — API layer
- **Context API + `useReducer`** — all state management (no external store library)
- Plain hand-built **SVG charts** (no charting library)

No TypeScript, no Zustand, no clsx, no Recharts — by design, to keep the dependency surface minimal and every line of logic visible in the codebase.

## Getting Started

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

### Demo accounts (real DummyJSON users, role assigned locally)

| Role  | Username   | Password       |
| ----- | ---------- | -------------- |
| Admin | `emilys`   | `emilyspass`   |
| User  | `michaelw` | `michaelwpass` |

Any other valid DummyJSON login also works and defaults to the User role. See `src/utils/constants.js` → `ROLE_OVERRIDES` to add more admins.

## Features

**Auth & RBAC**

- Real login against `dummyjson.com/auth/login`, session persisted to `localStorage`
- Protected routes, role-gated `/analytics` route
- Non-admins can never see hidden products — enforced in both the list and direct-URL product detail access

**Product Listing** (`/products`)

- Debounced search, category/rating/stock/price-range/published filters, sortable by name/price/rating/stock
- Table view (with show/hide + drag-to-reorder columns) and Card view
- Pagination, all state synced to the URL (`?search=&category=&rating=&sort=&page=`) — refresh and back/forward both restore state exactly

**Product Detail** (`/products/:id`)

- Image gallery/carousel, full spec breakdown, reviews, tags

**Analytics** (`/analytics`, admin-only)

- Total/published/hidden/out-of-stock counts, average rating, average price, total inventory value
- Category distribution (pie), average price by category (bar), average rating by category (line) — all hand-drawn SVG
- Top rated products

**Other**

- Dark/light theme, persisted
- Toast notifications, loading skeletons, error boundary, 404 page, empty states
- Mobile drawer navigation, responsive at all breakpoints

## Architecture Notes

- **Client-side filtering:** DummyJSON only supports `search` and `category` as real query params. Rating, stock, price range, and published-status filters are applied client-side after fetching the matching set, then paginated in-memory. Pagination _behaves_ like server pagination (URL-tracked page, fixed page size) even though the slicing happens locally.
- **Publish/Hide is local-only:** DummyJSON has no write-back for this, so toggle state lives in `ProductContext` (a `useReducer`) and persists to `localStorage`, keyed by product ID.
- **Roles are simulated:** DummyJSON has no role field, so a role is assigned locally based on username after a real login call — see `authService.js`.
- **Tailwind v4 dark mode:** v4 defaults `dark:` to the OS `prefers-color-scheme` media query. Since theme is toggled manually, `src/styles/index.css` overrides this with `@custom-variant dark (&:where(.dark, .dark *));` so `dark:` utilities respond to the `.dark` class instead.

## Known Gaps

- Category filter is currently single-select, not multi-select
- Sidebar collapse is manual (button toggle), not automatic at the tablet breakpoint
- No simulated real-time updates (polling/WebSocket mock) yet
- No route-level code splitting (`React.lazy`) yet — pages import eagerly

## Folder Structure

```
src/
├── api/            # axios instance + interceptors
├── services/        # auth + product API calls
├── context/          # Auth, Theme, Product, Toast providers
├── hooks/            # useAuth, useProducts, useUrlState, useDebounce, etc.
├── utils/            # constants, formatters, RBAC permission checks
├── layouts/           # AuthLayout, DashboardLayout
├── routes/            # ProtectedRoute, AppRoutes
├── components/
│   ├── common/          # Button, Card, Badge, Input, Select, Skeleton, Toast, Pagination, ErrorBoundary, EmptyState
│   ├── layout/           # Sidebar, Navbar, Breadcrumb, ProfileDropdown, NotificationsDropdown, MobileDrawer
│   ├── products/          # ProductTable, ProductCard, ProductGrid, ProductFilters, ProductSearch, PublishToggle, ColumnCustomizer
│   └── analytics/         # StatsCard, CategoryPieChart, PriceBarChart, RatingLineChart
├── pages/              # Login, ProductsList, ProductDetail, Analytics, NotFound
└── styles/             # Tailwind entry + SCSS variables/mixins/animations
```
