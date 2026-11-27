import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useForm } from "../hooks/useForm";
import "../styles/forms.css";
import "../styles/pages/auth.css";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { values, loading, error, handleChange, handleSubmit } = useForm(
    { email: "", password: "" },
    async (values) => {
      await login(values);
      navigate("/profile");
    },
  );

  return (
    <main className="auth-page">
      <section className="auth-hero">
        <div className="auth-hero-inner">
          <span className="auth-badge">WELCOME BACK</span>
          <h1>SIGN IN TO THE VYBE</h1>
          <p>
            Access your training plans, track progress, and book sessions with
            your coaches.
          </p>
        </div>
      </section>

      <section className="auth-section">
        <div className="auth-card">
          <form
            id="loginForm"
            className="auth-form"
            noValidate
            onSubmit={handleSubmit}
          >
            <div className="form-group">
              <label htmlFor="loginEmail">Email Address</label>
              <input
                type="email"
                id="loginEmail"
                name="email"
                className="form-control"
                placeholder="you@example.com"
                autoComplete="email"
                required
                value={values.email}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="loginPassword">Password</label>
              <input
                type="password"
                id="loginPassword"
                name="password"
                className="form-control"
                placeholder="Your password"
                autoComplete="current-password"
                required
                value={values.password}
                onChange={handleChange}
              />
            </div>
            <div
              id="loginError"
              className="auth-error"
              role="alert"
              aria-live="polite"
              hidden={!error}
            >
              {error}
            </div>
            <button
              type="submit"
              className="form-submit-btn"
              disabled={loading}
            >
              {loading ? "SIGNING IN…" : "SIGN IN"}
            </button>
          </form>

          <p className="auth-switch">
            Don't have an account?{" "}
            <Link to="/register" className="auth-link">
              Create one
            </Link>
          </p>
          <p className="auth-demo">
            Demo account: <strong>athlete@thevybe.com</strong> /{" "}
            <strong>password</strong>
          </p>
        </div>
      </section>
    </main>
  );
}
