import { useEffect } from "react";
import Appearance from "../components/Appearance";
import { Skyline, ProjectDrawing } from "../components/Drawings";
import { projects } from "../projects";
import "./condensed.css";

function Arrow() {
  return (
    <svg className="arrow" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3.5 12.5 12.5 3.5M4 3.5h8.5V12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Masthead() {
  return (
    <header id="top">
      <div className="location"><Skyline />New York, NY</div>
      <nav className="sections" aria-label="Sections">
        <a href="#projects">Projects</a>
        <a href="#experience">Experience</a>
        <a href="#education">Education</a>
      </nav>
      <Appearance />
    </header>
  );
}

function Introduction() {
  return (
    <div className="intro" id="about">
      <h1>Jackson Maroon</h1>
      <img className="portrait" src="/portrait-headshot-768.webp" srcSet="/portrait-headshot-384.webp 384w, /portrait-headshot-768.webp 768w" sizes="(max-width: 41rem) 22vw, 200px" width="768" height="768" alt="Jackson Maroon" />
      <p>I work on AI deployment at <strong>Kearney</strong>. Outside work, I build with frontier models and study how they behave.</p>
      <nav className="contact" aria-label="Contact">
        <a href="mailto:hi@jacksonmaroon.com">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="2" y="4.5" width="20" height="15" rx="2.2" />
            <path d="m3 6 9 7 9-7" />
          </svg>
          hi@jacksonmaroon.com
        </a>
        <a href="https://www.linkedin.com/in/jacksonmaroon">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M3 1h18c1 0 2 1 2 2v18c0 1-1 2-2 2H3c-1 0-2-1-2-2V3c0-1 1-2 2-2Zm1.5 8.2V20H8V9.2ZM6.2 4a2 2 0 1 0 .01 4A2 2 0 0 0 6.2 4Zm4 5.2V20h3.4v-5.6c0-1.6.8-2.4 1.95-2.4s1.75.8 1.75 2.4V20h3.4v-6.3c0-3.2-1.5-4.7-4-4.7-1.7 0-2.7.9-3.15 1.75V9.2Z" />
          </svg>
          LinkedIn
        </a>
        <a href="https://github.com/JacksonMaroon">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 .7a11.6 11.6 0 0 0-3.67 22.6c.58.1.8-.25.8-.56v-2.16c-3.25.7-3.94-1.38-3.94-1.38-.52-1.34-1.3-1.7-1.3-1.7-1.05-.72.08-.71.08-.71 1.18.09 1.8 1.21 1.8 1.21 1.05 1.79 2.74 1.28 3.4.98.1-.75.41-1.28.75-1.57-2.59-.3-5.31-1.29-5.31-5.73 0-1.28.45-2.32 1.19-3.14-.1-.3-.51-1.49.11-3.09 0 0 .97-.3 3.19 1.2a11 11 0 0 1 5.8 0c2.22-1.5 3.2-1.2 3.2-1.2.62 1.6.21 2.79.1 3.09.74.82 1.2 1.86 1.2 3.14 0 4.45-2.73 5.43-5.33 5.72.42.36.8 1.07.8 2.17v3.17c0 .32.21.67.8.56A11.6 11.6 0 0 0 12 .7Z" />
          </svg>
          GitHub
        </a>
      </nav>
    </div>
  );
}

function Projects() {
  useEffect(() => {
    function openLinkedProject() {
      const target = document.getElementById(location.hash.slice(1));
      if (target instanceof HTMLDetailsElement) target.open = true;
    }
    openLinkedProject();
    window.addEventListener("hashchange", openLinkedProject);
    return () => window.removeEventListener("hashchange", openLinkedProject);
  }, []);

  return (
    <section id="projects" aria-labelledby="projects-title">
      <h2 id="projects-title">Selected projects</h2>
      <div className="projects">
        {projects.map((project) => {
          const hasDetails = project.notes.length > 0 || "source" in project;
          if (!hasDetails) {
            return (
              <div className="project-static" id={project.id} key={project.id}>
                <ProjectDrawing name={project.id} />
                <h3>{project.title}</h3>
                <span className="summary">{project.summary}</span>
              </div>
            );
          }
          return (
            <details id={project.id} key={project.id}>
              <summary>
                <ProjectDrawing name={project.id} />
                <h3>{project.title}</h3>
                <span className="summary">{project.summary}</span>
                <span className="plus" aria-hidden="true" />
              </summary>
              <div className="notes">
                {project.notes.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {"source" in project && (
                  <a href={project.source} aria-label={"View on GitHub, " + project.title}>
                    View on GitHub <Arrow />
                  </a>
                )}
              </div>
            </details>
          );
        })}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title">
      <h2 id="experience-title">Experience</h2>
      <article>
        <div className="row">
          <h3>Kearney</h3>
          <span className="date"><time dateTime="2026-07">Jul 2026</time> to present</span>
        </div>
        <p className="role">Business Analyst</p>
        <p className="previous">Summer Business Analyst · Jun to Aug 2025</p>
      </article>
      <article>
        <div className="row">
          <h3>University of Pennsylvania</h3>
          <span className="date">May to Jul 2024</span>
        </div>
        <p className="role">NIH Summer Intern</p>
      </article>
    </section>
  );
}

function Education() {
  return (
    <section id="education" aria-labelledby="education-title">
      <h2 id="education-title">Education</h2>
      <article>
        <div className="row">
          <h3>Washington and Lee University</h3>
          <time className="date" dateTime="2026-05">May 2026</time>
        </div>
        <p className="role">B.S. in Business Administration, minor in Data Science</p>
        <p>Head AI Fellow at the W&amp;L AI Lab and Student Consulting Team Lead.</p>
      </article>
      <div className="credentials">
        <h3>Certifications</h3>
        <p><a href="https://www.credly.com/badges/d34bae5a-f575-4db4-bb23-399ccc15be5c/public_url">Claude Certified Architect (Foundations) <Arrow /></a> <span>Anthropic · 2026</span></p>
        <p><a href="https://bluedot.org/certification?id=reci5N4KkVwv937S4">AGI Strategy <Arrow /></a> <span>BlueDot Impact · 2026</span></p>
      </div>
    </section>
  );
}

export default function Index() {
  return (
    <div className="page">
      <a href="#content" className="skip">Skip to content</a>
      <Masthead />
      <main id="content" tabIndex={-1}>
        <Introduction />
        <Projects />
        <Experience />
        <Education />
      </main>
      <footer>
        <span>© 2026 Jackson Maroon</span>
        <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
      </footer>
    </div>
  );
}
