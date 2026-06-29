import React, { useState } from "react";
import type { Skill } from "../types";
import { useInView } from "../hooks/useInView";
import styles from "./Skills.module.css";

interface SkillsProps {
  skills: Skill[];
}

const CATEGORY_LABELS: Record<Skill["category"], string> = {
  frontend: "Frontend",
  backend:  "Backend",
  mobile:   "Mobile",
  tools:    "Tools",
  design:   "Design",
};

export const Skills: React.FC<SkillsProps> = ({ skills }) => {
  const { ref: sectionRef, inView } = useInView<HTMLElement>();
  const { ref: headingRef, inView: headingInView } = useInView<HTMLHeadingElement>();
  const [activeCategory, setActiveCategory] = useState<Skill["category"] | "all">("all");

  const categories = Array.from(new Set(skills.map((s) => s.category)));
  const filtered = activeCategory === "all"
    ? skills
    : skills.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" ref={sectionRef} className="section" aria-label="Skills">
      <p className="section-label">03 — Toolbox</p>
      <h2
        ref={headingRef}
        className={`section-heading ${headingInView ? "is-visible" : ""}`}
      >
        What I work with
      </h2>

      {/* Category tabs */}
      <div className={styles.tabs} role="tablist" aria-label="Skill categories">
        <button
          role="tab"
          aria-selected={activeCategory === "all"}
          className={`${styles.tab} ${activeCategory === "all" ? styles.activeTab : ""}`}
          onClick={() => setActiveCategory("all")}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            role="tab"
            aria-selected={activeCategory === cat}
            className={`${styles.tab} ${activeCategory === cat ? styles.activeTab : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {CATEGORY_LABELS[cat]}
          </button>
        ))}
      </div>

      {/* Skill grid — bar style */}
      <div className={styles.grid}>
        {filtered.map((skill, i) => (
          <div
            key={skill.name}
            className={`${styles.skillRow} anim-fade-up ${inView ? "is-visible" : ""}`}
            style={{ "--delay": `${i * 60}ms` } as React.CSSProperties}
          >
            <div className={styles.skillMeta}>
              <span className={styles.skillName}>{skill.name}</span>
              <span className={styles.skillLevel} aria-label={`Level ${skill.level} of 5`}>
                {"●".repeat(skill.level)}{"○".repeat(5 - skill.level)}
              </span>
            </div>
            {/* Progress bar — animates width when inView */}
            <div className={styles.barTrack} role="progressbar" aria-valuenow={skill.level * 20} aria-valuemin={0} aria-valuemax={100}>
              <div
                className={styles.barFill}
                style={{
                  width: inView ? `${skill.level * 20}%` : "0%",
                  transitionDelay: `${i * 60}ms`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
