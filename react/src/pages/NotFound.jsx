import { Link } from "react-router-dom";
import "../styles/pages/auth.css";

export default function NotFound() {
  return (
    <main className="auth-page not-found">
      <h1>PAGE NOT FOUND</h1>
      <p>That page does not exist.</p>
      <Link to="/home">BACK TO HOME</Link>
    </main>
  );
}
