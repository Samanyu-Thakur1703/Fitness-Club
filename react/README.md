# THE VYBE — React SPA

React 19 + Vite 7 + React Router 7 implementation of **THE VYBE** Fitness Club website, featuring lazy-loaded routes, memoized contexts and cards, dark/light themes, a live Wger REST API Exercise Library, local PBKDF2 authentication, an athlete profile with a sanitized JSON inspector, and automated unit, React Testing Library, and Playwright E2E tests.

> **Educational Demo Note:** Authentication, profile metrics, and contact inquiries run locally in `localStorage` (no private backend server), while the `/exercises` page integrates the public [Wger REST API](https://wger.de/api/v2/exerciseinfo/).

---

## Run Locally

Use **Node.js 22.12+** (compatible with Vite 7). From this `react/` folder:

```sh
npm install
npm run dev
```

*(On Windows PowerShell where `npm.ps1` is blocked by execution policy, use `npm.cmd`.)*

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Create the code-split production bundle in `dist/`. |
| `npm run preview` | Preview the built `dist/` bundle locally. |
| `npm run test:unit` | Run `tests/services.test.js` (38 unit tests via `node --test`). |
| `npm run test:ui` | Run `tests/ui.test.jsx` (Vitest + React Testing Library UI tests). |
| `npm test` | Run both `test:unit` and `test:ui`. |
| `npm run test:e2e` | Run Playwright browser checks against `vite preview` (build first). |
| `npm run format` | Format source, tests, and config files with Prettier. |

---

## Routes

| Route | Component | Description |
| --- | --- | --- |
| `/` | `Splash` | Splash screen with animated progress bar; redirects to `/home` after 5s. |
| `/home` | `Home` | Landing page hero, 4 data-driven `ProgramCard` items, and contact section. |
| `/programs/:slug` | `ProgramDetail` | Dynamic program page (`strength-training`, `cardio-fitness`, `flexibility-mobility`, `nutrition-coaching`). |
| `/programs` | `Navigate` | Redirects to `/home#programs`. |
| `/exercises` | `Exercises` | Live Wger REST API explorer with search, category filter chips, and loading/empty/error states. |
| `/contact` | `Contact` | Controlled inquiry form with validation, inline `role="status"` success state, hours, and FAQs. |
| `/login`, `/register` | `Login`, `Register` | Controlled auth forms with validation and PBKDF2 local storage persistence. |
| `/profile` | `Profile` | Signed-in athlete dashboard + sanitized JSON inspector, or guest access prompt. |
| `*` | `NotFound` | Fallback 404 page. |

`src/App.jsx` also redirects legacy `.html` paths (`/index.html`, `/home.html`, `/contact.html`, `/profile.html`, `/html/profile.html`, `/login.html`, `/html/login.html`, `/register.html`, `/html/register.html`, and all four `/<program-slug>.html` URLs) while preserving hash fragments.

---

## Folder Structure

```text
react/
├── index.html                    # Vite entry HTML
├── package.json                  # Dependencies and test/build scripts
├── vite.config.js                # Vite + Vitest (jsdom) configuration
├── vercel.json                   # Vercel SPA fallback rewrite
├── public/
│   ├── _redirects                # Netlify SPA fallback rewrite
│   └── assets/logo.png           # Logo served at /assets/logo.png
├── tests/
│   ├── setup.js                  # Vitest + @testing-library/jest-dom setup
│   ├── services.test.js          # 38 unit tests for storage, auth, and inquiries
│   ├── ui.test.jsx               # React Testing Library UI integration tests
│   └── e2e.js                    # Playwright E2E and layout parity suite
└── src/
    ├── main.jsx                  # Mounts App with BrowserRouter, ThemeProvider, AuthProvider
    ├── App.jsx                   # React.lazy routes, Suspense fallback, and legacy redirects
    ├── components/
    │   ├── layout/               # Header.jsx, Footer.jsx, Layout.jsx
    │   ├── ExerciseCard.jsx      # Memoized card for REST API exercises
    │   ├── ProgramCard.jsx       # Memoized card for Home programs grid
    │   └── Icons.jsx             # Inline SVG icons
    ├── context/
    │   ├── AuthContext.jsx       # Memoized auth state & useCallback actions + storage sync
    │   └── ThemeContext.jsx      # Memoized dark/light theme state + storage sync
    ├── data/
    │   ├── programs.js           # Four fitness programs catalog
    │   └── seed.js               # Default demo user record
    ├── hooks/
    │   ├── useForm.js            # Controlled form state, loading/error handling & useCallback
    │   └── usePageSetup.js       # Document title & hash-scroll management
    ├── pages/                    # Splash, Home, Exercises, ProgramDetail, Contact, Login, Register, Profile, NotFound
    ├── services/
    │   ├── exercisesApi.js       # Wger REST API client (fetch + AbortSignal + normalization)
    │   ├── auth.js               # Web Crypto PBKDF2-HMAC-SHA-256 auth + legacy SHA-256 support
    │   ├── inquiries.js          # Local inquiry validation & persistence
    │   └── storage.js            # Safe localStorage wrappers & schema checks
    ├── styles/
    │   ├── global.css            # Box-sizing reset, header, footer, themes, layout
    │   ├── forms.css             # Shared inputs, submit button, and inline success banner
    │   └── pages/                # home, exercises, program, contact, auth, profile, splash
    └── utils/
        └── validation.js         # Email validation helper
```

---

## React Optimizations & Architecture

- **Code Splitting & Lazy Loading:** All 9 page components are loaded dynamically in `src/App.jsx` via `React.lazy()` and wrapped in `<Suspense>`.
- **Memoization & Stable Callbacks:**
  - `AuthContext.jsx` and `ThemeContext.jsx` memoize action callbacks (`useCallback`) and context values (`useMemo`).
  - `useForm.js`, `Profile.jsx`, and `Exercises.jsx` use `useCallback` and `useMemo` to avoid unnecessary recalculations and re-renders.
  - `ProgramCard.jsx` and `ExerciseCard.jsx` are wrapped in `React.memo`.
- **Mobile-First CSS3:** All stylesheets use `box-sizing: border-box`, Flexbox/Grid, and `min-width` responsive breakpoints.

---

## REST API Integration (`/exercises`)

`src/services/exercisesApi.js` fetches live workout data from:

```text
GET https://wger.de/api/v2/exerciseinfo/?language=2&limit=24
```

`src/pages/Exercises.jsx` handles:
- **Request cancellation:** Uses `AbortController` inside `useEffect` on unmount or retry.
- **Loading state:** Accessible `role="status"` spinner while awaiting response.
- **Success state:** Normalized cards with client-side keyword search and category filtering (`useMemo`).
- **Empty state:** Clear message + **Reset Filters** (or **Refresh**) action.
- **Error state:** Accessible `role="alert"` message + **Retry** button on failed/non-2xx responses.

---

## Accounts, Inspector & Storage

- **Demo credentials:** `athlete@thevybe.com` / `password`
- **Password hashing:** Web Crypto **PBKDF2-HMAC-SHA-256** (210,000 iterations, random 16-byte hex salt, 256-bit key), with compatibility for legacy salted SHA-256 accounts.
- **`localStorage` keys:** `vybe-users`, `vybe-session`, `vybe-theme`, `vybe-inquiries`.
- **Profile Inspector:** Displays, copies, and exports sanitized account JSON (`passwordHash`, `passwordSalt`, and `passwordAlgorithm` omitted).

---

## Deployment

- **Vercel:** Included `vercel.json` rewrites all routes to `/index.html`.
- **Netlify:** Included `public/_redirects` rewrites `/* /index.html 200`.

---

## Verified Test & Build Results

- `npm run test:unit`: **38 / 38** service unit tests passed (`tests/services.test.js`).
- `npm run test:ui`: **6 / 6** Vitest + React Testing Library UI integration tests passed (`tests/ui.test.jsx`).
- `npm run build`: Built code-split production chunks cleanly in `dist/`.
- `npm run test:e2e`: **33 / 33** Playwright browser checks passed across desktop and mobile viewports with zero console/page JS errors.
