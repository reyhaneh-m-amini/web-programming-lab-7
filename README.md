# Web Programming - Assignment 7: Online Shop

A multi-page React shop built with Vite. It uses React Router for navigation, Context + `useReducer` for the signed-in user, and a Zustand store for the cart. Product data comes from the public [DummyJSON](https://dummyjson.com) API.

## Running the project

```bash
npm install
npm run dev      # development server
npm run build    # production build
npm run lint
```

Demo account: username `student@example.com`, password `demo123456` (a fixed pair in `src/api/authApi.js`; replace the username with your own student email if required).

## File organization

```
src/
 ├─ api/
 │   ├─ productsApi.js     fetchProducts / fetchProduct (fetch + AbortSignal, errors on bad status)
 │   └─ authApi.js         simulated login (500 ms delay, fixed credentials)
 ├─ hooks/
 │   ├─ useFetch.js        loading / error / data via useReducer, aborts on change/unmount
 │   └─ useLocalStorage.js useState-shaped hook backed by localStorage
 ├─ context/
 │   └─ AuthContext.jsx    AuthProvider, useAuth, reducer (LOGGED_IN / LOGGED_OUT)
 ├─ store/
 │   └─ cartStore.js       Zustand cart store, persisted via store.subscribe
 ├─ components/
 │   ├─ Layout.jsx         shared layout (NavBar, <Outlet />, footer), owns the theme
 │   ├─ NavBar.jsx         NavLinks, cart count, auth status, theme toggle
 │   ├─ ProductCard.jsx
 │   └─ ProtectedRoute.jsx
 ├─ pages/                 Home, ProductList, ProductDetail, Cart, Login, NotFound
 ├─ App.jsx                route table
 └─ main.jsx
```

## Features

- Routes: `/`, `/products`, `/products/:id` (nested under `/products`), `/cart` (signed-in only), `/login`, and a `NotFound` fallback, all rendered inside a shared layout.
- Product filters (`q` and `category`) live in the URL, so a filtered view can be shared or reloaded.
- Cart with add, remove, quantity change and clear. It survives reloads.
- Light/dark theme that survives reloads.

## Reasoning questions

**1. State choices.**
- *Signed-in user*: Context + `useReducer` (`AuthContext`). It changes rarely (login/logout) and is needed by distant components (NavBar, Login, ProtectedRoute), so Context avoids prop drilling at almost no cost.
- *Cart*: Zustand store (`cartStore.js`). It changes often and is read by several unrelated components (NavBar count, Cart page, detail page), and selectors let each one subscribe to only the slice it needs.
- *Filter values*: the URL query string (`useSearchParams`). That makes the filtered view linkable and reload-safe, and the filtered list itself is derived during render.
- *Product list*: local state inside `ProductList`, held by `useFetch`'s reducer. It is server data used by one page, so it does not need to be global.
- *Theme*: `useLocalStorage` in `Layout`. It is a small preference that must persist, and `Layout` passes it down as props.

**2. Context versus store.** The user changes rarely, so the fact that every Context consumer re-renders on each change is harmless, and Context gives a natural "must be inside a provider" check. The cart changes on every click and Context has no selectors, so every consumer (NavBar, product pages...) would re-render whenever any cart detail changed. Swapping them would make the cart inefficient. Putting the user in a store would work but adds little, and loses the provider-based guard that `useAuth` gives.

**3. Custom hooks.** `useFetch` shares the *logic*: the loading/error/data state machine, the `AbortController` cleanup and the re-run when inputs change. It deliberately does not share *state*: each call to the hook creates its own `useReducer`, so `ProductList` and `ProductDetail` each get their own data, and two components using the same hook never see each other's results. The same rule is why the theme hook is called once in `Layout` and passed down.

**4. Route parameters.** `useParams()` always returns strings, so `id` is the string `"3"`, not the number `3`. It mattered for the "Next product" link, where I use `Number(id) + 1` before building the next URL, and for the cart: the API's `product.id` is a number, so items are stored with the numeric id from the fetched product rather than the string from the URL, otherwise `item.id === product.id` comparisons would never match.

**5. Protected routes.** `ProtectedRoute` only decides what the browser renders. All the code, including the `Cart` component, is shipped to every visitor, and the "signed in" state is just a value in JavaScript memory that anyone can change with dev tools. Real security needs a server: it must verify credentials, issue a session or token, and check it on every request for protected data. The client-side check would remain only as UX.

**6. Deep links.** On a plain static server, reloading `/products/3` asks the server for a file at that path, which does not exist, so the user gets a 404. The Vite dev server has a history-fallback: it answers unknown paths with `index.html`, so the React app loads and React Router then reads the URL. In production the server needs the same rewrite rule (all paths to `index.html`) or a hash-based router.

## Self-study notes

- **Updating one query parameter.** `setSearchParams` replaces the whole query string if given a plain object. The docs allow a functional update, so I copy the previous params into a new `URLSearchParams`, `set`/`delete` only the changed key and return it. That keeps `q` when changing `category` and vice versa. I use `{ replace: true }` so each keystroke does not add a history entry.
- **Safe localStorage initialisation.** `JSON.parse` throws on corrupted data and returns `null` for a missing key (and the stored value could also be valid JSON of the wrong shape). The cart store wraps parsing in `try/catch`, checks `Array.isArray`, and filters out items that do not have the expected fields; `useLocalStorage` falls back to its default on any error. Writes are also wrapped, since storage can be full or disabled.
- **Persisting from outside React.** `useCartStore.subscribe(listener)` runs on every state change. It is registered once at module level in `cartStore.js`, and skips writes when `items` did not change.
- **Light/dark theme.** `Layout` puts `theme-light` or `theme-dark` on a wrapper element. Each class defines CSS custom properties (`--bg`, `--text`, ...) and the rest of the stylesheet only uses `var(--...)`.

## Challenges

- Getting `useFetch`'s dependency handling right: the fetching function is usually an inline arrow, so it cannot be a dependency (it would refetch on every render). I made the caller list its inputs explicitly (`[id]`) and call the fetcher with just the abort signal. I also had to ignore `AbortError` so cancelled requests do not show up as errors.
- Realising that two components calling `useLocalStorage` would not stay in sync, which is why the theme state lives in `Layout`.
- Keeping the NavBar from re-rendering on unrelated cart changes by selecting a computed primitive (the item count) instead of the whole `items` array.
- Remembering the page a visitor wanted before login (`location.state.from`) and using `replace` so that the login page is not left in history.

## Note on protection

Client-side route protection is a user-experience feature, **not security** (see question 5).
