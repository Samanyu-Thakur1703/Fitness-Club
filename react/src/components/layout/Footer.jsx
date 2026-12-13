import { Link, useLocation } from "react-router-dom";
import { programs } from "../../data/programs";

const socials = [
  { label: "Facebook", text: "f", href: "https://www.facebook.com/" },
  { label: "Instagram", text: "ig", href: "https://www.instagram.com/" },
  { label: "Twitter", text: "x", href: "https://twitter.com/" },
];

export default function Footer() {
  const isProfile = useLocation().pathname === "/profile";
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <Link className="footer-logo" to="/home#hero">
            <img src="/assets/logo.png" alt="The Vybe Fitness Club logo" />
          </Link>
          <span className="footer-name">THE VYBE</span>
          <p className="footer-tagline">More than a gym. It's a lifestyle.</p>
          <div className="footer-socials" aria-label="Social media links">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
              >
                {social.text}
              </a>
            ))}
          </div>
        </div>

        <div className="footer-column">
          <h2>Quick Links</h2>
          <nav className="footer-links" aria-label="Footer navigation">
            <Link to="/home#hero">Home</Link>
            <Link to="/home#programs">Programs</Link>
            <Link to="/exercises">Exercise Library</Link>
            <Link to={isProfile ? "/profile" : "/home#touch"}>
              {isProfile ? "My Profile" : "About Us"}
            </Link>
            <Link to="/contact">Contact Us</Link>
          </nav>
        </div>

        <div className="footer-column">
          <h2>Programs</h2>
          <nav className="footer-links" aria-label="Program navigation">
            {programs.map((program) => (
              <Link key={program.slug} to={"/programs/" + program.slug}>
                {program.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="footer-column">
          <h2>Contact</h2>
          <div className="footer-contact">
            <a href="tel:+911234567890">
              <strong>Phone</strong>
              +91 12345 67890
            </a>
            <a href="mailto:info@thevybefitness.com">
              <strong>Email</strong>
              info@thevybefitness.com
            </a>
            <address>
              <strong>Visit Us</strong>
              123 Fitness Street,
              <br />
              Your City
            </address>
          </div>
        </div>
      </div>
      <span className="footer-accent" aria-hidden="true"></span>
      <p className="copyright">© 2026 THE VYBE. All rights reserved.</p>
    </footer>
  );
}
