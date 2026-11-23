import { Link, useParams } from "react-router-dom";
import { findProgram } from "../data/programs";
import { CheckIcon } from "../components/Icons";
import NotFound from "./NotFound";
import "../styles/pages/program.css";

// One page for all four programs: /programs/:slug
// The content comes from src/data/programs.js.
export default function ProgramDetail() {
  const { slug } = useParams();
  const program = findProgram(slug);
  if (!program) return <NotFound />;

  const { equipment, coach, cta } = program;

  return (
    <main>
      <section className={"program-hero " + program.heroClass}>
        <div className="hero-inner">
          <span className="program-badge">{program.badge}</span>
          <h1>{program.title}</h1>
          <p>{program.tagline}</p>
          <div className="hero-actions">
            <Link to="/contact" className="btn-primary">
              ENROLL IN PROGRAM
            </Link>
            <Link to="/home#programs" className="btn-secondary">
              ALL PROGRAMS
            </Link>
          </div>
        </div>
      </section>

      <section className="stats-bar-section">
        <div className="stats-grid">
          {program.stats.map((stat) => (
            <div className="stat-box" key={stat.label}>
              <span className="stat-label">{stat.label}</span>
              <span className="stat-value">{stat.value}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="program-body-section">
        <section className="overview-grid">
          <div className="overview-text">
            <h2>Program Overview</h2>
            <p>{program.overview}</p>
            <ul className="benefits-list">
              {program.benefits.map((benefit) => (
                <li key={benefit}>
                  <CheckIcon />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="overview-card">
            <h3>{equipment.title}</h3>
            <p>{equipment.text}</p>
            <div className="stat-box" style={{ textAlign: "left", padding: 0 }}>
              <span className="stat-label">{equipment.label}</span>
              <span className="stat-value" style={{ fontSize: "1.1rem" }}>
                {equipment.value}
              </span>
            </div>
          </div>
        </section>

        <section className="curriculum-section">
          <h2>{program.scheduleTitle}</h2>
          <div className="schedule-cards-grid">
            {program.schedule.map((item) => (
              <article className="schedule-card" key={item.day}>
                <span className="day-tag">{item.day}</span>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="coach-card">
          <img src={coach.photo} alt={coach.name} className="coach-avatar" />
          <div className="coach-info">
            <h3>{coach.name}</h3>
            <div className="coach-title">{coach.title}</div>
            <p>{coach.bio}</p>
          </div>
        </section>

        <section className="pricing-section">
          <h2>Choose Your Plan</h2>
          <div className="pricing-grid">
            {program.plans.map((plan) => (
              <div
                key={plan.name}
                className={"pricing-card" + (plan.featured ? " featured" : "")}
              >
                <div className="tier-name">{plan.name}</div>
                <div className="tier-price">
                  {plan.price + " "}
                  <span>{plan.period}</span>
                </div>
                <ul className="tier-features">
                  {plan.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={plan.featured ? "btn-primary" : "btn-secondary"}
                >
                  {plan.featured ? "BEST VALUE" : "SELECT"}
                </Link>
              </div>
            ))}
          </div>
        </section>

        <div className="program-cta-banner">
          <h2>{cta.title}</h2>
          <p>{cta.text}</p>
          <Link to="/contact" className="btn-primary">
            {cta.button}
          </Link>
        </div>
      </div>
    </main>
  );
}
