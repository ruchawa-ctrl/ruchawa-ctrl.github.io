import { useEffect, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  Code2,
  Download,
  ExternalLink,
  Github,
  Heart,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { portfolioContent } from "./data/content";

const THEME_KEY = "rucha-portfolio-theme";

function loadThemePreference(): boolean {
  try {
    return localStorage.getItem(THEME_KEY) !== "light";
  } catch (error) {
    console.error("Could not load the selected theme.", error);
    return true;
  }
}

function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduceMotion ? 0 : 0.55, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

export default function PortfolioPage() {
  const content = portfolioContent;
  const [isDark, setIsDark] = useState(loadThemePreference);
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
    } catch (error) {
      console.error("Could not save the selected theme.", error);
    }
  }, [isDark]);

  const style = {
    "--accent": content.theme.accent,
    "--accent-soft": content.theme.accentSoft,
    "--font-display": content.theme.displayFont,
    "--font-body": content.theme.bodyFont,
  } as CSSProperties;

  const onContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!content.social.email) return;
    const formData = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio hello from ${formData.get("name")}`);
    const body = encodeURIComponent(
      `${formData.get("message")}\n\nReply to: ${formData.get("replyEmail")}`,
    );
    window.location.href = `mailto:${content.social.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const navItems: Array<[string, string]> = [
    ["About", "#about"],
    ["Experience", "#experience"],
    ["Projects", "#projects"],
    ["Skills", "#skills"],
    ["Contact", "#contact"],
  ];

  return (
    <div className={`site-shell ${isDark ? "theme-dark" : "theme-light"}`} style={style}>
      <a className="skip-link" href="#main">Skip to content</a>
      <nav className="navbar" aria-label="Main navigation">
        <div className="nav-inner">
          <a className="brand-mark" href="#home" aria-label={`${content.profile.shortName}, home`}>
            <span className="brand-dot">r</span>
            <span>{content.profile.shortName}<i>.</i></span>
          </a>
          <div className={`nav-links ${menuOpen ? "nav-links-open" : ""}`}>
            {navItems.map(([label, href]) => (
              <a href={href} key={href} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
          </div>
          <div className="nav-actions">
            <button
              className="icon-button theme-toggle"
              onClick={() => setIsDark((value) => !value)}
              aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
              title={`Switch to ${isDark ? "light" : "dark"} theme`}
            >
              {isDark ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <button
              className="icon-button menu-toggle"
              onClick={() => setMenuOpen((value) => !value)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            >
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </nav>

      <main id="main">
        <header className="hero-section" id="home">
          <div className="hero-grid-pattern" aria-hidden="true" />
          <div className="container hero-content">
            <Reveal>
              <div className="hero-copy">
                <div className="availability">
                  <span className="availability-dot" />
                  <span>
                    {content.profile.name} · {content.profile.age} · {content.profile.location}
                  </span>
                </div>
                <h1>
                  Hey, I’m <span className="text-accent">{content.profile.shortName}.</span>
                  <br />
                  <span className="hero-heading-muted">I build with</span> intention.
                </h1>
                <p className="hero-tagline">{content.profile.tagline}</p>
                <p className="hero-intro">{content.profile.intro}</p>
                <div className="hero-actions">
                  <a className="button button-primary" href="#projects">
                    View projects <ArrowDownRight size={17} />
                  </a>
                  {content.social.resumeUrl ? (
                    <a className="button button-secondary" href={content.social.resumeUrl} download>
                      Download resume <Download size={16} />
                    </a>
                  ) : (
                    <button className="button button-secondary" type="button" disabled>
                      Resume coming soon <Download size={16} />
                    </button>
                  )}
                  <a className="button button-quiet" href="#contact">
                    Contact <ArrowRight size={16} />
                  </a>
                </div>
                <div className="hero-socials" aria-label="Social links">
                  <a href={content.social.github} target="_blank" rel="noreferrer">
                    <Github size={16} /> GitHub <ArrowUpRight size={13} />
                  </a>
                  <a href={content.social.linkedin} target="_blank" rel="noreferrer">
                    <Linkedin size={15} /> LinkedIn <ArrowUpRight size={13} />
                  </a>
                  {content.social.email && (
                    <a href={`mailto:${content.social.email}`}>
                      <Mail size={15} /> Email
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
            <Reveal className="hero-aside">
              <div className="hero-art" aria-label="Decorative abstract code illustration">
                <div className="art-orbit orbit-one" />
                <div className="art-orbit orbit-two" />
                <div className="art-core"><Code2 size={54} strokeWidth={1.3} /></div>
                <span className="art-star star-one">✳</span>
                <span className="art-star star-two">✦</span>
                <span className="art-label label-one">curious by default</span>
                <span className="art-label label-two">building in progress</span>
              </div>
            </Reveal>
            <div className="hero-bottom">
              <span>Scroll to explore</span>
              <a href="#about" aria-label="Scroll to about section"><ArrowDown size={16} /></a>
              <span className="hero-location">
                {content.profile.location} · {content.profile.age} years curious
              </span>
            </div>
          </div>
        </header>

        <section className="section section-about" id="about">
          <div className="container about-layout">
            <Reveal>
              <SectionHeading eyebrow="A little about me" title="Curiosity, with a plan." />
            </Reveal>
            <Reveal className="about-copy">
              <p>{content.profile.about}</p>
              <div className="about-stat-grid">
                <div className="stat-card">
                  <span className="stat-number">01</span>
                  <span>build thoughtful things</span>
                </div>
                <div className="stat-card">
                  <span className="stat-number">∞</span>
                  <span>ideas still in progress</span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section section-muted" id="experience">
          <div className="container">
            <Reveal>
              <SectionHeading
                eyebrow="Showing up & contributing"
                title="Roles that keep me curious."
                description="I like being part of communities where people learn, build, and share together."
              />
            </Reveal>
            <div className="timeline">
              {content.roles.map((role, index) => (
                <Reveal key={role.id} className="timeline-item">
                  <span className="timeline-index">0{index + 1}</span>
                  <div className="timeline-card">
                    <div className="timeline-topline">
                      <span>{role.organization}</span>
                      <span>{role.period}</span>
                    </div>
                    <h3>{role.title}</h3>
                    <p>{role.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="projects">
          <div className="container">
            <Reveal>
              <SectionHeading
                eyebrow="Selected work"
                title="A few things I’ve been building."
                description="Small experiments and bigger ideas, gathered in one place."
              />
            </Reveal>
            <div className="projects-grid">
              {content.projects.map((project, index) => (
                <Reveal className="project-card-wrap" key={project.id}>
                  <article className="project-card">
                    <div className="project-card-top">
                      <span className="project-number">0{index + 1}</span>
                      <span className="project-icon"><Code2 size={17} /></span>
                    </div>
                    <h3>{project.title}</h3>
                    <div className="project-description">
                      {project.description.map((line, lineIndex) => (
                        <p key={`${project.id}-line-${lineIndex}`}>{line}</p>
                      ))}
                    </div>
                    <ul className="tag-list" aria-label="Technologies">
                      {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                    </ul>
                    <div className="project-links">
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noreferrer">
                          <Github size={15} /> Source <ArrowUpRight size={13} />
                        </a>
                      )}
                      {project.live && (
                        <a href={project.live} target="_blank" rel="noreferrer">
                          <ExternalLink size={15} /> Live demo <ArrowUpRight size={13} />
                        </a>
                      )}
                      {!project.github && !project.live && (
                        <span className="link-placeholder">Links coming soon</span>
                      )}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-muted" id="skills">
          <div className="container">
            <Reveal>
              <SectionHeading
                eyebrow="Things I work with"
                title="Tools for making ideas real."
                description="A flexible toolkit that keeps growing with every project."
              />
            </Reveal>
            <div className="skills-grid">
              {content.skills.map((group, index) => (
                <Reveal key={group.id} className="skill-card">
                  <span className="skill-index">0{index + 1}</span>
                  <h3>{group.category}</h3>
                  <ul>
                    {group.items.map((skill) => <li key={skill}>{skill}</li>)}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-education" id="education">
          <div className="container education-layout">
            <Reveal>
              <SectionHeading eyebrow="Currently learning" title="The foundations." />
              <p className="education-note">
                Learning is a long game. This is the chapter I’m in right now.
              </p>
            </Reveal>
            <Reveal>
              <article className="education-card">
                <span className="education-mark">CCE<span>W</span></span>
                <div>
                  <span className="education-kicker">{content.education.location}</span>
                  <h3>{content.education.institution}</h3>
                  <p>{content.education.degree}</p>
                  <div className="education-details">
                    <span>Expected {content.education.graduation}</span>
                    <span>CGPA {content.education.cgpa}</span>
                  </div>
                </div>
                <span className="education-arrow"><ArrowUpRight size={20} /></span>
              </article>
            </Reveal>
          </div>
        </section>

        <section className="section section-brand" id="content">
          <div className="container">
            <Reveal className="brand-card">
              <div className="brand-visual" aria-hidden="true">
                <div className="brand-sun" />
                <div className="brand-horizon" />
                <span className="brand-spark spark-a">✳</span>
                <span className="brand-spark spark-b">✦</span>
                <span className="brand-spark spark-c">·</span>
                <span className="brand-visual-note">make space to grow</span>
              </div>
              <div className="brand-copy">
                <span className="eyebrow">My little side project</span>
                <h2>{content.brand.name}<span className="text-accent">.</span></h2>
                <p className="brand-tagline">{content.brand.tagline}</p>
                <p>{content.brand.description}</p>
                <div className="brand-topics">
                  {content.brand.topics.map((topic) => <span key={topic}>{topic}</span>)}
                </div>
                <span className="brand-follow">
                  <Heart size={15} /> Made with care, one post at a time
                </span>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section section-contact" id="contact">
          <div className="container contact-layout">
            <Reveal>
              <SectionHeading
                eyebrow="Say hello"
                title="Have a good idea?"
                description="A project, a collaboration, or just a nice note—my inbox is open."
              />
              <div className="contact-socials">
                {content.social.email && (
                  <a href={`mailto:${content.social.email}`}>
                    <Mail size={17} /> {content.social.email} <ArrowUpRight size={14} />
                  </a>
                )}
                <a href={content.social.github} target="_blank" rel="noreferrer">
                  <Github size={17} /> GitHub <ArrowUpRight size={14} />
                </a>
                <a href={content.social.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin size={17} /> LinkedIn <ArrowUpRight size={14} />
                </a>
              </div>
            </Reveal>
            <Reveal>
              <form className="contact-form" onSubmit={onContactSubmit}>
                <label>
                  Your name
                  <input name="name" autoComplete="name" required placeholder="Ada Lovelace" />
                </label>
                <label>
                  Your email
                  <input
                    name="replyEmail"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="you@example.com"
                  />
                </label>
                <label>
                  What’s on your mind?
                  <textarea name="message" rows={4} required placeholder="Write a little note..." />
                </label>
                <button
                  className="button button-primary form-submit"
                  type="submit"
                  disabled={!content.social.email}
                >
                  {sent ? "Email draft opened" : content.social.email ? "Send a note" : "Email not set up yet"}
                  {sent ? <Check size={16} /> : <ArrowUpRight size={16} />}
                </button>
                <p className="form-note">
                  {content.social.email
                    ? "This opens your email app—nothing is sent to a server."
                    : "Add your email address to src/data/content.ts to enable the mailto form."}
                </p>
              </form>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <a className="brand-mark" href="#home">
            <span className="brand-dot">r</span>
            <span>{content.profile.shortName}<i>.</i></span>
          </a>
          <p>Made with curiosity <span aria-hidden="true">✳</span> {new Date().getFullYear()}</p>
          <a className="back-top" href="#home">Back to top <ArrowUp size={14} /></a>
        </div>
      </footer>
    </div>
  );
}
