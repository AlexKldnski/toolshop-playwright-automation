# E2E Testing Approach — Practice Software Testing (Toolshop)

Target: https://practicesoftwaretesting.com/ (Angular demo app)
Stack: Playwright + TypeScript, Page Object Model, `data-test` selectors.

## Current coverage

| Spec | Coverage |
|---|---|
| `login.spec.ts` | Title, sign-in (`customer@practicesoftwaretesting.com`/`welcome01` → Jane Doe), invalid credentials, malformed email |
| `account-registration.spec.ts` | Successful registration (unique timestamped email), required-field errors on empty submit |
| `filters.spec.ts` | Category filter (Power Tools → Drill), product search |
| `product.spec.ts` | Product detail navigation (tile → `/product/:id`) |
| `cart.spec.ts` | Guest cart: add, quantity update, remove, totals |
| `checkout.spec.ts` | `@smoke` full E2E: sign-in → cart → address → credit card payment → confirmation → invoice first in My Invoices |
| `guest-checkout.spec.ts` | `@smoke` guest E2E: cart → guest details → address → payment → invoice confirmation |
| `contact.spec.ts` | `@smoke` guest contact form → success message |
| `account.spec.ts` | Sign out → login page, `/account` no longer accessible |
| `my-messages.spec.ts` | New customer's empty inbox, submitted message in list and details, reply → `IN_PROGRESS` |

Established patterns to keep:

- POM with `data-test` selectors; label-based locators only where `data-test` values are unstable (e.g., category checkbox ULIDs)
- `test.step()` blocks for critical-path flows
- Unique `test-${Date.now()}@example.com` emails per registration
- `HomePage.goto()` waits for product tiles → guards against Angular re-render wiping inputs
- `expect(...).toPass()` polling for asynchronously reloading product grids

## Test matrix by user journey

### 1. Catalog discovery (`filters.spec.ts`, `product.spec.ts`)
- [x] Category filter, search
- [x] Sort by price (verify `product-price` order)
- [x] Pagination through product grid
- [x] Product detail navigation (tile → `/product/:id`, name/price/description/add-to-cart visible)
- [x] Brand filter, eco-friendly filter

### 2. Cart (`cart.spec.ts`) — guest cart via session storage, no login needed
- [x] Add product → `cart-quantity` badge increments
- [x] Cart page: line items, quantity update, remove item, total recalculation

### 3. Checkout — flagship E2E

**Registered customer (`checkout.spec.ts`)**
- [x] Login → add product → cart → proceed → confirm address → payment (Credit Card) → confirm → invoice confirmation
- [x] Invoice visible under My Account → Invoices

**Guest (`guest-checkout.spec.ts`)**
- [x] Add product → cart → "Continue as Guest" (email + name) → billing address → payment → confirm → invoice confirmation
- [ ] Guest details validation errors on empty submit

### 4. Account area (`account.spec.ts`)
- [x] Sign out → redirected to login, `/account` no longer accessible
- [ ] Favorites: heart a product → My Favorites → remove
- [ ] Profile update → saved confirmation
- [ ] Invoices list for demo customer

### 5. Contact (`contact.spec.ts`)
- [x] Guest submits contact form → success message
- [x] Logged-in user sees message under My Messages (`my-messages.spec.ts`, registers a new user per test)
- [x] Empty inbox for a new user, reply to a message

### 6. Negative/edge cases
- [x] Invalid login credentials, malformed email, empty registration submit
- [ ] Invalid DOB, weak password, duplicate email registration

## Structure

New page objects:

- `product-page.ts` — add to cart, quantity, favorites heart
- `cart-page.ts` — line items, quantity, totals
- `checkout-page.ts` — steps: cart → sign-in → address → payment → confirm
- `contact-page.ts`
- Account sub-pages: profile, favorites, invoices, messages (NavBar links already exposed)

## Conventions & strategy

- **Auth for non-auth tests**: UI login remains the auth verification test; other suites (checkout, account) should log in via REST (`api.practicesoftwaretesting.com/users/login`) in a `beforeEach` or `storageState` fixture for speed and isolation
- **Test data**: unique emails per run; stable seeded products ("Combination Pliers", "Bolt Cutters")
- **Tags**: one `@smoke` test per suite (sign-in, search, add-to-cart, checkout happy path) for a fast PR gate; full suite on main/nightly
- **Browser matrix**: Jenkins runs `--project=chromium` per commit; all 3 projects (chromium/firefox/webkit) nightly or on release tags
- **Parallelism**: tests are independent (fresh context, unique emails, per-context cart) — raise `workers` locally as suite grows; keep CI at 1 until checkout is stable
- **API assist**: use `api.practicesoftwaretesting.com` to verify side effects (invoice created, message stored) without deep UI drilling

## Target layout

```
tests/
  login.spec.ts                # auth (done)
  account-registration.spec.ts # registration (done)
  filters.spec.ts              # search + filters + sort + pagination (done)
  product.spec.ts              # detail page (done)
  cart.spec.ts                 # guest cart (done)
  checkout.spec.ts             # money path E2E (registered)
  guest-checkout.spec.ts       # money path E2E (guest)
  account.spec.ts              # sign out (done); profile, favorites, invoices
  contact.spec.ts              # contact form (guest done)
  my-messages.spec.ts          # logged-in messages: list, details, reply (done)
pages/
  + product-page.ts, cart-page.ts, checkout-page.ts,
    contact-page.ts, account/*.ts
```

## Next up

Highest-value next tests: **account area** (favorites, profile, invoices list) — checkout happy path is now the suite's regression anchor.
