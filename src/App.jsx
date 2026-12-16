import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import NetworkBackground from './components/NetworkBackground.jsx';
import { portfolio } from './data/portfolio.js';

const isFilled = (value) => typeof value === 'string' && value.trim().length > 0;
const isWebUrl = (value) => isFilled(value) && /^https?:\/\//i.test(value);

function usePointerTilt(maxTilt = 14) {
  const reduceMotion = useReducedMotion();

  function onPointerMove(event) {
    if (reduceMotion || event.pointerType === 'touch') return;

    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

    card.style.setProperty('--tilt-x', `${x * maxTilt}deg`);
    card.style.setProperty('--tilt-y', `${-y * maxTilt}deg`);
    card.style.setProperty('--shine-x', `${50 + x * 30}%`);
    card.style.setProperty('--shine-y', `${50 + y * 30}%`);
  }

  function onPointerLeave(event) {
    ['--tilt-x', '--tilt-y', '--shine-x', '--shine-y'].forEach((property) =>
      event.currentTarget.style.removeProperty(property),
    );
  }

  return { onPointerMove, onPointerLeave };
}

function Reveal({ children, className = '', delay = 0 }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: reduceMotion ? 0 : delay }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ label, title, description }) {
  return (
    <div className="section-heading">
      <span className="section-rule" />
      <p className="eyebrow">{label}</p>
      <h2>{title}</h2>
      {isFilled(description) && <p className="section-description">{description}</p>}
    </div>
  );
}

function TiltCard({ children, className = '' }) {
  const tilt = usePointerTilt(14);
  return <article className={`tilt-card ${className}`} {...tilt}>{children}</article>;
}

function ProjectCard({ project, index }) {
  // Project cards use a restrained tilt so the content stays comfortable to read.
  const tilt = usePointerTilt(3.5);

  return (
    <motion.article className={`project-card tilt-card ${index === 0 ? 'featured-project' : ''}`} {...tilt}>
      <div className={`project-art project-art-${index % 3}`}>
        {project.image ? (
          <img src={project.image} alt="" onError={(event) => { event.currentTarget.style.display = 'none'; }} />
        ) : (
          <div className="art-window" aria-hidden="true">
            <div className="art-window-bar"><i /><i /><i /><span>PROJECT PREVIEW</span></div>
            <div className="art-window-body">
              <span className="art-kicker">IDEA → INTERFACE</span>
              <strong className="art-heading">{project.title}</strong>
              <div className="art-line" />
              <div className="art-line short" />
            </div>
          </div>
        )}
      </div>

      <div className="project-card-top">
        <span>PROJECT / {String(index + 1).padStart(2, '0')}</span>
        {isFilled(project.period) ? <span>{project.period}</span> : <span>{project.category}</span>}
      </div>

      <h3>{project.title}</h3>
      {isFilled(project.description) && <p>{project.description}</p>}
      {isFilled(project.role) && (
        <p className="project-role"><strong>Contribution</strong> {project.role}</p>
      )}

      <ul className="chips">
        {(project.technologies || []).map((technology) => <li key={technology}>{technology}</li>)}
      </ul>

      {(isWebUrl(project.githubUrl) || isWebUrl(project.liveDemoUrl)) && (
        <div className="project-links">
          {isWebUrl(project.githubUrl) && (
            <a href={project.githubUrl} target="_blank" rel="noreferrer">GitHub ↗</a>
          )}
          {isWebUrl(project.liveDemoUrl) && (
            <a href={project.liveDemoUrl} target="_blank" rel="noreferrer">Live demo ↗</a>
          )}
        </div>
      )}
    </motion.article>
  );
}

function CodingDashboard({ data }) {
  const tilt = usePointerTilt(5);
  const radius = 78;
  const circumference = 2 * Math.PI * radius;
  const entries = data.difficulty || [];
  const solvedTotal = entries.reduce((sum, item) => sum + (Number.isFinite(item.solved) ? item.solved : 0), 0);
  let ringOffset = 0;

  return (
    <article className="coding-dashboard tilt-card" {...tilt}>
      <div className="coding-ring-wrap">
        <svg className="coding-ring" viewBox="0 0 200 200" role="img" aria-label={solvedTotal ? `${solvedTotal} problems solved` : 'LeetCode solved count not added yet'}>
          <circle className="coding-ring-track" cx="100" cy="100" r={radius} />
          <g transform="rotate(-90 100 100)">
            {entries.map((item, index) => {
              if (!Number.isFinite(item.solved) || solvedTotal === 0) return null;
              // Keep three balanced visual arcs like the reference dashboard.
              const arcSize = [0.33, 0.38, 0.20][index] ?? 0.33;
              const segment = circumference * arcSize;
              const currentOffset = ringOffset;
              ringOffset += segment + circumference * 0.03;
              return (
                <circle
                  key={item.label}
                  className="coding-ring-segment"
                  cx="100"
                  cy="100"
                  r={radius}
                  stroke={item.color}
                  strokeDasharray={`${segment} ${circumference - segment}`}
                  strokeDashoffset={-currentOffset}
                />
              );
            })}
          </g>
        </svg>
        <div className="coding-ring-label">
          <strong>{solvedTotal || '—'}</strong>
          <span>SOLVED</span>
        </div>
      </div>

      <div className="coding-breakdown">
        <div className="coding-heading-row">
          <div>
            <p className="eyebrow">{data.platform}</p>
            <h3>Difficulty breakdown</h3>
          </div>
          {isWebUrl(data.url) && (
            <a className="primary-button coding-profile-link" href={data.url} target="_blank" rel="noreferrer">
              View profile <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
        <div className="difficulty-grid">
          {entries.map((item) => {
            const hasSolved = Number.isFinite(item.solved);
            const hasTotal = Number.isFinite(item.total) && item.total > 0;
            const progress = hasSolved && hasTotal ? Math.min(100, (item.solved / item.total) * 100) : 0;
            return (
              <div className="difficulty-card" key={item.label} style={{ '--difficulty-color': item.color }}>
                <p className="difficulty-label"><i />{item.label}</p>
                <strong className="difficulty-value">{hasSolved ? item.solved : '—'}</strong>
                <p className="difficulty-total">of {hasTotal ? item.total.toLocaleString() : '—'} problems</p>
                <div className="difficulty-track" aria-label={`${item.label} progress`}>
                  <span style={{ width: `${progress}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </article>
  );
}

// Education and credentials are read from src/data/portfolio.js.
function EducationSections({ education, certifications }) {
  const mainEducation = education.find((item) => item.featured) || education[0];
  const otherEducation = education.filter((item) => item !== mainEducation);
  const previewCards = [...otherEducation, ...certifications.slice(0, 1)];

  return (
    <>
      {mainEducation && (
        <section className="content-section" id="education">
          <SectionHeading
            label="EDUCATION"
            title="Education"
            description="Formal training in computer science, backed by completed certifications."
          />
          <article className="education-feature-card">
            <div className="education-feature-copy">
              <div className="education-feature-meta">
                <span className="section-rule" />
                {isFilled(mainEducation.period) && <span className="education-batch">{mainEducation.period}</span>}
              </div>
              {isFilled(mainEducation.level) && <p className="education-level">{mainEducation.level}</p>}
              <h3>{mainEducation.title}</h3>
              <p className="education-institution">{mainEducation.institution}</p>
              {isFilled(mainEducation.location) && <p className="education-location">{mainEducation.location}</p>}
            </div>
            {isFilled(mainEducation.metric) && (
              <div className="education-feature-metric">
                <span>{mainEducation.metricLabel || 'Current score'}</span>
                <strong>{mainEducation.metric}</strong>
              </div>
            )}
          </article>

          {previewCards.length > 0 && (
            <div className="education-mini-grid">
              {previewCards.map((item) => (
                <article className="education-mini-card" key={item.title}>
                  <span className="section-rule" />
                  {isFilled(item.period) && <small>{item.period}</small>}
                  <p className="education-level">{item.level || 'CERTIFICATION'}</p>
                  <h3>{item.title}</h3>
                  {isFilled(item.institution) && <p className="education-institution">{item.institution}</p>}
                  {isFilled(item.metric) && <strong className="education-mini-metric">{item.metric}</strong>}
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {certifications.length > 0 && (
        <section className="content-section" id="learning">
          <SectionHeading
            label="LEARNING"
            title="Learning and certifications"
            description="Computer science studies and certifications listed in my résumé."
          />
          <div className="learning-list">
            {mainEducation && (
              <article className="learning-item">
                <div>
                  <small>{mainEducation.period}</small>
                  {isFilled(mainEducation.metric) && <p className="learning-period">{mainEducation.metricLabel || 'CGPA'}: {mainEducation.metric}</p>}
                </div>
                <div>
                  <h3>{mainEducation.title}</h3>
                  <p>{mainEducation.institution}</p>
                </div>
              </article>
            )}
            {certifications.map((item) => (
              <article className="learning-item" key={item.title}>
                <div>
                  <small>CERTIFICATION</small>
                  <p className="learning-period">{item.institution}</p>
                </div>
                <div><h3>{item.title}</h3></div>
              </article>
            ))}
          </div>
        </section>
      )}
    </>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hireOpen, setHireOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedHeadline, setTypedHeadline] = useState('');
  const [photoFailed, setPhotoFailed] = useState(false);
  const reduceMotion = useReducedMotion();
  const hireButtonRef = useRef(null);
  const hireModalRef = useRef(null);
  const closeHireRef = useRef(null);

  useEffect(() => {
    document.title = `${portfolio.name} | Portfolio`;
    const description = document.querySelector('meta[name="description"]');
    description?.setAttribute('content', portfolio.introduction);
  }, []);

  // Keep keyboard focus inside the contact dialog and restore it to its trigger.
  useEffect(() => {
    if (!hireOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeHireRef.current?.focus();

    function handleDialogKeys(event) {
      if (event.key === 'Escape') {
        setHireOpen(false);
        return;
      }

      if (event.key !== 'Tab') return;
      const focusable = hireModalRef.current?.querySelectorAll('a[href], button:not([disabled])');
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    window.addEventListener('keydown', handleDialogKeys);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleDialogKeys);
      hireButtonRef.current?.focus();
    };
  }, [hireOpen]);

  // Type the hero headline when the page first opens.
  useEffect(() => {
    if (reduceMotion) {
      setTypedHeadline(portfolio.headline);
      return undefined;
    }

    setTypedHeadline('');
    let character = 0;
    const timer = window.setInterval(() => {
      character += 1;
      setTypedHeadline(portfolio.headline.slice(0, character));
      if (character >= portfolio.headline.length) window.clearInterval(timer);
    }, 42);

    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  useEffect(() => {
    if (reduceMotion || portfolio.roles.length < 2) return undefined;
    const timer = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % portfolio.roles.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  function moveBackground(event) {
    if (reduceMotion || event.pointerType === 'touch') return;
    const x = (event.clientX / window.innerWidth - 0.5) * 2;
    const y = (event.clientY / window.innerHeight - 0.5) * 2;
    const scene = event.currentTarget;
    scene.style.setProperty('--scene-x', `${x * 64}px`);
    scene.style.setProperty('--scene-y', `${y * 48}px`);
    scene.style.setProperty('--scene-rotate-x', `${-y * 13}deg`);
    scene.style.setProperty('--scene-rotate-y', `${x * 17}deg`);
    scene.style.setProperty('--pointer-x', `${event.clientX}px`);
    scene.style.setProperty('--pointer-y', `${event.clientY}px`);
    scene.style.setProperty('--copy-x', `${-x * 12}px`);
    scene.style.setProperty('--copy-y', `${-y * 8}px`);
    scene.style.setProperty('--visual-x', `${x * 22}px`);
    scene.style.setProperty('--visual-y', `${y * 16}px`);
  }

  function resetBackground(event) {
    ['--scene-x', '--scene-y', '--scene-rotate-x', '--scene-rotate-y', '--pointer-x', '--pointer-y', '--copy-x', '--copy-y', '--visual-x', '--visual-y'].forEach((property) =>
      event.currentTarget.style.removeProperty(property),
    );
  }

  const headlineIndex = portfolio.headline.indexOf(portfolio.headlineAccent);
  const visibleHeadline = reduceMotion ? portfolio.headline : typedHeadline;
  const socialLinks = portfolio.socials.filter((item) => isWebUrl(item.url));
  const linkedinLink = portfolio.socials.find((item) => item.label === 'LinkedIn');
  const githubLink = portfolio.socials.find((item) => item.label === 'GitHub');

  return (
    <div className="site-shell" onPointerMove={moveBackground} onPointerLeave={resetBackground}>
      <NetworkBackground />

      <header className="site-header">
        <a className="brand" href="#home">{portfolio.name}</a>
        <div className="header-actions">
          <button
            ref={hireButtonRef}
            className="primary-button hire-button"
            type="button"
            onClick={() => { setEmailCopied(false); setHireOpen(true); }}
          >
            Hire me
          </button>
          <button
            className="menu-button"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? 'Close' : 'Menu'} <span aria-hidden="true">{menuOpen ? '×' : '☰'}</span>
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              id="site-menu"
              className="menu-panel"
              aria-label="Main navigation"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
            >
              {['home', 'about', 'skills', 'projects', 'education', 'learning', 'coding', 'contact'].map((section, index) => (
                <a key={section} href={`#${section}`} onClick={() => setMenuOpen(false)}>
                  <span>0{index + 1}</span>{section}
                </a>
              ))}
              {socialLinks.map((item) => (
                <a key={item.label} href={item.url} target="_blank" rel="noreferrer">
                  <span>↗</span>{item.label}
                </a>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-inner">
            <Reveal className="hero-copy">
              {isFilled(portfolio.availability) && (
                <p className="availability"><span className="status-dot" aria-hidden="true" />{portfolio.availability}</p>
              )}

              <p className="eyebrow">HELLO, I’M {portfolio.name.toUpperCase()}</p>
              <h1 aria-label={portfolio.headline}>
                <span aria-hidden="true">
                  {headlineIndex >= 0 ? (
                    <>
                      {visibleHeadline.slice(0, Math.min(visibleHeadline.length, headlineIndex))}
                      {visibleHeadline.length > headlineIndex && (
                        <span className="gradient-text">
                          {visibleHeadline.slice(headlineIndex, headlineIndex + portfolio.headlineAccent.length)}
                        </span>
                      )}
                      {visibleHeadline.length > headlineIndex + portfolio.headlineAccent.length && (
                        visibleHeadline.slice(headlineIndex + portfolio.headlineAccent.length)
                      )}
                    </>
                  ) : visibleHeadline}
                  {!reduceMotion && visibleHeadline.length < portfolio.headline.length && <i className="typing-caret" />}
                </span>
              </h1>

              <div className="role-line">
                <span />
                <AnimatePresence mode="wait">
                  <motion.p
                    key={portfolio.roles[roleIndex]}
                    initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                  >
                    {portfolio.roles[roleIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>

              <p className="hero-intro">{portfolio.introduction}</p>
              <div className="hero-actions">
                <a className="primary-button" href="#projects">View my projects <span>↗</span></a>
                <a className="text-link" href="#contact">Contact me</a>
                {socialLinks.filter((item) => ['GitHub', 'LinkedIn'].includes(item.label)).map((item) => (
                  <a className="text-link" href={item.url} target="_blank" rel="noreferrer" key={item.label}>
                    {item.label}
                  </a>
                ))}
              </div>
            </Reveal>

            <Reveal className="hero-visual" delay={0.12}>
              <TiltCard className="portrait-card">
                {isFilled(portfolio.profilePhoto) && !photoFailed ? (
                  <img
                    className="portrait-image"
                    src={portfolio.profilePhoto}
                    alt={`${portfolio.name} portrait`}
                    onError={() => setPhotoFailed(true)}
                  />
                ) : null}
                {(!isFilled(portfolio.profilePhoto) || photoFailed) && (
                  <div className="portrait-fallback" aria-label="Add your profile photo">
                    <span>{portfolio.name.split(' ').map((part) => part[0]).join('')}</span>
                    <small>Add your photo at public/images/profile.jpg</small>
                  </div>
                )}
              </TiltCard>
            </Reveal>
          </div>
          <a className="scroll-cue" href="#about" aria-label="Scroll to about section">↓</a>
        </section>

        <section className="content-section" id="about">
          <SectionHeading label="ABOUT ME" title="A little about me" />
          <div className="about-grid">
            <p className="about-lead">{portfolio.about[0]}</p>
            <div className="about-copy">
              {portfolio.about.slice(1).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
        </section>

        <section className="content-section" id="skills">
          <SectionHeading label="SKILLS" title="Technical expertise" />
          <div className="skill-grid">
            {portfolio.skills.map((group, index) => (
              <Reveal key={group.category} delay={index * 0.06}>
                <TiltCard className="skill-card">
                  <span className="section-rule" />
                  <h3>{group.category}</h3>
                  <p>{group.description}</p>
                  {group.items.map((item) => (
                    <div className="skill-row" key={item.title}>
                      <h4>{item.title}</h4>
                      <ul className="chips">
                        {item.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                      </ul>
                    </div>
                  ))}
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="content-section" id="projects">
          <SectionHeading label="PROJECTS" title="Featured projects" />
          <h3 className="project-group-title"><span />AI applications</h3>
          <div className="project-grid">
            {portfolio.projects.map((project, index) => (
              <Reveal key={project.title} delay={index % 2 ? 0.08 : 0} className="project-reveal">
                <ProjectCard project={project} index={index} />
              </Reveal>
            ))}
          </div>
          {isWebUrl(portfolio.socials.find((item) => item.label === 'GitHub')?.url) && (
            <div className="center-link">
              <a className="outline-button" href={`${portfolio.socials.find((item) => item.label === 'GitHub').url}?tab=repositories`} target="_blank" rel="noreferrer">
                More projects on GitHub ↗
              </a>
            </div>
          )}
        </section>

        {portfolio.experience.length > 0 && (
          <section className="content-section" id="experience">
            <SectionHeading label="EXPERIENCE" title="Work experience" />
            {portfolio.experience.map((item) => (
              <div className="timeline-row" key={`${item.role}-${item.company}`}>
                <small>{item.period}</small>
                <div><h3>{item.role} · {item.company}</h3><p>{item.description}</p></div>
              </div>
            ))}
          </section>
        )}

        {(portfolio.education.length > 0 || portfolio.certifications.length > 0) && (
          <EducationSections education={portfolio.education} certifications={portfolio.certifications} />
        )}

        {portfolio.codingPractice && (
          <section className="content-section" id="coding">
            <SectionHeading
              label="PRACTICE"
              title="Problem solving"
              description="Problems solved on LeetCode, grouped by difficulty."
            />
            <CodingDashboard data={portfolio.codingPractice} />
          </section>
        )}

        {portfolio.achievements.length > 0 && (
          <section className="content-section">
            <SectionHeading label="HIGHLIGHTS" title="Achievements" />
            <div className="education-grid">
              {portfolio.achievements.map((item) => (
                <TiltCard className="education-card" key={item.title}>
                  <strong>{item.value}</strong><h3>{item.title}</h3><p>{item.description}</p>
                </TiltCard>
              ))}
            </div>
          </section>
        )}

        <section className="content-section contact-section" id="contact">
          <div className="contact-grid">
            <div className="contact-copy">
              <h2>Let’s work together</h2>
              <p className="contact-intro">Send a message or reach me directly. I’ll get back to you as soon as I can.</p>
              <div className="contact-links">
              {isFilled(portfolio.email) && (
                <a className="contact-method-card" href={`mailto:${portfolio.email}`}>
                  <span><small>Email</small><strong>{portfolio.email}</strong></span><i aria-hidden="true">↗</i>
                </a>
              )}
              {linkedinLink && isWebUrl(linkedinLink.url) && (
                <a className="contact-method-card" href={linkedinLink.url} target="_blank" rel="noreferrer">
                  <span><small>LinkedIn</small><strong>Connect with me</strong></span><i aria-hidden="true">↗</i>
                </a>
              )}
              </div>
            </div>

            {isFilled(portfolio.email) && (
              <div className="contact-form-panel">
                <form
                  className="contact-form"
                  onSubmit={(event) => {
                    event.preventDefault();
                    const form = new FormData(event.currentTarget);
                    const subject = encodeURIComponent(`Portfolio message from ${form.get('name')}`);
                    const body = encodeURIComponent(`${form.get('message')}\n\n${form.get('email')}`);
                    window.location.href = `mailto:${portfolio.email}?subject=${subject}&body=${body}`;
                  }}
                >
                  <div className="contact-field-row">
                    <label>Name<input name="name" placeholder="Your name" autoComplete="name" required /></label>
                    <label>Email<input name="email" type="email" placeholder="you@company.com" autoComplete="email" required /></label>
                  </div>
                  <label>Message<textarea name="message" rows="5" placeholder="How can I help?" required /></label>
                  <button className="contact-submit" type="submit">Send message</button>
                </form>
              </div>
            )}
          </div>
        </section>
      </main>

      <AnimatePresence>
        {hireOpen && (
          <motion.div
            className="hire-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.18 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setHireOpen(false);
            }}
          >
            <motion.section
              ref={hireModalRef}
              className="hire-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="hire-modal-title"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: reduceMotion ? 0 : 0.22 }}
            >
              <div className="hire-modal-topline">
                <span className="availability-dot" aria-hidden="true" />
                <span>{portfolio.availability}</span>
              </div>
              <button
                ref={closeHireRef}
                className="hire-modal-close"
                type="button"
                aria-label="Close contact options"
                onClick={() => setHireOpen(false)}
              >
                ×
              </button>

              <h2 id="hire-modal-title">Let’s <span>connect</span></h2>
              <p className="hire-modal-intro">Pick the way that works best for you.</p>

              <div className="hire-modal-options">
                {isFilled(portfolio.email) && (
                  <div className="hire-email-row">
                    <a className="hire-contact-option" href={`mailto:${portfolio.email}`}>
                      <span className="hire-contact-icon" aria-hidden="true">✉</span>
                      <span className="hire-contact-copy"><strong>Email</strong><small>{portfolio.email}</small></span>
                    </a>
                    <button
                      className="hire-copy-button"
                      type="button"
                      aria-live="polite"
                      onClick={async () => {
                        try {
                          await navigator.clipboard.writeText(portfolio.email);
                          setEmailCopied(true);
                          window.setTimeout(() => setEmailCopied(false), 1800);
                        } catch {
                          setEmailCopied(false);
                        }
                      }}
                    >
                      {emailCopied ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                )}
                {linkedinLink && isWebUrl(linkedinLink.url) && (
                  <a className="hire-contact-option" href={linkedinLink.url} target="_blank" rel="noreferrer">
                    <span className="hire-contact-icon" aria-hidden="true">in</span>
                    <span className="hire-contact-copy"><strong>LinkedIn</strong><small>Send me a message or connection request</small></span>
                    <span className="hire-contact-arrow" aria-hidden="true">↗</span>
                  </a>
                )}
                {githubLink && isWebUrl(githubLink.url) && (
                  <a className="hire-contact-option" href={githubLink.url} target="_blank" rel="noreferrer">
                    <span className="hire-contact-icon" aria-hidden="true">GH</span>
                    <span className="hire-contact-copy"><strong>GitHub</strong><small>See my code and projects</small></span>
                    <span className="hire-contact-arrow" aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} {portfolio.name}</span>
        <div>{socialLinks.slice(0, 2).map((item) => <a key={item.label} href={item.url}>{item.label}</a>)}</div>
      </footer>
    </div>
  );
}

export default App;
