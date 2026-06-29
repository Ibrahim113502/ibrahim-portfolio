import React, { useState } from "react";
import type { Project } from "../types";
import { useInView } from "../hooks/useInView";
import styles from "./Projects.module.css";

/* ── ProjectCard ──────────────────────────────────────────────────────── */
interface ProjectCardProps {
  project: Project;
  index: number;
  inView: boolean;
}

const CATEGORY_COLORS: Record<Project["category"], string> = {
  web:    "#5C6BFF",
  mobile: "#F5A623",
  iot:    "#2ECDA7",
  design: "#FF6B9D",
};

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, inView }) => {
  return (
    <article
      className={`${styles.card} anim-scale-in ${inView ? "is-visible" : ""}`}
      style={{ "--delay": `${index * 100}ms` } as React.CSSProperties}
      aria-label={`Project: ${project.title}`}
    >
      {/* Top bar — category colour accent */}
      <div
        className={styles.cardAccent}
        style={{ background: CATEGORY_COLORS[project.category] }}
        aria-hidden="true"
      />

      <div className={styles.cardBody}>
        <div className={styles.cardHeader}>
          <span
            className={styles.category}
            style={{ color: CATEGORY_COLORS[project.category] }}
          >
            {project.category.toUpperCase()}
          </span>
          <div className={styles.links}>
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} repository`}
                className={styles.iconLink}
              >
                {/* GitHub icon */}
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.39.6.11.82-.26.82-.57v-2c-3.34.73-4.04-1.61-4.04-1.61-.54-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02.005 2.04.14 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.63-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.21.69.82.57C20.56 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
                </svg>
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo`}
                className={styles.iconLink}
              >
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                  <polyline points="15 3 21 3 21 9"/>
                  <line x1="10" y1="14" x2="21" y2="3"/>
                </svg>
              </a>
            )}
          </div>
        </div>

        <h3 className={styles.cardTitle}>{project.title}</h3>
        <p className={styles.cardDesc}>{project.description}</p>

        <ul className={styles.techStack} role="list">
          {project.techStack.map((tech) => (
            <li key={tech} className={styles.techPill}>{tech}</li>
          ))}
        </ul>
      </div>
    </article>
  );
};

/* ── FeaturedProject (case-study layout) ─────────────────────────────── */
interface FeaturedProjectProps {
  project: Project;
  inView: boolean;
}

export const FeaturedProject: React.FC<FeaturedProjectProps> = ({ project, inView }) => (
  <div
    className={`${styles.featured} anim-fade-up ${inView ? "is-visible" : ""}`}
    style={{ "--delay": "0ms" } as React.CSSProperties}
  >
    <div className={styles.featuredMeta}>
      <span className={styles.featuredLabel}>Featured project</span>
      <h3 className={styles.featuredTitle}>{project.title}</h3>
      <div className={styles.featuredCard}>
        <p className={styles.featuredDesc}>{project.longDescription || project.description}</p>
      </div>
      <ul className={styles.techStack} role="list">
        {project.techStack.map((t) => (
          <li key={t} className={styles.techPill}>{t}</li>
        ))}
      </ul>
      <div className={styles.links} style={{ marginTop: "1.5rem" }}>
        {project.repoUrl && (
          <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className={styles.featuredLink}>
            GitHub ↗
          </a>
        )}
        {project.demoUrl && (
          <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className={styles.featuredLinkPrimary}>
            Live demo ↗
          </a>
        )}
      </div>
    </div>
    {/* ✏️ Add a project screenshot here */}
    <div className={styles.featuredImg} aria-hidden="true">
      {project.imageUrl
        ? <img src={project.imageUrl} alt={`${project.title} screenshot`} />
        : <div className={styles.imgPlaceholder}><span>Screenshot coming soon</span></div>
      }
    </div>
  </div>
);

/* ── Projects Section ─────────────────────────────────────────────────── */
interface ProjectsProps {
  projects: Project[];
}

type Filter = "all" | Project["category"];
const FILTERS: { label: string; value: Filter }[] = [
  { label: "All",    value: "all" },
  { label: "Web",    value: "web" },
  { label: "Mobile", value: "mobile" },
  { label: "IoT",    value: "iot" },
  { label: "Design", value: "design" },
];

export const Projects: React.FC<ProjectsProps> = ({ projects }) => {
  const { ref: sectionRef, inView } = useInView<HTMLElement>();
  const { ref: headingRef, inView: headingInView } = useInView<HTMLHeadingElement>();
  const [filter, setFilter] = useState<Filter>("all");

  const featured = projects.find((p) => p.featured);
  const grid = projects.filter(
    (p) => !p.featured && (filter === "all" || p.category === filter)
  );

  return (
    <section id="projects" ref={sectionRef} className="section" aria-label="Projects">
      <p className="section-label">02 — Work</p>
      <h2
        ref={headingRef}
        className={`section-heading ${headingInView ? "is-visible" : ""}`}
      >
        Things I've built
      </h2>

      {/* Featured case study */}
      {featured && <FeaturedProject project={featured} inView={inView} />}

      {/* Filter pills */}
      <div className={styles.filters} role="group" aria-label="Filter projects by category">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            className={`${styles.filterBtn} ${filter === f.value ? styles.active : ""}`}
            onClick={() => setFilter(f.value)}
            aria-pressed={filter === f.value}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Project grid */}
      <div className={styles.grid} role="list">
        {grid.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} inView={inView} />
        ))}
      </div>
    </section>
  );
};
