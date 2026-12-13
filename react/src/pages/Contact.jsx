import { useState } from "react";
import { ClockIcon, MapPinIcon } from "../components/Icons";
import { programOptions } from "../data/programs";
import { useForm } from "../hooks/useForm";
import { saveInquiry } from "../services/inquiries";
import "../styles/forms.css";
import "../styles/pages/contact.css";

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  program: "strength",
  message: "",
};

const openingHours = [
  { day: "Monday - Friday", time: "05:00 AM - 11:00 PM" },
  { day: "Saturday", time: "06:00 AM - 10:00 PM" },
  { day: "Sunday & Holidays", time: "07:00 AM - 08:00 PM" },
];

const faqs = [
  {
    question: "Can I try a free day pass?",
    answer:
      "Yes! First-time visitors receive a complimentary 1-day pass to explore all gym equipment, studio classes, and facilities.",
  },
  {
    question: "Are locker rooms and showers available?",
    answer:
      "Yes, our facility includes executive locker rooms, rainfall showers, steam saunas, and complimentary towel service.",
  },
  {
    question: "Can I freeze or cancel my membership?",
    answer:
      "You can freeze your membership anytime for up to 60 days per year with zero administrative fees.",
  },
  {
    question: "Do you offer customized personal training?",
    answer:
      "All members receive a complimentary initial physical assessment and can book 1-on-1 private sessions with certified master coaches.",
  },
];

export default function Contact() {
  const [successMessage, setSuccessMessage] = useState("");
  const { values, loading, error, handleChange, handleSubmit, reset } = useForm(
    emptyForm,
    async (values) => {
      setSuccessMessage("");
      await saveInquiry(values);
      setSuccessMessage(
        "Thank you, " +
          values.name.trim() +
          "! Your inquiry has been saved on this device. This demo does not send messages to the coaching team.",
      );
      reset();
    },
  );

  return (
    <>
      <main>
        <section className="contact-hero-banner">
          <div className="contact-hero-inner">
            <span className="contact-badge">GET IN TOUCH</span>
            <h1>CONTACT US</h1>
            <p>
              Have questions about our programs, memberships, or personal
              training? Reach out to our team or visit our flagship club today.
            </p>
          </div>
        </section>

        <div className="contact-main-wrapper">
          <div className="contact-layout-grid">
            <div className="form-container">
              <h2>Send Us A Message</h2>
              <form
                id="contactForm"
                className="contact-form"
                onSubmit={handleSubmit}
              >
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="fullName">Full Name</label>
                    <input
                      type="text"
                      id="fullName"
                      name="name"
                      className="form-control"
                      placeholder="e.g. Alex Morgan"
                      required
                      value={values.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="emailAddr">Email Address</label>
                    <input
                      type="email"
                      id="emailAddr"
                      name="email"
                      className="form-control"
                      placeholder="e.g. alex@example.com"
                      required
                      value={values.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phoneNum">Phone Number</label>
                    <input
                      type="tel"
                      id="phoneNum"
                      name="phone"
                      className="form-control"
                      placeholder="+91 98765 43210"
                      required
                      value={values.phone}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="programInterest">Interested Program</label>
                    <select
                      id="programInterest"
                      name="program"
                      className="form-control"
                      value={values.program}
                      onChange={handleChange}
                    >
                      {programOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="messageBox">
                    Your Message / Fitness Goals
                  </label>
                  <textarea
                    id="messageBox"
                    name="message"
                    className="form-control"
                    placeholder="Tell us about your fitness background and goals..."
                    required
                    value={values.message}
                    onChange={handleChange}
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="form-submit-btn"
                  disabled={loading}
                >
                  {loading ? "SENDING MESSAGE…" : "SEND MESSAGE"}
                </button>
                {successMessage && (
                  <div
                    id="contactSuccess"
                    className="form-success"
                    role="status"
                    aria-live="polite"
                  >
                    {successMessage}
                  </div>
                )}
              </form>
            </div>

            <div className="info-cards-stack">
              <div className="info-card">
                <h3>
                  <ClockIcon />
                  <span>Operating Hours</span>
                </h3>
                <div className="hours-table">
                  {openingHours.map((row) => (
                    <div className="hours-row" key={row.day}>
                      <span className="hours-day">{row.day}</span>
                      <span className="hours-time">{row.time}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="info-card">
                <h3>
                  <MapPinIcon />
                  <span>Club Location & Contact</span>
                </h3>
                <ul className="contact-details-list">
                  <li>
                    <strong>Address:</strong> 104 Luxury Athletic Boulevard,
                    Cyber City
                  </li>
                  <li>
                    <strong>Email:</strong>
                    <a href="mailto:support@fitnessclub.com">
                      support@fitnessclub.com
                    </a>
                  </li>
                  <li>
                    <strong>Phone:</strong>
                    <a href="tel:+911234567890">+91 12345 67890</a>
                  </li>
                  <li>
                    <strong>Instagram:</strong>
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      @thevybeclub
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <section className="faq-section">
            <div className="faq-heading">
              <h2>Frequently Asked Questions</h2>
            </div>
            <div className="faq-grid">
              {faqs.map((faq) => (
                <div className="faq-card" key={faq.question}>
                  <h4>{faq.question}</h4>
                  <p>{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <p className="service-error" role="alert" hidden={!error}>
        {error}
      </p>
    </>
  );
}
