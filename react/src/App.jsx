import { Suspense, lazy } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Layout from "./components/layout/Layout";
import { useAuth } from "./context/AuthContext";
import { usePageSetup } from "./hooks/usePageSetup";

const Splash = lazy(() => import("./pages/Splash"));
const Home = lazy(() => import("./pages/Home"));
const Contact = lazy(() => import("./pages/Contact"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const Profile = lazy(() => import("./pages/Profile"));
const ProgramDetail = lazy(() => import("./pages/ProgramDetail"));
const Exercises = lazy(() => import("./pages/Exercises"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Old .html links from the HTML/CSS/JS version still work:
// they redirect to the matching React route.
const oldHtmlLinks = {
  "/index.html": "/",
  "/home.html": "/home",
  "/contact.html": "/contact",
  "/profile.html": "/profile",
  "/html/profile.html": "/profile",
  "/login.html": "/login",
  "/html/login.html": "/login",
  "/register.html": "/register",
  "/html/register.html": "/register",
  "/strength-training.html": "/programs/strength-training",
  "/cardio-fitness.html": "/programs/cardio-fitness",
  "/flexibility-mobility.html": "/programs/flexibility-mobility",
  "/nutrition-coaching.html": "/programs/nutrition-coaching",
};

export default function App() {
  const { hash } = useLocation();
  const { isInitializing, error } = useAuth();
  usePageSetup();

  return (
    <>
      {error && (
        <div role="alert" className="storage-error">
          {error}
        </div>
      )}

      <Suspense
        fallback={
          <div className="route-loading" role="status">
            LOADING PAGE…
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<Splash />} />

          {/* Every page below gets the header and footer */}
          <Route element={<Layout />}>
            <Route path="/home" element={<Home />} />
            <Route path="/exercises" element={<Exercises />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/programs/:slug" element={<ProgramDetail />} />
            <Route path="*" element={<NotFound />} />
          </Route>

          {/* Profile waits until the saved login has been restored */}
          <Route
            path="/profile"
            element={
              isInitializing ? (
                <div className="route-loading" role="status">
                  LOADING ATHLETE PROFILE…
                </div>
              ) : (
                <Layout />
              )
            }
          >
            <Route index element={<Profile />} />
          </Route>

          <Route
            path="/programs"
            element={<Navigate to="/home#programs" replace />}
          />
          {Object.entries(oldHtmlLinks).map(([from, to]) => (
            <Route
              key={from}
              path={from}
              element={<Navigate to={to + hash} replace />}
            />
          ))}
        </Routes>
      </Suspense>
    </>
  );
}
