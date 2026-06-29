import React, { useState } from "react";
import { useInView } from "../hooks/useInView";
import styles from "./Contact.module.css";

interface ContactProps {
  email: string;
  location: string;
}

type FormState = "idle" | "sending" | "sent" | "error";

export const Contact: React.FC<ContactProps> = ({ email, location }) => {
  const { ref, inView } = useInView<HTMLElement>();
  const { ref: headingRef, inView: headingInView } = useInView<HTMLHeadingElement>();

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<FormState>("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  /**
   * handleSubmit — wires up to your preferred backend.
   *
   * Options:
   *   1. Formspree: replace the fetch URL with your form endpoint
   *   2. EmailJS:   import and call emailjs.sendForm(...)
   *   3. Your own API: call fetch('/api/contact', { method: 'POST', body: JSON.stringify(form) })
   *
   * ✏️ Replace the placeholder fetch below with your real submission logic.
   */
 const handleSubmit = async (
  e: React.MouseEvent<HTMLButtonElement>
) => {
  e.preventDefault();

  if (!form.name || !form.email || !form.message)
    return;

  setStatus("sending");

  try {
    await fetch(
      "https://script.google.com/macros/s/AKfycbyCsOorf3APmCLbJVrWXNNxYWABcUxBOwVomZy_tst0lXZMxpPxImn7XTvG2k2EnseP/exec",
      {
        method: "POST",
         mode: "no-cors",
        body: JSON.stringify(form),
      }
    );

    setStatus("sent");

    setForm({
      name: "",
      email: "",
      message: "",
    });
  } catch {
    setStatus("error");
  }
};

  return (
    <section id="contact" ref={ref} className="section" aria-label="Contact">
      <p className="section-label">06 — Let's talk</p>
      <h2
        ref={headingRef}
        className={`section-heading ${headingInView ? "is-visible" : ""}`}
      >
        Get in touch
      </h2>

      <div className={styles.layout}>
        {/* Left — copy */}
        <div
          className={`anim-slide-in ${inView ? "is-visible" : ""}`}
          style={{ "--delay": "0ms" } as React.CSSProperties}
        >
          <p className={styles.intro}>
            Have a project in mind? I'm open to freelance engagements, consulting, and full-time opportunities. Drop me a message and I'll get back to you within a day.
          </p>

          <ul className={styles.contactDetails} role="list">
            <li>
              <span className={styles.detailIcon} aria-hidden="true">✉</span>
              <a href={`mailto:${email}`} className={styles.contactLink}>{email}</a>
            </li>
            <li>
              <span className={styles.detailIcon} aria-hidden="true">📍</span>
              <span>{location}</span>
            </li>
          </ul>

          <p className={styles.availability}>
            <span className={styles.availDot} aria-hidden="true" />
            Available for new projects
          </p>
        </div>

        {/* Right — form */}
        <div
          className={`${styles.formWrap} anim-fade-up ${inView ? "is-visible" : ""}`}
          style={{ "--delay": "150ms" } as React.CSSProperties}
        >
          <div className={styles.field}>
            <label htmlFor="name" className={styles.label}>Name</label>
            <input
              id="name"
              name="name"
              type="text"
              className={styles.input}
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
              autoComplete="name"
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="email" className={styles.label}>Email</label>
            <input
              id="email"
              name="email"
              type="email"
              className={styles.input}
              placeholder="your@email.com"
              value={form.email}
              onChange={handleChange}
              autoComplete="email"
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="message" className={styles.label}>Message</label>
            <textarea
              id="message"
              name="message"
              className={styles.textarea}
              placeholder="Tell me about your project…"
              rows={5}
              value={form.message}
              onChange={handleChange}
              required
            />
          </div>

          <button
            className={styles.sendBtn}
            onClick={handleSubmit}
            disabled={status === "sending" || status === "sent"}
            aria-live="polite"
          >
            {status === "idle"    && "Send message →"}
            {status === "sending" && "Sending…"}
            {status === "sent"    && "Message sent ✓"}
            {status === "error"   && "Something went wrong — try again"}
          </button>
        </div>
      </div>
    </section>
  );
};
