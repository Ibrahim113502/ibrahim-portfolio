import React from "react";
import type { SocialLink } from "../types";
import styles from "./Footer.module.css";

interface FooterProps {
  name: string;
  socials: SocialLink[];
}

export const Footer: React.FC<FooterProps> = ({ name, socials }) => (
  <footer className={styles.footer} role="contentinfo">
    <div className={styles.inner}>
      <span className={styles.copy}>
        © {new Date().getFullYear()} {name}. Designed & built with ♥ in Nagercoil.
      </span>

      <nav className={styles.socials} aria-label="Social links">
        {socials.map((s) => (
          <a
            key={s.platform}
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.platform}
            className={styles.socialLink}
          >
            {s.platform}
          </a>
        ))}
      </nav>
    </div>

    <a href="#hero" className={styles.backToTop} aria-label="Back to top">
      ↑ Back to top
    </a>
  </footer>
);
