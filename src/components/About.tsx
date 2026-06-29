import React from "react";
import { useInView } from "../hooks/useInView";
import styles from "./About.module.css";

interface AboutProps {
  about: string;
  location: string;
  email: string;
}

export const About: React.FC<AboutProps> = ({ about, location, email }) => {
  const { ref: sectionRef, inView } = useInView<HTMLElement>();
  const { ref: headingRef, inView: headingInView } = useInView<HTMLHeadingElement>();

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section"
      aria-label="About me"
    >
      <p className="section-label">01 — About</p>
      <h2
        ref={headingRef}
        className={`section-heading ${headingInView ? "is-visible" : ""}`}
      >
        Who I am
      </h2>

      <div className={styles.grid}>
        {/* Text column */}
        <div
          className={`anim-slide-in ${inView ? "is-visible" : ""}`}
          style={{ "--delay": "100ms" } as React.CSSProperties}
        >
          <p className={styles.bio}>{about}</p>

          <ul className={styles.details} role="list">
            <li>
              <span className={styles.detailLabel}>Location</span>
              <span className={styles.detailValue}>{location}</span>
            </li>
            <li>
              <span className={styles.detailLabel}>Email</span>
              <a href={`mailto:${email}`} className={styles.emailLink}>{email}</a>
            </li>
            <li>
              <span className={styles.detailLabel}>Education</span>
              <span className={styles.detailValue}>MCA · Anna University</span>
            </li>
            <li>
              <span className={styles.detailLabel}>Company</span>
              <span className={styles.detailValue}>Creative Hub Technologies</span>
            </li>
          </ul>

          <a href="/resume.pdf" className={styles.resumeBtn} download>
            {/* ✏️ Replace /resume.pdf with your actual résumé path */}
            Download résumé ↗
          </a>
        </div>

        {/* Stats column */}
        <div
          className={`${styles.statsGrid} anim-fade-up ${inView ? "is-visible" : ""}`}
          style={{ "--delay": "250ms" } as React.CSSProperties}
        >
          {[
            { value: "10+", label: "Clients served" },
            { value: "3+",  label: "Years building" },
            { value: "6",   label: "Products shipped" },
            { value: "∞",   label: "Cups of chai" },
          ].map((stat) => (
            <div key={stat.label} className={styles.statCard}>
              <span className={styles.statValue}>{stat.value}</span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
