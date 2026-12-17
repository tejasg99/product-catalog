# Product Catalog

A small shop front: browse 100 products, search, filter and sort them, and
manage a cart with a coupon. Product data comes from
[DummyJSON](https://dummyjson.com).

Built with Next.js 16 (App Router), React 19, JavaScript and Tailwind CSS 4.

## Getting started

Requires Node.js 20.9 or newer. There are no environment variables to set.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm start` | Serves the production build |
| `npm run lint` | Runs ESLint |

## Features

- Responsive product grid with loading, error (with retry) and no-results states
- Debounced search by title, category and price filters, and sorting
- Filters are stored in the URL, so a view survives a refresh and can be shared
- Cart with quantity controls that is kept in `localStorage`
- `SAVE10` coupon: 10% off when the subtotal is $500 or more

## How it works

```
API -> useProducts -> all 100 products -+
                                        +-> filterAndSort() -> grid
URL -> useCatalogParams -> filters -----+

Cart actions -> cartReducer -> cart state -> calculateTotals() -> summary
                                   |
                                   +-> localStorage
```

```
src/
  app/          pages and layout
  components/   UI (catalog/, cart/, ui/)
  context/      CartContext: shares and saves the cart
  hooks/        useProducts, useCatalogParams, useDebouncedInput
  lib/          plain functions with no React: filtering, cart rules, totals
```

## Decisions

| Topic | Decision | Why |
|---|---|---|
| Fetching | Once, in the browser | 100 products is a small list, and retrying is simple |
| Filtering | In the browser, with pure functions | Instant, with no extra requests |
| Filter state | The URL is the only source of truth | There is no second copy to keep in sync |
| Search | Typing is local state; the URL updates after a 300 ms pause | Typing feels instant without filtering on every key |
| Cart state | Context and `useReducer` | Enough at this size without a state library |
| Totals | Calculated, never stored | They can't go out of date |
| Money | Calculated in whole cents | Avoids rounding errors such as `0.1 + 0.2` |

## Assumptions

- Selected categories combine with OR. Search, category and price combine with
  AND. Price limits are inclusive.
- Invalid values in the URL are ignored.
- The API gives no currency, so prices are shown in US dollars.
- A quantity stays between 1 and the product's stock. Removing an item is a
  separate button.
- `SAVE10` ignores case and surrounding spaces, and exactly $500 qualifies.
- If the subtotal drops below $500, the coupon is removed with a message. It
  has to be applied again.
- Saved cart data is checked when it is loaded, and invalid items are skipped.
- The API's `discountPercentage` and `minimumOrderQuantity` are not used.

## Accessibility

- Everything uses native buttons, links and form fields, with a visible focus
  outline and a "Skip to content" link.
- When a pressed button disappears, such as "Remove", focus moves to a sensible
  place instead of being lost.
- Result counts, cart changes and errors are announced to screen readers.
- The loading animation respects the "reduce motion" system setting.

## Known limitations

- The cart isn't synced between open tabs: the last tab to change it wins.
- Prices and stock in the cart are copied when an item is added, and are not
  refreshed from the API afterwards.
- There is no checkout.
