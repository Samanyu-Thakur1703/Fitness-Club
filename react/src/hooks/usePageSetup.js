import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const titles = {
  "/": "Fitness Club Loading",
  "/home": "THE VYBE - Fitness Club",
  "/exercises": "Exercise Library - THE VYBE",
  "/contact": "Contact Us - THE VYBE",
  "/login": "Sign In - THE VYBE",
  "/register": "Sign Up - THE VYBE",
  "/profile": "Athlete Profile - THE VYBE",
};

// On every navigation: set the tab title, then scroll to the
// #section in the URL (e.g. /home#programs) or back to the top.
export function usePageSetup() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = titles[pathname] || "Programs - THE VYBE";
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    const frame = requestAnimationFrame(() =>
      document
        .getElementById(decodeURIComponent(hash.slice(1)))
        ?.scrollIntoView(),
    );
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);
}
