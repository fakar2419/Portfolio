import { useEffect, useState, type FormEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  Code2,
  Contact,
  Cpu,
  Database,
  Download,
  ExternalLink,
  GitBranch,
  GraduationCap,
  Layers3,
  Mail,
  MapPin,
  Menu,
  Moon,
  Send,
  ShieldCheck,
  Sun,
  Terminal,
  X,
} from 'lucide-react'
import { experiences, profile, projects, skillGroups } from './data/portfolio'
import './App.css'

type Theme = 'dark' | 'light'
type Project = (typeof projects)[number]

const navigation = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Experience', 'experience'],
  ['Projects', 'projects'],
  ['Education', 'education'],
  ['Contact', 'contact'],
] as const

const sectionIcons = [Code2, BarChart3, Cpu, Layers3, Database, Terminal]
const Github = GitBranch
const Linkedin = Contact

function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = window.localStorage.getItem('fakar-theme')
    return savedTheme === 'light' ? 'light' : 'dark'
  })
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [formMessage, setFormMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const reduceMotion = useReducedMotion()
  const contactEmail = import.meta.env.VITE_CONTACT_EMAIL?.trim() ?? ''
  const contactEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim() ?? ''

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('fakar-theme', theme)
  }, [theme])

  useEffect(() => {
    const sections = navigation
      .map(([, id]) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActiveSection(visible.target.id)
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: [0, 0.15, 0.35] },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!selectedProject) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProject(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedProject])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
    setMenuOpen(false)
  }

  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const message = {
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      subject: String(data.get('subject') ?? ''),
      message: String(data.get('message') ?? ''),
    }

    if (contactEndpoint && !contactEndpoint.includes('your-form-id')) {
      setSubmitting(true)
      setFormMessage('Sending your message…')
      try {
        const response = await fetch(contactEndpoint, {
          method: 'POST',
          headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
          body: JSON.stringify(message),
        })
        if (!response.ok) {
          setFormMessage(`The email service returned ${response.status}. Please check the configured endpoint and try again.`)
          return
        }
        setFormMessage('Your message was accepted by the email service. Thank you for reaching out.')
        form.reset()
      } catch {
        setFormMessage('We couldn’t reach the email service. Check your connection and try again.')
      } finally {
        setSubmitting(false)
      }
      return
    }

    if (!contactEmail || contactEmail.includes('example.com')) {
      setFormMessage('Contact delivery is not configured. Add a Formspree endpoint or your professional email in .env.local.')
      return
    }

    const subject = String(data.get('subject') ?? '')
    const body = [
      `From: ${message.name}`,
      `Reply to: ${message.email}`,
      '',
      message.message,
    ].join('\n')
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setFormMessage('Your email application should open with this message ready to send. Nothing is sent from this website.')
  }

  const reveal = {
    initial: reduceMotion ? false : { opacity: 0, y: 22 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.12 },
    transition: { duration: 0.55, ease: 'easeOut' as const },
  }

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="nav-shell">
          <a className="wordmark" href="#home" onClick={() => setMenuOpen(false)} aria-label="Fakar Uddin, home">
            <span className="wordmark-mark">f<span>.</span></span>
            <span>fakar<span className="wordmark-muted">uddin</span></span>
          </a>
          <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
            {navigation.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className={activeSection === id ? 'active' : ''}
                aria-current={activeSection === id ? 'location' : undefined}
                onClick={(event) => { event.preventDefault(); scrollTo(id) }}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="nav-actions">
            <button
              className="theme-toggle icon-button"
              type="button"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <a className="button button-small button-resume" href={`${import.meta.env.BASE_URL}fakar-uddin-resume.html`} download="Fakar-Uddin-Resume.html">
              <Download size={15} /> <span>Download Resume</span>
            </a>
            <button
              className="menu-toggle icon-button"
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero section-wrap" id="home" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> OPEN TO INTERNSHIPS & GRADUATE OPPORTUNITIES</div>
            <h1 id="hero-title">Hi, I’m Fakar<br /><span className="gradient-text">Uddin.</span></h1>
            <p className="hero-lede">Building intelligent solutions through <strong>software engineering, machine learning,</strong> and <strong>data analytics.</strong></p>
            <p className="hero-description">I’m a final-year Computer Science and Engineering student passionate about developing practical software solutions, exploring AI, and turning raw data into meaningful insights.</p>
            <div className="hero-tags" aria-label="Areas of focus">
              {['Software Engineer', 'AI / ML', 'Data Analytics', 'Python Developer'].map((tag) => <span key={tag}>{tag}</span>)}
            </div>
            <div className="hero-actions">
              <button className="button button-primary" type="button" onClick={() => scrollTo('projects')}>Explore my work <ArrowDownRight size={17} /></button>
              <button className="button button-quiet" type="button" onClick={() => scrollTo('contact')}>Contact me <ArrowRight size={16} /></button>
            </div>
            <div className="social-row" aria-label="Social links">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={17} /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Linkedin size={17} /></a>
              {contactEmail && <a href={`mailto:${contactEmail}`} aria-label="Send email"><Mail size={17} /></a>}
              <span className="social-divider" />
              <span className="location-label"><MapPin size={14} /> Assam, India</span>
            </div>
          </div>

          <div className="hero-visual" aria-label="Decorative code workspace illustration">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />
            <div className="visual-glow" />
            <div className="code-window">
              <div className="window-topbar">
                <div className="window-dots"><i /><i /><i /></div>
                <span>fakar / workspace</span>
                <span className="window-lock"><ShieldCheck size={14} /></span>
              </div>
              <div className="window-tabs"><span className="tab-active"><Code2 size={13} /> model.py</span><span>analytics.ipynb</span><span className="tab-plus">+</span></div>
              <div className="code-content" aria-hidden="true">
                <div className="code-line"><b>01</b><span><em>class</em> <strong>IntelligentSystems</strong>:</span></div>
                <div className="code-line"><b>02</b><span>&nbsp;&nbsp;<em>def</em> <strong>build</strong>(<i>self</i>, data):</span></div>
                <div className="code-line"><b>03</b><span>&nbsp;&nbsp;&nbsp;&nbsp;insights = <mark>analyze</mark>(data)</span></div>
                <div className="code-line"><b>04</b><span>&nbsp;&nbsp;&nbsp;&nbsp;solution = <mark>learn</mark>(insights)</span></div>
                <div className="code-line"><b>05</b><span>&nbsp;&nbsp;&nbsp;&nbsp;<i>return</i> solution</span></div>
                <div className="code-cursor" />
              </div>
              <div className="window-status"><span><span className="status-dot" /> Systems online</span><span>Python 3.12</span><span>UTF-8</span></div>
            </div>
            <div className="float-chip chip-ai"><span className="chip-icon chip-violet"><Cpu size={15} /></span><span><b>AI / ML</b><small>Learning by building</small></span></div>
            <div className="float-chip chip-data"><span className="chip-icon chip-blue"><BarChart3 size={15} /></span><span><b>Data insights</b><small>From signal to story</small></span></div>
            <div className="visual-caption"><span>01 — A curious mind, building forward</span><span className="caption-line" /></div>
          </div>
          <div className="hero-bottomline"><span>BASED IN ASSAM, INDIA</span><span>SCROLL TO EXPLORE <ChevronRight size={14} /></span></div>
        </section>

        <section className="section-wrap about-section" id="about" aria-labelledby="about-title">
          <SectionHeading index="01" kicker="A LITTLE ABOUT ME" title="Curiosity, code & a clearer picture." id="about-title" />
          <div className="about-grid">
            <motion.div className="about-copy" {...reveal}>
              <p className="large-copy">I’m a <span>builder at heart</span>, drawn to the places where software, intelligent systems, and useful data meet.</p>
              <p>I’m pursuing a B.Tech in Computer Science & Engineering at Assam Engineering College, graduating in 2027. Through academic projects and internships, I’ve gained practical exposure to Python, data processing, SQL, web application development, API integration, and machine learning concepts.</p>
              <p>I enjoy solving real-world problems, learning new technologies, and making applications that pair thoughtful engineering with data-driven intelligence. My long-term goal is to grow into a skilled software and AI/ML engineer and contribute to impactful technology.</p>
              <div className="about-note"><span className="note-mark"><ArrowDownRight size={17} /></span><span>Always learning. Always building with intent.</span></div>
            </motion.div>
            <motion.div className="stats-grid" {...reveal} transition={{ ...reveal.transition, delay: 0.1 }}>
              <Stat value="2027" label="Graduation year" detail="Final year" />
              <Stat value="7.56" label="CGPA" detail="B.Tech · CSE" />
              <Stat value="03" label="Internship experiences" detail="Learning in the field" />
              <Stat value="04+" label="Featured projects" detail="Ideas into practice" />
            </motion.div>
          </div>
        </section>

        <section className="section-wrap skills-section" id="skills" aria-labelledby="skills-title">
          <SectionHeading index="02" kicker="MY TOOLKIT" title="A toolkit that keeps growing." description="A practical mix of languages, frameworks, and methods I’ve used or explored across coursework, internships, and personal projects." id="skills-title" />
          <div className="skills-grid">
            {skillGroups.map((group, index) => {
              const Icon = sectionIcons[index]
              return <motion.article className="skill-card" key={group.title} {...reveal} transition={{ ...reveal.transition, delay: (index % 3) * 0.07 }}>
                <div className="skill-card-top"><span className="skill-icon"><Icon size={18} /></span><span className="skill-index">0{index + 1}</span></div>
                <h3>{group.title}</h3>
                <p>{group.summary}</p>
                <div className="skill-pills">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </motion.article>
            })}
          </div>
        </section>

        <section className="section-wrap experience-section" id="experience" aria-labelledby="experience-title">
          <SectionHeading index="03" kicker="WHERE I’VE LEARNED" title="Experience, built through doing." description="Hands-on exposure across AI/ML, web development, and field research. Dates are left editable until confirmed." id="experience-title" />
          <div className="timeline">
            {experiences.map((item, index) => <motion.article className="timeline-item" key={item.organization} {...reveal} transition={{ ...reveal.transition, delay: index * 0.1 }}>
              <div className="timeline-marker"><BriefcaseBusiness size={15} /></div>
              <div className="timeline-card">
                <div className="timeline-meta"><span>{item.kind}</span><span>{item.date}</span></div>
                <h3>{item.role}</h3>
                <div className="organization">{item.organization}</div>
                <p>{item.description}</p>
                <div className="experience-tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </div>
            </motion.article>)}
          </div>
        </section>

        <section className="section-wrap projects-section" id="projects" aria-labelledby="projects-title">
          <SectionHeading index="04" kicker="SELECTED WORK" title="Projects with a problem to solve." description="A mix of applied analytics, full-stack workflows, and early-stage autonomous systems. Select a project to see its focus and capabilities." id="projects-title" />
          <div className="projects-grid">
            {projects.map((project, index) => <motion.button
              className={`project-card project-${project.accent}`}
              key={project.number}
              type="button"
              onClick={() => setSelectedProject(project)}
              {...reveal}
              transition={{ ...reveal.transition, delay: (index % 2) * 0.09 }}
              aria-label={`View details for ${project.title}`}
            >
              <div className="project-card-header"><span className="project-number">{project.number} / 04</span><span className="project-open"><ArrowUpRight size={18} /></span></div>
              <div className="project-art" aria-hidden="true"><ProjectArt accent={project.accent} /></div>
              <div className="project-card-content"><span className="project-category">{project.category}</span><h3>{project.title}</h3><p>{project.description}</p>
                <div className="project-tags">{project.technologies.slice(0, 4).map((technology) => <span key={technology}>{technology}</span>)}{project.technologies.length > 4 && <span>+{project.technologies.length - 4}</span>}</div>
                <div className="project-card-footer"><span className={project.status === 'In development' ? 'project-status status-live' : 'project-status'}><i />{project.status}</span><span className="view-details">View details <ArrowRight size={14} /></span></div>
              </div>
            </motion.button>)}
          </div>
          <p className="project-footnote"><span className="footnote-mark">*</span> Repository and live demo links will appear here once they’re ready to share.</p>
        </section>

        <section className="section-wrap education-section" id="education" aria-labelledby="education-title">
          <SectionHeading index="05" kicker="EDUCATION & GROWTH" title="Strong foundations. Open horizons." id="education-title" />
          <div className="education-grid">
            <motion.article className="education-card" {...reveal}>
              <div className="education-icon"><GraduationCap size={21} /></div><div className="education-period">{profile.studyPeriod} <span>· Final year</span></div>
              <h3>{profile.degree}</h3><p>{profile.college}</p>
              <div className="education-bottom"><span><b>7.56</b> CGPA</span><span className="education-location"><MapPin size={14} /> Assam, India</span></div>
            </motion.article>
            <motion.article className="credentials-card" {...reveal} transition={{ ...reveal.transition, delay: 0.1 }}>
              <div className="credentials-icon"><ShieldCheck size={19} /></div><div className="credentials-label">CERTIFICATIONS & ACHIEVEMENTS</div>
              <h3>Room for what’s next.</h3>
              <p>Certifications, workshops, hackathons, and academic achievements will be listed here once verified and provided.</p>
              <div className="credential-placeholder"><span className="placeholder-plus">+</span><span>Add verified credential details</span><span className="placeholder-editable">EDITABLE</span></div>
            </motion.article>
          </div>
        </section>

        <section className="github-section" aria-labelledby="github-title">
          <div className="section-wrap github-inner">
            <motion.div className="github-mark" {...reveal}><Github size={30} strokeWidth={1.6} /></motion.div>
            <motion.div className="github-copy" {...reveal}>
              <div className="eyebrow">CODE, IDEAS & ITERATION</div><h2 id="github-title">A little more of my work<br />lives on <span>GitHub.</span></h2>
              <p>Explore my profile for source code, project updates, and the things I’m learning. Repository highlights will be added when I’ve selected the work I’m ready to share.</p>
              <a className="button button-secondary" href={profile.github} target="_blank" rel="noreferrer">Visit my GitHub <ExternalLink size={15} /></a>
            </motion.div>
            <motion.div className="github-panel" {...reveal} transition={{ ...reveal.transition, delay: 0.12 }}>
              <div className="github-panel-head"><span><span className="status-dot" /> PROFILE</span><span>github.com / fakar2419</span></div>
              <div className="repo-empty"><span className="repo-empty-icon"><Code2 size={19} /></span><b>Featured repositories</b><p>Curated repositories will be listed here when available.</p></div>
              <div className="repo-panel-foot"><span>Languages & project details</span><span>Not yet configured</span></div>
            </motion.div>
          </div>
        </section>

        <section className="section-wrap contact-section" id="contact" aria-labelledby="contact-title">
          <div className="contact-grid">
            <motion.div className="contact-copy" {...reveal}>
              <SectionHeading index="06" kicker="GET IN TOUCH" title="Let’s build something great together." description="I’m always interested in connecting with developers, recruiters, technology professionals, and people working on innovative projects. Reach out about internships, graduate opportunities, collaborations, or a good technical conversation." id="contact-title" />
              <div className="contact-links">
                <a href={profile.linkedin} target="_blank" rel="noreferrer"><span className="contact-link-icon"><Linkedin size={17} /></span><span><small>CONNECT ON LINKEDIN</small><b>Fakar Uddin</b></span><ArrowUpRight size={15} /></a>
                <a href={profile.github} target="_blank" rel="noreferrer"><span className="contact-link-icon"><Github size={17} /></span><span><small>EXPLORE MY CODE</small><b>github.com/fakar2419</b></span><ArrowUpRight size={15} /></a>
                {contactEmail ? <a href={`mailto:${contactEmail}`}><span className="contact-link-icon"><Mail size={17} /></span><span><small>EMAIL ME</small><b>{contactEmail}</b></span><ArrowUpRight size={15} /></a> : <div className="contact-link contact-placeholder"><span className="contact-link-icon"><Mail size={17} /></span><span><small>EMAIL</small><b>Add your professional email</b></span><span className="placeholder-editable">PLACEHOLDER</span></div>}
              </div>
              <div className="phone-placeholder"><span><span className="phone-placeholder-icon"><MapPin size={15} /></span>Based in Assam, India</span><span className="placeholder-editable">PHONE: ADD NUMBER</span></div>
            </motion.div>

            <motion.form className="contact-form" onSubmit={handleContactSubmit} {...reveal} transition={{ ...reveal.transition, delay: 0.1 }}>
              <div className="form-heading"><span>YOUR MESSAGE</span><span className="form-secure"><ShieldCheck size={14} /> Private by default</span></div>
              <div className="form-row">
                <label>Name<input name="name" type="text" placeholder="Your name" autoComplete="name" required /></label>
                <label>Email<input name="email" type="email" placeholder="you@example.com" autoComplete="email" required /></label>
              </div>
              <label>Subject<input name="subject" type="text" placeholder="What would you like to discuss?" required /></label>
              <label>Message<textarea name="message" placeholder="A little context goes a long way…" rows={5} required /></label>
              <button className="button button-primary send-button" type="submit" disabled={submitting}>{submitting ? 'Sending…' : contactEndpoint ? 'Send message' : 'Prepare message'} <Send size={15} /></button>
              <p className="form-disclaimer" role="status" aria-live="polite">{formMessage || (contactEndpoint ? 'Your message is sent securely through the configured Formspree endpoint.' : contactEmail ? 'This opens your email app — your message is only sent when you press send there.' : 'Email delivery is not configured yet. Add a Formspree endpoint or VITE_CONTACT_EMAIL in .env.local.')}</p>
            </motion.form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-wrap footer-inner"><a href="#home" className="footer-brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><span className="wordmark-mark">f<span>.</span></span><span>Designed & built by <b>Fakar Uddin</b></span></a><span className="copyright">© 2027 Fakar Uddin. All rights reserved.</span><div className="footer-social"><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={16} /></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={16} /></a>{contactEmail && <a href={`mailto:${contactEmail}`} aria-label="Email"><Mail size={16} /></a>}<button type="button" onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })}>Back to top <ArrowUpRight size={14} /></button></div></div>
      </footer>

      <button className="back-top" type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })}><ArrowUpRight size={17} /></button>

      <AnimatePresence>
        {selectedProject && <motion.div className="modal-backdrop" role="presentation" onClick={(event) => { if (event.target === event.currentTarget) setSelectedProject(null) }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.98 }} transition={{ duration: 0.22 }}>
            <div className={`modal-art project-${selectedProject.accent}`}><ProjectArt accent={selectedProject.accent} /><button className="modal-close icon-button" type="button" aria-label="Close project details" onClick={() => setSelectedProject(null)}><X size={18} /></button><span className="modal-project-num">PROJECT {selectedProject.number}</span></div>
            <div className="modal-content"><span className="project-category">{selectedProject.category}</span><h2 id="modal-title">{selectedProject.title}</h2><p>{selectedProject.description}</p>
              <h3>Project focus</h3><ul className="feature-list">{selectedProject.features.map((feature) => <li key={feature}><Check size={15} />{feature}</li>)}</ul>
              <h3>Technologies explored</h3><div className="project-tags modal-tags">{selectedProject.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
              {selectedProject.status === 'In development' && <p className="modal-status"><span className="status-dot" /> This project is in development.</p>}
              <div className="modal-links"><span className="placeholder-editable">REPOSITORY LINK NOT ADDED</span><span className="placeholder-editable">DEMO LINK NOT ADDED</span></div>
            </div>
          </motion.section>
        </motion.div>}
      </AnimatePresence>
    </>
  )
}

function SectionHeading({ index, kicker, title, description, id }: { index: string; kicker: string; title: string; description?: string; id: string }) {
  return <div className="section-heading"><div className="section-heading-meta"><span className="section-number">{index}</span><span className="eyebrow">{kicker}</span></div><h2 id={id}>{title}</h2>{description && <p>{description}</p>}</div>
}

function Stat({ value, label, detail }: { value: string; label: string; detail: string }) {
  return <div className="stat-card"><span className="stat-value">{value}</span><b>{label}</b><small>{detail}</small></div>
}

function ProjectArt({ accent }: { accent: string }) {
  return <div className={`artwork artwork-${accent}`}>
    <div className="art-grid" />
    {accent === 'blue' && <><div className="drone-core"><Cpu size={24} /></div><div className="drone-ring ring-a" /><div className="drone-ring ring-b" /><span className="art-signal signal-a" /><span className="art-signal signal-b" /><span className="art-coordinate">LAT 26.14° N</span><span className="art-coordinate art-coordinate-bottom">GPS / IMU · LIVE</span></>}
    {accent === 'violet' && <><div className="flow-node node-one"><span>Faculty</span></div><div className="flow-node node-two"><span>HOD</span></div><div className="flow-node node-three"><span>Review</span></div><div className="flow-node node-four"><Check size={14} /></div><div className="flow-line line-one" /><div className="flow-line line-two" /><div className="flow-line line-three" /><div className="flow-caption">APPROVAL WORKFLOW</div></>}
    {accent === 'mint' && <><div className="chart-axis" /><div className="chart-bar bar-one" /><div className="chart-bar bar-two" /><div className="chart-bar bar-three" /><div className="chart-bar bar-four" /><div className="chart-bar bar-five" /><div className="chart-trend" /><div className="chart-legend"><span /> ORDERS · 20K RECORDS</div></>}
    {accent === 'amber' && <><div className="risk-orbit orbit-a" /><div className="risk-orbit orbit-b" /><div className="risk-core"><BarChart3 size={20} /></div><div className="risk-point point-a" /><div className="risk-point point-b" /><div className="risk-point point-c" /><span className="risk-label label-a">HABITS</span><span className="risk-label label-b">PATTERNS</span><span className="risk-label label-c">MODEL</span></>}
  </div>
}

export default App
