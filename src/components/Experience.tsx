import React from "react";
import type { Experience as ExperienceType, Testimonial } from "../types";
import { useInView } from "../hooks/useInView";
import styles from "./Experience.module.css";

/* ── Experience ──────────────────────────────────────────────────────── */
interface ExperienceProps {
  experience: ExperienceType[];
}

export const Experience: React.FC<ExperienceProps> = ({ experience }) => {
  const { ref, inView } = useInView<HTMLElement>();
  const { ref: headingRef, inView: headingInView } = useInView<HTMLHeadingElement>();

  return (
    <section id="experience" ref={ref} className="section" aria-label="Experience">
      <p className="section-label">04 — Journey</p>
      <h2
        ref={headingRef}
        className={`section-heading ${headingInView ? "is-visible" : ""}`}
      >
        Where I've been
      </h2>

      <ol className={styles.timeline} role="list">
        {experience.map((exp, i) => (
          <li
            key={exp.company}
            className={`${styles.timelineItem} anim-slide-in ${inView ? "is-visible" : ""}`}
            style={{ "--delay": `${i * 120}ms` } as React.CSSProperties}
          >
            <div className={styles.dot} aria-hidden="true" />
            <div className={styles.content}>
              <div className={styles.header}>
                <div>
                  <h3 className={styles.role}>{exp.role}</h3>
                  <span className={styles.company}>{exp.company}</span>
                </div>
                <span className={styles.duration}>{exp.duration}</span>
              </div>
              <ul className={styles.bullets} role="list">
                {exp.description.map((line, j) => (
                  <li key={j} className={styles.bullet}>
                    <span className={styles.bulletAccent} aria-hidden="true">▸</span>
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};

/* ── Testimonials ────────────────────────────────────────────────────── */
interface TestimonialsProps {
  testimonials: Testimonial[];
}

export const Testimonials: React.FC<TestimonialsProps> = ({ testimonials }) => {
  const { ref, inView } = useInView<HTMLElement>();
  const { ref: headingRef, inView: headingInView } = useInView<HTMLHeadingElement>();

  if (!testimonials.length) return null;

  return (
    <section id="testimonials" ref={ref} className="section" aria-label="Testimonials">
      <p className="section-label">05 — Kind words</p>
      <h2
        ref={headingRef}
        className={`section-heading ${headingInView ? "is-visible" : ""}`}
      >
        What clients say
      </h2>

      <div className={styles.testGrid}>
        {testimonials.map((t, i) => (
          <figure
            key={t.name}
            className={`${styles.testCard} anim-scale-in ${inView ? "is-visible" : ""}`}
            style={{ "--delay": `${i * 120}ms` } as React.CSSProperties}
          >
            <blockquote className={styles.quote}>
              <span className={styles.openQuote} aria-hidden="true">"</span>
              {t.quote}
            </blockquote>
            <figcaption className={styles.author}>
              {t.avatar && (
                <img src={t.avatar} alt="" className={styles.avatar} aria-hidden="true" />
              )}
              <div>
                <strong className={styles.authorName}>{t.name}</strong>
                <span className={styles.authorRole}>{t.role}</span>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};
