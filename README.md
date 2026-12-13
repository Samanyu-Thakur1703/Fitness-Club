# THE VYBE — Fitness Club Web Application

**Brief:** **THE VYBE** is a responsive, multi-page fitness club web application (featuring a React 19 + Vite 7 + React Router 7 SPA alongside the original vanilla HTML5/CSS3/ES6+ implementation) with training programs, dark/light themes, a live REST API Exercise Library, local PBKDF2 account authentication, and an athlete dashboard with a client-side JSON inspector.  
**Objective:** To design and implement a modular, accessible, and mobile-first frontend architecture demonstrating modern React state management, dynamic & nested routing, controlled form validation, REST API workflows, production code splitting, and automated unit, UI, and E2E testing.

---

## Table of Contents

1. [Project Architecture (Dual Versions)](#project-architecture-dual-versions)
2. [Key Features](#key-features)
3. [Application Routes](#application-routes)
4. [Evaluation Rubric Concept Map](#evaluation-rubric-concept-map)
5. [REST API Integration (Wger Exercise Database)](#rest-api-integration-wger-exercise-database)
6. [Directory Structure](#directory-structure)
7. [Getting Started & Scripts](#getting-started--scripts)
8. [Testing & Verification](#testing--verification)
9. [Deployment Guide (Vercel & Netlify)](#deployment-guide-vercel--netlify)
10. [Demo Credentials & Storage Notes](#demo-credentials--storage-notes)
11. [Challenges Faced & Future Scope](#challenges-faced--future-scope)
12. [Team Contributions](#team-contributions)

---

## Project Architecture (Dual Versions)

This repository preserves the evolution of the project across two complete implementations:

| Version | Location | Tech Stack | Purpose |
| --- | --- | --- | --- |
| **React SPA (Primary)** | [`react/`](react/) | React 19, Vite 7, React Router 7, Vitest, React Testing Library, Playwright | Component-based SPA with lazy-loaded routes, Context API, Wger REST API integration, unit + UI + E2E tests, and production build/deployment configs. |
| **Vanilla Web App (Baseline)** | Repository root (`*.html`, `css/`, `js/`) | Semantic HTML5, CSS3, ES6+ JavaScript, `localStorage`, Playwright | Original static multi-page site retained as the layout/visual parity baseline. |

---

## Key Features

- **5-Second Branded Splash Screen (`/`)**: Animated loading card and progress bar that automatically redirects to `/home`.
- **Responsive Multi-Program Showcase (`/home` & `/programs/:slug`)**: Four data-driven fitness programs (`strength-training`, `cardio-fitness`, `flexibility-mobility`, `nutrition-coaching`) rendered dynamically from `react/src/data/programs.js`.
- **Live Exercise Library (`/exercises`)**: Integrates the public **Wger REST API** via `fetch()` with `AbortController`, real-time keyword search, category filter chips, and dedicated Loading, Success, Empty, and Error + Retry UI states.
- **Dark & Light Theme Persistence**: Instant theme switching (`data-theme="light"`) persisted in `localStorage` (`vybe-theme`) and synchronized across open browser tabs via the `storage` event.
- **Demo Authentication & Athlete Profile (`/login`, `/register`, `/profile`)**:
  - Controlled inputs with client-side validation (`isValidEmail`, password length >= 8, password confirmation match).
  - Web Crypto **PBKDF2-HMAC-SHA-256** (210,000 iterations, random 16-byte salt) hashing for new accounts plus legacy SHA-256 compatibility.
  - Sanitized **Client-Side JSON Database Inspector** on `/profile` supporting live JSON preview, clipboard copy, and `users.json` download (redacting password hashes and salts).
- **Contact & Inquiry Form (`/contact`)**: Controlled form validation, simulated async submission delay, `localStorage` persistence (`vybe-inquiries`), and an accessible inline confirmation banner (`role="status"`).
- **Legacy `.html` Route Compatibility**: Old links such as `/home.html`, `/html/login.html`, and `/strength-training.html` automatically redirect to their React Router equivalents while preserving hash fragments.

---

## Application Routes

| Route | Component | Description |
| --- | --- | --- |
| `/` | `Splash` | Branded loading screen redirecting to `/home` after 5 seconds. |
| `/home` | `Home` | Hero section, 4 program cards (`ProgramCard`), and contact highlights. |
| `/programs/:slug` | `ProgramDetail` | Dynamic route displaying curriculum, coach bio, stats, and pricing tiers (`NotFound` on invalid slug). |
| `/programs` | `Navigate` | Redirects to `/home#programs`. |
| `/exercises` | `Exercises` | Live Wger REST API explorer with search, muscle-group category chips, and async states. |
| `/contact` | `Contact` | Controlled inquiry form with validation, inline status banner, operating hours, and FAQs. |
| `/login` | `Login` | Controlled sign-in form with inline `role="alert"` validation errors. |
| `/register` | `Register` | Controlled sign-up form with password confirmation and PBKDF2 account creation. |
| `/profile` | `Profile` | Nested route protected by `AuthContext` initialization check; shows athlete dashboard or guest access prompt. |
| `*` | `NotFound` | Fallback 404 page with navigation back to `/home`. |

---

## Evaluation Rubric Concept Map

| Rubric Criterion | Implemented Concepts | Key Files |
| --- | --- | --- |
| **1. UI Design, Responsive Styling & Core JS** | Semantic HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<details>`), `box-sizing: border-box`, Flexbox & CSS Grid, mobile-first `min-width` media queries, ES modules, destructuring/rest/spread, Promises, `async`/`await`, event cleanup | `react/src/styles/global.css`, `react/src/styles/forms.css`, `react/src/styles/pages/*.css`, `react/src/components/layout/Header.jsx`, `react/src/services/auth.js` |
| **2. React Architecture, Components, Routing & State** | Functional components, props & composition (`Layout` + `<Outlet />`), `useState`, `useEffect`, `useRef`, `useMemo`, `useCallback`, custom hooks (`useForm`, `usePageSetup`), Context API (`AuthContext`, `ThemeContext`), nested & dynamic routes, controlled forms with validation | `react/src/App.jsx`, `react/src/context/AuthContext.jsx`, `react/src/context/ThemeContext.jsx`, `react/src/hooks/useForm.js`, `react/src/pages/*.jsx` |
| **3. REST API Integration & Async Workflows** | `fetch()` against `https://wger.de/api/v2/exerciseinfo/`, `AbortController` cleanup, HTTP status error handling, normalized JSON rendering, Loading (`role="status"`), Success, Empty + Reset Filters, and Error (`role="alert"`) + Retry states | `react/src/services/exercisesApi.js`, `react/src/pages/Exercises.jsx`, `react/src/components/ExerciseCard.jsx` |
| **4. Testing, Code Quality, GitHub & Deployment** | `React.lazy` + `Suspense` route code splitting, `React.memo`, 38 service unit tests (`node --test`), Vitest + React Testing Library UI integration tests, Playwright E2E tests, Vite production build, Vercel & Netlify SPA rewrite configs | `react/src/App.jsx`, `react/tests/services.test.js`, `react/tests/ui.test.jsx`, `react/tests/e2e.js`, `react/vercel.json`, `react/public/_redirects` |

---

## REST API Integration (Wger Exercise Database)

- **Endpoint:** `GET https://wger.de/api/v2/exerciseinfo/?language=2&limit=24`
- **Service Layer:** [`react/src/services/exercisesApi.js`](react/src/services/exercisesApi.js) sends a `fetch()` request with an `AbortSignal`, verifies `response.ok`, extracts English translations (`language === 2`), strips HTML tags from descriptions, and normalizes `{ id, name, category, description, muscles, equipment }`.
- **UI State Handling ([`Exercises.jsx`](react/src/pages/Exercises.jsx)):**
  - **Loading:** Displays a spinner and accessible `role="status"` loading indicator while fetching.
  - **Success:** Renders filtered results via memoized `<ExerciseCard />` components (`useMemo` filters by keyword and category chip).
  - **Empty:** Shows an empty-state card with a **Reset Filters** (or **Refresh**) button when zero items match.
  - **Error:** Displays an accessible `role="alert"` error message and a **Retry** button that triggers a fresh request.

---

## Directory Structure

```text
Fitness-Club/
├── README.md                      # Root project documentation
├── package.json                   # Root Playwright test runner for static baseline
├── test-e2e.js                    # E2E tests for vanilla HTML/CSS/JS version
├── index.html, home.html, ...     # Vanilla HTML5 baseline pages
├── css/, js/, data/, assets/      # Vanilla stylesheets, scripts, seed JSON, logo
└── react/                         # Primary React + Vite application
    ├── index.html                 # Vite entry HTML
    ├── package.json               # React scripts & dependencies
    ├── vite.config.js             # Vite + Vitest (jsdom) configuration
    ├── vercel.json                # Vercel SPA rewrite to /index.html
    ├── README.md                  # React-specific documentation
    ├── public/
    │   ├── _redirects             # Netlify SPA rewrite to /index.html
    │   └── assets/logo.png        # App logo
    ├── tests/
    │   ├── setup.js               # Testing Library & jsdom setup
    │   ├── services.test.js       # 38 unit tests for auth, storage & inquiries
    │   ├── ui.test.jsx            # Vitest + React Testing Library UI integration tests
    │   └── e2e.js                 # Playwright browser E2E & layout parity suite
    └── src/
        ├── main.jsx               # Mounts App with BrowserRouter, ThemeProvider & AuthProvider
        ├── App.jsx                # Lazy-loaded routes, Suspense fallback & legacy .html redirects
        ├── components/
        │   ├── layout/            # Header.jsx, Footer.jsx, Layout.jsx
        │   ├── ExerciseCard.jsx   # Memoized REST API exercise card
        │   ├── ProgramCard.jsx    # Memoized program card
        │   └── Icons.jsx          # Inline SVG icons
        ├── context/               # AuthContext.jsx, ThemeContext.jsx
        ├── data/                  # programs.js, seed.js
        ├── hooks/                 # useForm.js, usePageSetup.js
        ├── pages/                 # Splash, Home, Exercises, ProgramDetail, Contact, Login, Register, Profile, NotFound
        ├── services/              # auth.js, inquiries.js, storage.js, exercisesApi.js
        ├── styles/                # global.css, forms.css, pages/*.css
        └── utils/                 # validation.js
```

---

## Getting Started & Scripts

### Prerequisites
- **Node.js 22.12+** (compatible with Vite 7 and `node --test`) and **npm**.

### Local Development
From the `react/` directory:

```sh
cd react
npm install
npm run dev
```

*(Note: On Windows PowerShell where script execution policies restrict `npm.ps1`, use `npm.cmd` instead of `npm`.)*

### Available Scripts (inside `react/`)

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite development server with HMR. |
| `npm run build` | Generate code-split production bundle in `react/dist/`. |
| `npm run preview` | Preview the production `dist/` bundle locally. |
| `npm run test:unit` | Run 38 unit tests in `tests/services.test.js` (`node --test`). |
| `npm run test:ui` | Run React Testing Library UI integration tests (`vitest run`). |
| `npm test` | Run both `test:unit` and `test:ui`. |
| `npm run test:e2e` | Run Playwright browser E2E checks against `vite preview` (build first). |
| `npm run format` | Format source and test files with Prettier. |

---

## Testing & Verification

1. **Service Unit Tests (`npm run test:unit`)**: **38 / 38 tests** covering PBKDF2 & legacy SHA-256 auth, email/password validation, malformed JSON protection, denied `localStorage` error handling, and inquiry persistence.
2. **React Testing Library UI Tests (`npm run test:ui`)**: **6 test suites** covering routing (`/home`, `/programs/:slug`, `/profile`, `*`), theme toggling, controlled `Register`/`Login`/`Contact` validation & inline confirmation, and mocked `fetch()` states (`loading`, `success`, `empty`, `error` + `Retry`) on `/exercises`.
3. **Playwright E2E (`npm run test:e2e`)**: **33 browser checks** across desktop (`1280×800`) and mobile (`390×844`) viewports with zero browser JavaScript errors.
4. **Production Build (`npm run build`)**: Generates separate lazy-loaded JS & CSS chunks per page under `react/dist/assets/`.

---

## Deployment Guide (Vercel & Netlify)

Because this is a Single-Page Application using `BrowserRouter`, direct visits or refreshes on nested/dynamic paths (such as `/exercises` or `/programs/strength-training`) must rewrite to `/index.html`:

- **Vercel:** Set the **Root Directory** to `react`, **Build Command** to `npm run build`, and **Output Directory** to `dist`. [`react/vercel.json`](react/vercel.json) handles SPA rewrites automatically.
- **Netlify:** Set **Base directory** to `react`, **Build command** to `npm run build`, and **Publish directory** to `react/dist`. [`react/public/_redirects`](react/public/_redirects) handles SPA rewrites automatically.

---

## Demo Credentials & Storage Notes

- **Demo Account:** `athlete@thevybe.com` / `password`
- **Local Persistence Keys:** `vybe-users`, `vybe-session`, `vybe-theme`, `vybe-inquiries`
- **Educational Scope:** Auth, profile metrics, and contact inquiry storage run client-side in `localStorage` (no private backend database or email server). Do not store real passwords or sensitive personal information.

---

## Challenges Faced & Future Scope

- **Challenges Faced:** Migrating the multi-page vanilla HTML/CSS/JS site into a code-split React SPA with backward-compatible `.html` redirects, implementing safe `localStorage` error handling with Web Crypto PBKDF2 authentication, and maintaining consistent dark/light responsive layouts across viewports.
- **Future Scope:** Connect a dedicated backend REST API (Node.js/Express + MongoDB/PostgreSQL) for persistent multi-device accounts, real workout logging, coach booking calendars, and email notifications.

---

## Team Contributions

- **Samanyu Thakur** — React router & lazy-loaded SPA architecture, Splash & Home pages, Auth/Inquiries/Storage services, athlete profile baseline, and documentation.
- **Kaushal Jindal** — Vite initialization, Auth & Theme contexts, custom `useForm`/`usePageSetup` hooks, Login & Register pages, and persistent navbar/inspector features.
- **Aditya Bhardwaj (`AdiB0-0`)** — Global & form styling, SVG icon set & `ProgramCard`, Program Detail & Profile pages, Playwright E2E suite, and README updates.
- **Harshdeep Singh** — Layout components (`Header`, `Footer`, `Layout`), Contact page, programs catalog & seed data, service unit tests, and auth helper scripts.
