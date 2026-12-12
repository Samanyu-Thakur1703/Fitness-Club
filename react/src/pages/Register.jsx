import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useForm } from "../hooks/useForm";
import "../styles/forms.css";
import "../styles/pages/auth.css";

const fields = [
  {
    id: "registerName",
    name: "name",
    label: "Full Name",
    type: "text",
    placeholder: "Alex Morgan",
    autoComplete: "name",
  },
  {
    id: "registerEmail",
    name: "email",
    label: "Email Address",
    type: "email",
    placeholder: "you@example.com",
    autoComplete: "email",
  },
  {
    id: "registerPassword",
    name: "password",
    label: "Password",
    type: "password",
    placeholder: "Min 8 characters",
    autoComplete: "new-password",
  },
  {
    id: "registerConfirm",
    name: "confirm",
    label: "Confirm Password",
    type: "password",
    placeholder: "Repeat your password",
    autoComplete: "new-password",
  },
];

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const { values, loading, error, handleChange, handleSubmit } = useForm(
    { name: "", email: "", password: "", confirm: "" },
    async (values) => {
      if (values.password !== values.confirm)
        throw new Error("Passwords do not match.");
      await register(values);
      navigate("/login");
    },
  );

  return (
    <main className="auth-page">
      <section className="auth-hero">
        <div className="auth-hero-inner">
          <span className="auth-badge">JOIN THE VYBE</span>
          <h1>CREATE YOUR ACCOUNT</h1>
          <p>
            One account unlocks every program, coach, and training plan. It
            takes a minute.
          </p>
        </div>
      </section>

      <section className="auth-section">
        <div className="auth-card">
          <form
            id="registerForm"
            className="auth-form"
            noValidate
            onSubmit={handleSubmit}
          >
            {fields.map((field) => (
              <div className="form-group" key={field.id}>
                <label htmlFor={field.id}>{field.label}</label>
                <input
                  id={field.id}
                  name={field.name}
                  type={field.type}
                  className="form-control"
                  placeholder={field.placeholder}
                  autoComplete={field.autoComplete}
                  required
                  value={values[field.name]}
                  onChange={handleChange}
                />
              </div>
            ))}
            <div
              id="registerError"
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
              {loading ? "CREATING…" : "CREATE ACCOUNT"}
            </button>
          </form>

          <p className="auth-switch">
            Already have an account?{" "}
            <Link to="/login" className="auth-link">
              Sign in
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
