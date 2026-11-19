import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/pages/splash.css";

// Loading screen at "/" that sends the visitor to /home after 5 seconds.
export default function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => navigate("/home", { replace: true }), 5000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="splash-page">
      <div className="loading-card">
        <img src="/assets/logo.png" alt="logo" height="100px" />
        <h1>VYBE</h1>
        <h4>BUILD DIFFERENT</h4>
        <p>Loading u to GREATNESS</p>
        <div className="progress-bar">
          <div className="progress-fill"></div>
        </div>
        <div className="loading-footer">
          You will be redirected automatically.
        </div>
      </div>
    </div>
  );
}
