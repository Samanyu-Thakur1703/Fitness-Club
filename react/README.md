# THE VYBE — React recreation

React + Vite + React Router recreation of the Fitness-Club static site, retaining its content, responsive layout, dark/light themes, original CSS, logo, program pages, and client-side JSON inspector. This is a browser-local educational demo, not a live fitness service.

## Run locally

Use a Vite 7-compatible Node.js version, such as Node 22.12 or newer. From this `react/` folder:

```sh
npm install
npm run dev
```

| Command            | Purpose                                                            |
| ------------------ | ------------------------------------------------------------------ |
| `npm run dev`      | Start the Vite development server.                                 |
| `npm run build`    | Create the production bundle in `dist/`.                           |
| `npm run preview`  | Preview a previously built bundle locally.                         |
| `npm test`         | Run `tests/services.test.js` with the Node test runner.            |
| `npm run test:e2e` | Run browser behavior checks against the built bundle; build first. |

The browser runner starts and stops its own Vite preview server. It selects `CHROME_PATH` when set, otherwise the default `C:/Program Files/Google/Chrome/Application/chrome.exe`; if the selected executable is absent, it uses Playwright bundled Chromium. Set `CHROME_PATH` to a valid Chrome executable or install Chromium with `npx playwright install chromium`.

To include original-site comparisons:

```sh
npm run build
npm run test:e2e -- --compare-original=E:/Projects/FeeProjects/Fitness-Club
```

## Routes

| Route                 | Page                                                                                                                            |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `/`                   | Splash with animated progress bar; redirects to `/home` after five seconds.                                                     |
| `/home`               | Landing page and four data-driven program cards.                                                                                |
| `/programs/:slug`     | Program details (strength-training, cardio-fitness, flexibility-mobility, nutrition-coaching), rendered by `ProgramDetail.jsx`. |
| `/programs`           | Redirect to `/home#programs`.                                                                                                   |
| `/contact`            | Local inquiry form and contact content.                                                                                         |
| `/login`, `/register` | Demo sign-in and registration.                                                                                                  |
| `/profile`            | Signed-in dashboard or guest access message.                                                                                    |

Unknown routes display a not-found page. `src/App.jsx` redirects these legacy URLs while preserving hash fragments:

- `/index.html` → `/`; `/home.html` → `/home`; `/contact.html` → `/contact`.
- `/profile.html` and `/html/profile.html` → `/profile`.
- `/login.html` and `/html/login.html` → `/login`.
- `/register.html` and `/html/register.html` → `/register`.
- Each of the four `/<program-slug>.html` URLs → its `/programs/<program-slug>` route.

**Hosting:** configure an SPA fallback to `index.html` for application routes, including legacy aliases, so direct links and refreshes reach React Router. Serve actual asset files normally. Vite preview is for local validation, not a production hosting service.

## Folder structure

```
react/
├── index.html              Vite entry HTML
├── public/assets/logo.png  Logo (served as /assets/logo.png)
├── docs/                   CONCEPTS_USED.md, IMPLEMENTATION_LOG.md
├── tests/                  services.test.js (unit), e2e.js (browser)
└── src/
    ├── main.jsx            Mounts App inside the router, theme and auth providers
    ├── App.jsx             All routes + redirects for the old .html links
    ├── components/
    │   ├── layout/         Header, Footer, Layout (header + page + footer)
    │   ├── Icons.jsx       Every inline SVG icon
    │   └── ProgramCard.jsx Program card on the Home page
    ├── pages/              One file per page: Splash, Home, Contact, Login,
    │                       Register, Profile, ProgramDetail, NotFound
    ├── context/            AuthContext (logged-in user), ThemeContext (dark/light)
    ├── hooks/              useForm (shared form state), usePageSetup (title + scroll)
    ├── services/           storage.js, auth.js, inquiries.js (localStorage "backend")
    ├── data/               programs.js (all program content), seed.js (demo account)
    ├── utils/              validation.js
    └── styles/
        ├── global.css      Reset, header, footer, shared layout
        ├── forms.css       Inputs and submit button (Login, Register, Contact)
        └── pages/          home, program, contact, auth, profile, splash
```

**Adding a program:** add one object to `src/data/programs.js`. The Home card, the `/programs/<slug>` page, the footer link and the Contact dropdown all come from that array.

**Styles:** each page imports its own CSS file from `src/styles/pages/`, and `main.jsx` imports `global.css` first.

See `docs/CONCEPTS_USED.md` for source-linked examples of all six required concepts.

## Accounts, inspector, and storage

Demo credentials: **athlete@thevybe.com / password**. Registration validates name/email, requires at least eight password characters, and returns to sign-in; it does not automatically log in.

New accounts use Web Crypto **PBKDF2-HMAC-SHA-256**, 210,000 iterations, a random 16-byte salt encoded as hex, and a 256-bit result. Legacy accounts retain support for SHA-256 of `salt + : + password`. Only the known broken shipped demo record is repaired; other accounts and store metadata are preserved. This is compatibility support, not a blanket password migration.

| localStorage key | Contents                                              |
| ---------------- | ----------------------------------------------------- |
| `vybe-users`     | Account store including password derivation metadata. |
| `vybe-session`   | Signed-in account ID.                                 |
| `vybe-theme`     | `dark` or `light` preference.                         |
| `vybe-inquiries` | Array of complete local inquiry records.              |

The profile inspector displays, copies, and downloads a snapshot containing **all local accounts**, not only the signed-in user. It omits `passwordHash`, `passwordSalt`, and `passwordAlgorithm`. Its snapshot is captured when Profile mounts; the sanitized export is not a credential backup. Account identity data is still visible.

The profile disclosure identifies training metrics as sample data: 18 workouts, a six-day streak, 14,200 calories, and 82.5 kg against an 80 kg target. Enrollment/coaching details are illustrative, not live bookings.

**Origins are separate:** old and new sites do not automatically share storage when served from different origins. Matching key names preserve record compatibility, not data transfer. Different hosts, ports, browsers, or profiles may have different records. Malformed existing stores produce errors instead of being silently reset.

## Inquiry and security limits

Contact submission validates and saves name, email, phone, program, message, generated ID, and creation time after a 500 ms demo delay. The confirmation truthfully says the inquiry was saved on this device and was **not sent to the coaching team**. There is no backend, external application API, email delivery, or production authentication.

Do not use real passwords or sensitive data. Users can read/modify browser storage and sessions. PBKDF2 and sanitized UI exports do not secure a client-only authentication system. A production service needs server-side authentication/authorization, secure sessions, storage, and real inquiry delivery.

Original remote image URLs and external links are retained. Tests deterministically block remote HTTPS requests; live external asset availability has not been verified.

## Validation

The main implementation agent independently reported:

- `npm run build` passed.
- `npm test` passed **38/38** tests.
- `node tests/e2e.js --compare-original=E:/Projects/FeeProjects/Fitness-Club` passed **64 checks**: 32 behavior checks and 32 original-site comparisons.

Comparisons cover eight public pages × desktop/mobile × dark/light. They assert exact equality of rounded header/main/h1/footer bounding boxes plus computed text colors and font sizes, **not pixel screenshot equality**. Screenshots are diagnostic artifacts in `test-results/`. See `docs/IMPLEMENTATION_LOG.md` for scope and the theme-transition timing adjustment.
