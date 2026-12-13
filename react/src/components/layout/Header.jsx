import { useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import { MoonIcon, SunIcon } from "../Icons";

const logoutButtonStyle = {
  background: "#e04f4f",
  boxShadow: "0 0 20px rgba(224, 79, 79, 0.4)",
};

// The same links are shown in the desktop bar and in the mobile dropdown.
function NavLinks({ user, onAuthClick, buttonId }) {
  const firstName = (user?.name || "Athlete")
    .trim()
    .split(/\s+/)[0]
    .toUpperCase();
  return (
    <>
      <Link to="/home#hero">HOME</Link>
      <Link to="/home#programs">PROGRAMS</Link>
      <Link to="/exercises">EXERCISES</Link>
      <Link to="/contact">CONTACT US</Link>
      <Link to={user ? "/profile" : "/login"} className="signin">
        {user ? "👤 " + firstName : "SIGN IN"}
      </Link>
      <button
        id={buttonId}
        type="button"
        onClick={onAuthClick}
        style={user ? logoutButtonStyle : undefined}
      >
        {user ? "LOGOUT" : "SIGN UP"}
      </button>
    </>
  );
}

export default function Header() {
  const { user, logout } = useAuth();
  const { toggleTheme } = useTheme();
  const navigate = useNavigate();
  const menuRef = useRef(null);

  // Close the mobile menu when clicking outside it or pressing Escape.
  useEffect(() => {
    const closeMenu = () => {
      if (menuRef.current) menuRef.current.open = false;
    };
    const onClick = (e) => {
      if (!menuRef.current?.contains(e.target)) closeMenu();
    };
    const onKey = (e) => {
      if (e.key === "Escape") closeMenu();
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  // Close the mobile menu after a link or button inside it is used.
  const closeMenuOnNavigation = (e) => {
    if (e.target.closest("a,button")) menuRef.current.open = false;
  };

  async function handleAuthClick() {
    if (!user) {
      navigate("/register");
      return;
    }
    if (!window.confirm("Are you sure you want to log out?")) return;
    try {
      await logout();
      window.alert("You have been logged out.");
      navigate("/home");
    } catch (error) {
      window.alert(error.message);
    }
  }

  return (
    <header className="site-header">
      <nav className="navbar">
        <Link to="/home#hero" className="logo">
          <img src="/assets/logo.png" alt="logo" height="80px" />
          <span>VYBE</span>
        </Link>

        <div className="desktop-nav">
          <NavLinks
            user={user}
            onAuthClick={handleAuthClick}
            buttonId="signupBtn"
          />
        </div>

        <details
          className="mobile-menu"
          ref={menuRef}
          onClick={closeMenuOnNavigation}
        >
          <summary className="menu-button" aria-label="Open navigation menu">
            <span></span>
            <span></span>
            <span></span>
          </summary>
          <div className="mobile-menu-content">
            <NavLinks
              user={user}
              onAuthClick={handleAuthClick}
              buttonId="mobileSignupBtn"
            />
          </div>
        </details>

        <button
          id="themeToggle"
          className="theme-toggle"
          type="button"
          aria-label="Toggle dark and light mode"
          title="Toggle dark/light theme"
          onClick={toggleTheme}
        >
          <SunIcon />
          <MoonIcon />
        </button>
      </nav>
    </header>
  );
}
