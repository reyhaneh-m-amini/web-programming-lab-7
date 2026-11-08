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
