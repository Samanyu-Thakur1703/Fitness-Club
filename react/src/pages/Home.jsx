import ProgramCard from "../components/ProgramCard";
import { InstagramIcon, MailIcon, PhoneIcon } from "../components/Icons";
import { programs } from "../data/programs";
import "../styles/pages/home.css";

const contactLinks = [
  {
    href: "mailto:support@fitnessclub.com",
    icon: <MailIcon />,
    text: "support@fitnessclub.com",
  },
  { href: "tel:+911234567890", icon: <PhoneIcon />, text: "+91 12345 67890" },
  {
    href: "https://www.instagram.com/",
    icon: <InstagramIcon />,
    text: "@fitnessclub",
    external: true,
  },
];

export default function Home() {
  return (
    <>
      <main>
        <section id="hero" className="hero-section">
          <div className="hero-copy">
            <p className="hero-tagline">STRONGER EVERY DAY.</p>
            <h1>FITNESS CLUB FOR EVERY GOAL</h1>
            <p className="hero-description">
              Train smart, stay consistent, and transform your routine with
              expert guidance.
            </p>
            <a className="hero-cta" href="#programs">
              EXPLORE PROGRAMS
            </a>
          </div>
        </section>

        <section id="programs" className="programs-section">
          <div className="section-heading">
            <h2>OUR PROGRAMS</h2>
            <p>
              Choose a program designed to help you reach your fitness goals.
            </p>
          </div>
          <div className="programs-grid">
            {programs.map((program) => (
              <ProgramCard key={program.slug} program={program} />
            ))}
          </div>
        </section>
      </main>

      <div id="contact-section">
        <section id="touch" className="contact-section">
          <div className="contact-content">
            <h2>GET IN TOUCH</h2>
            <p>
              Have questions or need help? We're here to assist you.
              <br />
              Reach out to us anytime!
            </p>
            <ul className="contact-links">
              {contactLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    {...(link.external && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                  >
                    {link.icon}
                    <span>{link.text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </>
  );
}
