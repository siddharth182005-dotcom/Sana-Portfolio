import { Fragment, lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import CinematicIntro from './components/CinematicIntro'
import {
  AnimatedText, MagneticText, RotatingText,
  ScrollRevealText, SplitTextReveal, TypewriterText
} from './components/AnimatedTypography'
import CapabilitySection from './components/CapabilitySection'
import EngineeringLab from './components/EngineeringLab'
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Github, Linkedin, Menu, X, Mail, Phone, RotateCcw,
  MapPin, Code2, BrainCircuit, Database, Cloud,
  Layers3, GraduationCap, Award, Send, CheckCircle2, Sparkles
} from 'lucide-react'

const profile = {
  name: 'Sana Bhatt',
  email: 'sananavin4@gmail.com',
  phone: '+91 9693363021',
  location: 'Noida, India',
  linkedin: 'https://www.linkedin.com/in/sana-bhatt-a98708324',
  github: 'https://github.com/bhattsana',
  codolio: 'https://codolio.com/profile/Sana_Bhatt'
}

const nav = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'What I Build', id: 'capabilities' },
  { label: 'Stack', id: 'skills' },
  { label: 'Lab', id: 'lab' },
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Journey', id: 'journey' },
  { label: 'Education', id: 'education' },
  { label: 'Activity', id: 'achievements' },
  { label: 'Certs', id: 'certifications' },
  { label: 'Contact', id: 'contact' }
]
const roles = ['AI & ML Enthusiast', 'Software Developer', 'Cloud & DevOps Enthusiast', 'Problem Solver']
const animatedHeadlines = [
  'AI Engineer',
  'LLM Application Developer',
  'Backend Developer',
  'Generative AI Developer',
  'Software Engineer'
]

const projects = [
  {
    number: '01', type: 'GENERATIVE AI · RAG', featured: true,
    title: 'AI Research Copilot',
    subtitle: 'Research Paper Intelligence Platform',
    description: 'A phased research-paper intelligence project exploring document ingestion, vector retrieval, and context-grounded answers.',
    details: ['Backend services cover PDF parsing, chunking, and Gemini embedding generation', 'PostgreSQL + pgvector search uses cosine distance and section-aware re-ranking', 'Gemini chat is instructed to answer from retrieved context and cite sources'],
    stack: ['Node.js', 'Express', 'React', 'PostgreSQL', 'pgvector', 'Gemini AI'],
    github: 'https://github.com/bhattsana/AI-Research-Copilot',
    liveDemo: 'https://ai-research-copilot-liart.vercel.app',
    visual: 'copilot',
    architecture: ['PDF & text', 'Chunking', 'Gemini embeddings', 'pgvector search', 'Grounded Gemini'],
    problem: 'Research papers are long and difficult to query repeatedly. The project explores a searchable path from paper text to source-grounded answers.',
    decisions: ['Uses Gemini text-embedding-004 for chunk and query vectors.', 'Uses pgvector cosine distance, then re-ranks candidates using paper-section weights.', 'Keeps source passages in the prompt and asks Gemini to cite context rather than guess.'],
    evidence: 'Public repository contains PDF, chunking, embedding, vector-store, and RAG services. Its README still describes the project as an early phased scaffold; no production adoption or performance metrics are claimed.',
    liveDemoLabel: 'Open deployment preview'
  },
  {
    number: '02', type: 'AI/ML · COMPUTATIONAL CHEMISTRY', featured: true,
    title: 'EGFR',
    subtitle: 'AI-Driven Molecular Screening',
    description: 'A computational research platform for analyzing molecular structures and prioritizing potential wild-type EGFR inhibitor candidates.',
    details: ['RDKit validates SMILES and calculates molecular features', 'Morgan fingerprints feed a Scikit-learn Random Forest model through FastAPI', 'Results include uncertainty and applicability-domain information'],
    stack: ['React', 'Python', 'FastAPI', 'Scikit-learn', 'Random Forest', 'RDKit', 'Pandas', 'NumPy'],
    github: 'https://github.com/bhattsana/EGFR-',
    liveDemo: 'https://egfr-three.vercel.app',
    visual: 'molecule',
    architecture: ['SMILES input', 'RDKit', 'Morgan fingerprints', 'Random Forest', 'Estimate + limits'],
    problem: 'Early-stage molecular research benefits from a transparent way to inspect structures and prioritize candidates before experimental validation.',
    decisions: ['Uses a scaffold-based held-out evaluation as the primary estimate of generalization.', 'Pairs potency estimates with empirical intervals and an applicability-domain assessment.', 'Separates model output from experimental or clinical evidence.'],
    evidence: 'Repository evaluation reports held-out scaffold MAE 0.6986 pIC50, RMSE 0.9081, and R² 0.5247. Nominal 90% interval coverage is reported as 84.27% on the test set.',
    liveDemoLabel: 'Open live application',
    caveat: 'The current repository uses FastAPI and a Random Forest model (not Flask/XGBoost). Metrics are exploratory in-vitro IC50 regression results, not clinical validation.'
  },
  {
    number: '03', type: 'AI OPERATIONS', title: 'Newtonite Ops',
    subtitle: 'AI-Powered Operations Platform',
    github: 'https://github.com/bhattsana/newtonite-ops'
  },
  {
    number: '04', type: 'FINANCIAL SYSTEMS', title: 'Amanat Ledger',
    subtitle: 'Financial Ledger System',
    github: 'https://github.com/bhattsana/amanat-ledger'
  },
  {
    number: '05', type: 'LOGIC CIRCUITS', title: 'Logic Circuit',
    github: 'https://github.com/bhattsana/logic-circuit'
  },
  {
    number: '06', type: 'AI · EDGE SECURITY', title: 'EdgeGuardian AI',
    github: 'https://github.com/bhattsana/edgeguardian-ai'
  },
  {
    number: '07', type: 'POWER BI', title: 'Credit Card Financial Dashboard',
    subtitle: 'Financial Dashboard',
    github: 'https://github.com/bhattsana/Credit_Card_Financial_Dashboard'
  },
  {
    number: '08', type: 'SMART URBAN INTELLIGENCE', title: 'UrbanFlow AI',
    subtitle: 'Smart Urban Intelligence',
    github: 'https://github.com/bhattsana/UrbanFlow_AI'
  },
  {
    number: '09', type: 'ARTIFICIAL INTELLIGENCE', title: 'SilverLink AI',
    github: 'https://github.com/bhattsana/SilverLink-AI'
  },
  {
    number: '10', type: 'AI · LEGAL TECHNOLOGY', title: 'Nyaya AI Legal',
    subtitle: 'AI Legal Assistance Platform',
    github: 'https://github.com/bhattsana/nyaya-ai-legal'
  },
  {
    number: '11', type: 'AI · WEATHER APPLICATION', title: 'Smart Weather Assistant',
    github: 'https://github.com/bhattsana/smart-weather-assistant'
  },
  {
    number: '12', type: 'CLOUD · AWS', title: 'Auto Scaling Cloud Project',
    subtitle: 'Auto Scaling Cloud Capstone Project',
    github: 'https://github.com/bhattsana/auto-scaling-project'
  },
  {
    number: '13', type: 'CAPSTONE', title: 'Capstone Project 1',
    github: 'https://github.com/bhattsana/Capstone-Project-1'
  },
  {
    number: '14', type: 'GITHUB PROFILE', title: 'BhattSana',
    subtitle: 'Personal GitHub Repository',
    github: 'https://github.com/bhattsana/bhattsana'
  }
]

const experience = [
  { role: 'DevOps & Cloud Automation Intern', company: 'EduSkills Virtual Internship', date: 'Jun — Aug 2026', mode: 'REMOTE', points: ['Worked with AWS infrastructure, Linux, and Docker to understand application deployment and cloud resource management.', 'Applied Docker and CI/CD concepts to automate deployment workflows and improve consistency in software delivery.'] },
  { role: 'Web Development Intern', company: 'Cognifyz Technologies', date: 'DATES NOT LISTED', mode: 'WEB DEVELOPMENT', points: ['Gained practical experience in frontend development and responsive design.', 'Worked on real-world web development projects.'] },
  { role: 'AI/ML Intern', company: 'EduSkills Virtual Internship', date: 'Jul 2025 — Sep 2025', mode: 'REMOTE', points: ['Built and trained machine learning models using Python, NumPy, Pandas, and Scikit-learn.', 'Performed data preprocessing, feature selection, model evaluation, and debugging.', 'Followed structured development and validation cycles.'] }
]

const achievements = [
  ['1,000', 'Problems solved · Codolio'],
  ['900', 'Total submissions · Codolio'],
  ['300', 'Active coding days · Codolio'],
  ['1,677', 'LeetCode contest rating'],
  ['300', 'Maximum coding streak'],
  ['12', 'Coding badges earned']
]

const journey = [
  {
    date: '2023 — 2027',
    label: 'ACADEMIC FOUNDATIONS',
    title: 'B.Tech in Computer Science & Engineering',
    detail: 'Studying at Galgotias University while strengthening programming, data structures, and core computer science.'
  },
  {
    date: 'JUL — SEP 2025',
    label: 'AI / ML INTERNSHIP',
    title: 'EduSkills Virtual Internship',
    detail: 'Worked through data preparation, model training, evaluation, and debugging with Python and Scikit-learn.'
  },
  {
    date: 'JUN — AUG 2026',
    label: 'CLOUD & DEVOPS',
    title: 'EduSkills Virtual Internship',
    detail: 'Explored AWS infrastructure, Linux, Docker, and CI/CD concepts for repeatable deployment workflows.'
  },
  {
    date: 'ONGOING',
    label: 'PROJECT BUILDING',
    title: 'Exploring retrieval, generative AI, and applied ML',
    detail: 'Current project work includes a research-paper RAG prototype and a molecular screening application.'
  }
]

const certifications = [
  'Oracle Database Management Essentials',
  'AWS Cloud Foundations',
  'Data Science using Java — GUVI HCL',
  'Deep Learning / AI Fundamentals — NVIDIA',
  'Cloud Computing Certification — Wipro DICE ID / LearnNex'
]

const CosmicScene = lazy(() => import('./CosmicScene'))
const reveal = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } } }
function SectionHeading({ eyebrow, title, note, effect = 'mask' }) {
  return <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} className="section-heading">
    <AnimatedText className="section-eyebrow-motion" variant="slide"><span className="eyebrow">{eyebrow}</span></AnimatedText>
    <h2><MagneticText className="magnetic-heading"><ScrollRevealText className="section-title-reveal" variant={effect}>{title}</ScrollRevealText></MagneticText></h2>
    {note && <p><ScrollRevealText block variant="blur">{note}</ScrollRevealText></p>}
  </motion.div>
}
function SocialLinks() {
  return <div className="socials">
    <a aria-label="LinkedIn" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/></a>
    <a aria-label="GitHub" href={profile.github} target="_blank" rel="noreferrer"><Github size={18}/></a>
    <a aria-label="Codolio" href={profile.codolio} target="_blank" rel="noreferrer"><Code2 size={18}/></a>
  </div>
}
function ProjectCard({ project, index }) {
  return <motion.article className={`project-card${project.featured ? ' project-featured-card' : ' project-index-card'}`} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: index * .035 }}>
    {project.featured ? <>
      <div className={`project-visual ${project.visual}`}>
        <div className="visual-top"><span>PROJECT / {project.number}</span></div>
        {project.visual === 'copilot' ? <div className="copilot-visual"><div className="doc-stack"><div className="doc doc-back"/><div className="doc doc-front"><span/><span/><span/><span/></div></div><div className="flow-line"/><div className="ai-node"><BrainCircuit size={31}/><small>RAG ENGINE</small></div><div className="answer-node"><span/><span/><span/></div></div> : <div className="molecule-visual"><div className="mol-ring ring-one"/><div className="mol-ring ring-two"/><div className="mol-ring ring-three"/><div className="mol-center">EGFR</div><i/><i/><i/><i/><i/></div>}
        <div className="visual-caption">{project.type}</div>
      </div>
      <div className="project-info"><span className="eyebrow">{project.number} / FEATURED PROJECT</span><h3><ScrollRevealText variant="flip">{project.title}</ScrollRevealText></h3><h4><ScrollRevealText variant="slide">{project.subtitle}</ScrollRevealText></h4><p><ScrollRevealText block variant="blur">{project.description}</ScrollRevealText></p>
        <ul>{project.details.map((detail, detailIndex) => <li key={detail}><ScrollRevealText variant="rise" delay={detailIndex * 0.04}>{detail}</ScrollRevealText></li>)}</ul>
        <div className="project-stack">{project.stack.map(tech => <span key={tech}>{tech}</span>)}</div>
        <a className="text-link" href={project.github} target="_blank" rel="noreferrer">View source code <ArrowUpRight size={16}/></a>
      </div>
      <div className="project-case-study">
        <div className="project-architecture">
          <span>ARCHITECTURE / DATA FLOW</span>
          <div className="architecture-flow" aria-label={`${project.architecture.join(' to ')}`}>
            {project.architecture.map((step, stepIndex) => <Fragment key={step}>
              <span className="architecture-node">{step}</span>
              {stepIndex < project.architecture.length - 1 && <ArrowRight className="architecture-arrow" size={14} aria-hidden="true"/>}
            </Fragment>)}
          </div>
        </div>
        <div className="project-case-study-grid">
          <div className="project-case-study-block"><span>PROBLEM</span><p>{project.problem}</p></div>
          <div className="project-case-study-block"><span>TECHNICAL DECISIONS</span><ul>{project.decisions.map(decision => <li key={decision}>{decision}</li>)}</ul></div>
          <div className="project-case-study-block"><span>RESULTS / REPOSITORY EVIDENCE</span><p>{project.evidence}</p></div>
          {project.caveat && <div className="project-case-study-block caveat"><span>LIMITS & ACCURACY</span><p>{project.caveat}</p></div>}
        </div>
        <div className="project-case-study-links">
          <a href={project.github} target="_blank" rel="noreferrer"><Github size={14}/> Repository <ArrowUpRight size={13}/></a>
          {project.liveDemo && <a href={project.liveDemo} target="_blank" rel="noreferrer"><Sparkles size={14}/>{project.liveDemoLabel}<ArrowUpRight size={13}/></a>}
        </div>
      </div>
    </> : <div className="project-index-content">
      <span className="project-index-number">{project.number}</span>
      <div className="project-index-details"><span>GITHUB / REPOSITORY</span><h3><ScrollRevealText variant="flip">{project.title}</ScrollRevealText></h3>{project.subtitle && <p><ScrollRevealText variant="blur">{project.subtitle}</ScrollRevealText></p>}</div>
      <a className="project-index-link" href={project.github} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} repository`}><ArrowUpRight size={18}/></a>
    </div>}
  </motion.article>
}
function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [roleIndex, setRoleIndex] = useState(0)
  const reduceMotion = useReducedMotion()
  const [introVisible, setIntroVisible] = useState(() => typeof window !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [introCycle, setIntroCycle] = useState(0)
  const replayButtonRef = useRef(null)
  const [sending, setSending] = useState(false)
  const [formState, setFormState] = useState({ status: 'idle', message: '' })
  const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT

  const finishIntro = useCallback(() => {
    setIntroVisible(false)
    window.requestAnimationFrame(() => replayButtonRef.current?.focus())
  }, [])

  const replayIntro = useCallback(() => {
    setIntroCycle(current => current + 1)
    setIntroVisible(true)
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }, [reduceMotion])

  useEffect(() => {
    if (reduceMotion) finishIntro()
  }, [finishIntro, reduceMotion])

  useEffect(() => {
    if (!introVisible) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previousOverflow }
  }, [introVisible])

  useEffect(() => {
    const sections = nav.map(({ id }) => document.getElementById(id)).filter(Boolean)
    if (!sections.length) return undefined

    let frameId = 0
    const updateActiveSection = () => {
      if (frameId) return
      frameId = window.requestAnimationFrame(() => {
        frameId = 0
        const marker = window.scrollY + window.innerHeight * 0.32
        const current = sections.reduce((active, section) => section.offsetTop <= marker ? section : active, sections[0])
        setActiveSection(current.id)
      })
    }

    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    return () => {
      window.cancelAnimationFrame(frameId)
      window.removeEventListener('scroll', updateActiveSection)
    }
  }, [])

  useEffect(() => {
    if (reduceMotion) return undefined
    const timer = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % roles.length)
    }, 2800)
    return () => window.clearInterval(timer)
  }, [reduceMotion])

  useEffect(() => {
    const updateScrolledState = () => {
      document.querySelector('.topbar')?.classList.toggle('is-scrolled', window.scrollY > 24)
    }
    updateScrolledState()
    window.addEventListener('scroll', updateScrolledState, { passive: true })
    return () => window.removeEventListener('scroll', updateScrolledState)
  }, [])

  const updateHeroGlow = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`)
    event.currentTarget.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`)
  }

  const submitContact = async (e) => {
    e.preventDefault()
    if (!endpoint) {
      const formData = new FormData(e.currentTarget)
      const subject = String(formData.get('subject') ?? '')
      const body = [
        `Hi Sana,`,
        '',
        String(formData.get('message') ?? ''),
        '',
        `Name: ${String(formData.get('name') ?? '')}`,
        `Email: ${String(formData.get('email') ?? '')}`
      ].join('\n')
      const mailto = new URLSearchParams({ subject: `Portfolio: ${subject}`, body })
      window.location.href = `mailto:${profile.email}?${mailto.toString()}`
      setFormState({ status: 'info', message: 'Your email app should open with this message. If it does not, email Sana directly using the address shown here.' })
      return
    }
    setSending(true)
    setFormState({ status: 'idle', message: '' })
    const formElement = e.currentTarget
    try {
      const response = await fetch(endpoint, { method: 'POST', body: new FormData(formElement), headers: { Accept: 'application/json' } })
      if (!response.ok) throw new Error('Submission failed')
      formElement.reset()
      setFormState({ status: 'success', message: 'Your message was sent successfully. Thank you for reaching out!' })
    } catch {
      setFormState({ status: 'error', message: 'Message could not be sent. Please try again or email Sana directly.' })
    } finally { setSending(false) }
  }

  return <div className="app-shell">
    <AnimatePresence initial={false}>
      {introVisible && <CinematicIntro key={introCycle} onFinish={finishIntro}/>}
    </AnimatePresence>
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="topbar">
      <a className="brand" href="#home" aria-label="Sana Bhatt home"><span className="brand-mark">SB</span><span>SANA BHATT<span className="brand-dot">.</span></span></a>
      <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="primary-navigation">{menuOpen ? <X/> : <Menu/>}</button>
      <nav id="primary-navigation" aria-label="Primary navigation" className={menuOpen ? 'nav-links open' : 'nav-links'}>
        {nav.map(({ label, id }) => <a key={id} className={activeSection === id ? 'active' : ''} aria-current={activeSection === id ? 'location' : undefined} href={`#${id}`} onClick={() => { setActiveSection(id); setMenuOpen(false) }}>{label}</a>)}
      </nav>
      <a className="nav-cta" href="#contact">Let's connect <ArrowUpRight size={15}/></a>
    </header>

    <main>
      <section className="hero section-wrap" id="home" onPointerMove={updateHeroGlow}>
        <div className="hero-copy">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .6 }} className="availability"><AnimatedText variant="slide">COMPUTER SCIENCE // AI ENGINEERING // SOFTWARE</AnimatedText></motion.div>
          <p className="hero-intro"><TypewriterText text="HELLO, WORLD. I'M"/></p>
          <h1>
            <span className="headline-line"><SplitTextReveal text="SANA" delay={0.12}/></span>
            <span className="headline-line"><SplitTextReveal text="BHATT" delay={0.28}/><span className="lime"><SplitTextReveal text="." delay={0.5}/></span></span>
          </h1>
          <p className="hero-manifesto">I build intelligent systems that solve real problems.</p>
          <p className="hero-specialty"><RotatingText phrases={animatedHeadlines} className="hero-rotating-title"/></p>
          <p className="hero-description"><ScrollRevealText block variant="blur">
            Computer Science undergraduate passionate about building intelligent applications using LLMs, Retrieval-Augmented Generation, machine learning, and scalable software systems.
          </ScrollRevealText></p>
          <div className="identity-line"><span className="identity-label">CURRENTLY EXPLORING</span><span className="identity-role" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={roles[roleIndex]} initial={{ opacity: 0, y: 10, filter: 'blur(5px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -10, filter: 'blur(5px)' }} transition={{ duration: .3 }}>{roles[roleIndex]}</motion.span>
            </AnimatePresence>
          </span></div>
          <motion.div className="hero-actions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .72 }}>
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="button button-ghost" href={profile.github} target="_blank" rel="noreferrer">View GitHub <Github size={16}/></a>
            <a className="button button-ghost" href={`mailto:${profile.email}?subject=${encodeURIComponent('Resume request')}`}>Request resume <ArrowDownRight size={17}/></a>
          </motion.div>
          <div className="hero-tech-stack" aria-label="Technologies and focus areas">
            <span><Code2 size={17}/> C++</span><span><BrainCircuit size={17}/> Python</span><span><Layers3 size={17}/> React</span><span><Cloud size={17}/> AWS</span><span><Database size={17}/> PostgreSQL</span>
          </div>
          <div className="hero-console">
            <div className="console-title"><span><i/> SANA_BHATT / PROFILE.SYS</span><span>NOIDA · IN</span></div>
            <code><span>focus</span>: <b>['AI / ML', 'CLOUD', 'AUTOMATION']</b><br/><span>build</span>: <b>'intelligent software'</b></code>
          </div>
          <motion.div className="hero-bottom" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .7 }}>
            <SocialLinks/><span className="hero-location"><MapPin size={14}/> Noida, India</span>
            <button type="button" className="replay-intro-button" ref={replayButtonRef} onClick={replayIntro}><RotateCcw size={13}/> Replay intro</button>
          </motion.div>
        </div>
        <motion.div className="hero-art" initial={{ opacity: 0, scale: .92, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: .35, duration: .9 }}>
          <Suspense fallback={<div className="cosmic-scene" aria-hidden="true"><div className="cosmic-stars"/><div className="cosmic-planet"><span/></div><div className="cosmic-horizon"/></div>}>
            <CosmicScene/>
          </Suspense>
          <div className="network-hud network-hud-top"><span>NETWORK TOPOLOGY</span></div>
          <div className="network-readout network-readout-left"><small>NODE CLUSTER</small><strong>AI · CLOUD · SYSTEMS</strong><span>SOFTWARE / CLOUD / AI</span></div>
          <div className="network-readout network-readout-right"><small>COMPUTER SCIENCE</small><strong>INTELLIGENCE IN MOTION</strong><span>IDEAS / CODE / SYSTEMS</span></div>
          <div className="portrait-orbit-guide" aria-hidden="true"/>
          <div className="portrait-orbit-motion">
            <div className="portrait-frame orbiting-portrait-frame">
              <img src="/sana-bhatt-portrait.png" alt="Sana Bhatt wearing a black blazer"/>
              <div className="portrait-shade"/>
              <div className="portrait-caption"><span className="portrait-caption-icon"><Sparkles size={15}/></span><span><b>Sana Bhatt</b><small>AI & SOFTWARE DEVELOPER</small></span></div>
            </div>
          </div>
          <div className="float-card float-card-top"><span className="mini-icon"><BrainCircuit size={15}/></span><span><b>AI / ML</b><small>models · data · discovery</small></span></div>
          <div className="float-card float-card-bottom"><span className="mini-icon purple"><Cloud size={15}/></span><span><b>Cloud & DevOps</b><small>AWS · Docker · CI/CD</small></span></div>
          <div className="art-index">SYSTEMS CONNECTED <span>—</span> IDEAS IN MOTION</div>
          <div className="art-cross cross-one">+</div><div className="art-cross cross-two">✳</div>
        </motion.div>
        <a href="#about" className="scroll-cue"><span/> SCROLL TO EXPLORE</a>
      </section>

      <section className="lab-overview section-wrap" aria-label="Profile overview">
        <div className="lab-overview-header"><span>PROFILE / SB-01</span><span className="lab-live"><i/> PORTFOLIO SIGNALS</span></div>
        <div className="lab-metrics">
          <article className="lab-metric"><span className="lab-metric-label">ACADEMIC INDEX</span><strong>8.69<span> / 10</span></strong><div className="lab-meter" aria-hidden="true"/><small>CURRENT CGPA</small></article>
          <article className="lab-metric"><span className="lab-metric-label">DEGREE TRACK</span><strong>B.TECH<span> · CSE</span></strong><div className="lab-meter" aria-hidden="true"/><small>GALGOTIAS UNIVERSITY · 2023—2027</small></article>
          <article className="lab-metric"><span className="lab-metric-label">SELECTED BUILDS</span><strong>{String(projects.length).padStart(2, '0')}<span> PROJECTS</span></strong><div className="lab-meter" aria-hidden="true"/><small>AI · SOFTWARE · RESEARCH</small></article>
          <article className="lab-metric"><span className="lab-metric-label">SYSTEMS FOCUS</span><strong>AI<span> × </span>CLOUD</strong><div className="lab-meter" aria-hidden="true"/><small>ML · DEVOPS · AUTOMATION</small></article>
        </div>
      </section>

      <section className="about section-wrap section-pad" id="about">
        <SectionHeading eyebrow="01 / ABOUT ME" title={<>Beyond the<br/><em>code.</em></>} note="A little about the person behind the projects." effect="flip"/>
        <div className="about-grid">
          <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} className="about-statement"><span className="quote-mark">“</span><p><ScrollRevealText block variant="mask">I enjoy working at the intersection of <strong>intelligent systems</strong> and thoughtful software — turning complex ideas into useful, well-built experiences.</ScrollRevealText></p></motion.div>
          <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} className="about-content">
            <p><ScrollRevealText block variant="blur">I'm a Computer Science and Engineering undergraduate at <strong>Galgotias University</strong>, graduating in 2027, with a current CGPA of <strong>8.69</strong>.</ScrollRevealText></p>
            <p><ScrollRevealText block variant="rise">My interests span Artificial Intelligence, Machine Learning, Generative AI, Large Language Models, Retrieval-Augmented Generation, software development, DevOps, and cloud automation. I like exploring how models, data, and software systems come together to solve practical problems.</ScrollRevealText></p>
            <p><ScrollRevealText block variant="slide">Alongside building projects, I keep strengthening my foundations in data structures, algorithms, and core computer science.</ScrollRevealText></p>
            <div className="about-facts"><div><span>2023 — 2027</span><small>B.Tech · CSE</small></div><div><span>8.69 / 10</span><small>Current CGPA</small></div><div><span>NOIDA, IN</span><small>Based in India</small></div></div>
          </motion.div>
        </div>
      </section>

      <CapabilitySection/>
      <EngineeringLab/>

      <section className="projects section-wrap section-pad" id="projects">
        <SectionHeading eyebrow="05 / FEATURED CASE STUDIES" title={<>Ideas made <em>real.</em></>} note="Two detailed engineering case studies, followed by the full 14-project repository index." effect="mask"/>
        <div className="projects-toolbar"><span>14 PROJECTS / REPOSITORY INDEX</span><a href={profile.github} target="_blank" rel="noreferrer"><Github size={16}/> VIEW GITHUB PROFILE <ArrowUpRight size={15}/></a></div>
        <div className="project-list">{projects.map((project, i) => <ProjectCard key={project.number} project={project} index={i}/>)}</div>
      </section>

      <section className="experience section-wrap section-pad" id="experience">
        <SectionHeading eyebrow="06 / EXPERIENCE" title={<>Learning by <em>building.</em></>} note="Internship experience across AI/ML, cloud automation, and web development." effect="flip"/>
        <div className="timeline">{experience.map((item, i) => <motion.article className={`timeline-item${item.role === 'DevOps & Cloud Automation Intern' ? ' devops-highlight' : ''}`} key={`${item.company}-${item.role}`} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <div className="timeline-marker">{String(i + 1).padStart(2, '0')}</div><div className="timeline-main"><div className="timeline-meta"><span>{item.date}</span><span className="tag-outline">{item.mode}</span></div><h3><ScrollRevealText variant="flip">{item.role}</ScrollRevealText></h3><h4><ScrollRevealText variant="slide">{item.company}</ScrollRevealText></h4><ul>{item.points.map(point => <li key={point}><ScrollRevealText variant="blur">{point}</ScrollRevealText></li>)}</ul></div>
        </motion.article>)}</div>
      </section>

      <section className="journey-section section-wrap section-pad" id="journey">
        <SectionHeading eyebrow="07 / ENGINEERING JOURNEY" title={<>A path of <em>curiosity.</em></>} note="A compact timeline built only from the dates and milestones available." effect="rise"/>
        <div className="journey-list">
          {journey.map((item, index) => <motion.article className={`journey-entry${index === journey.length - 1 ? ' current' : ''}`} key={`${item.date}-${item.title}`} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="journey-date">{item.date}</span><span className="journey-marker" aria-hidden="true"/><div className="journey-content"><span>{item.label}</span><h3>{item.title}</h3><p>{item.detail}</p></div>
          </motion.article>)}
        </div>
        <p className="activity-snapshot">Hackathon milestones are listed in the activity section; dates are omitted where they were not provided.</p>
      </section>

      <section className="education section-wrap section-pad" id="education">
        <SectionHeading eyebrow="08 / EDUCATION" title={<>The <em>foundation.</em></>} effect="rise"/>
        <div className="education-grid">
          <motion.article className="education-card primary-education" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}><GraduationCap size={22}/><span className="eyebrow">2023 — 2027</span><h3><ScrollRevealText variant="flip">B.Tech — Computer Science & Engineering</ScrollRevealText></h3><p>Galgotias University · Greater Noida</p><strong>CGPA 8.69</strong></motion.article>
          <motion.article className="education-card" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}><span className="eyebrow">2021</span><h3><ScrollRevealText variant="flip">Class XII — CBSE</ScrollRevealText></h3><p>Scottish Public School</p><strong>83.8%</strong></motion.article>
          <motion.article className="education-card" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}><span className="eyebrow">2019</span><h3><ScrollRevealText variant="flip">Class X — CBSE</ScrollRevealText></h3><p>Scottish Public School</p><strong>90%</strong></motion.article>
        </div>
      </section>

      <section className="achievements section-wrap section-pad" id="achievements">
        <SectionHeading eyebrow="09 / ENGINEERING ACTIVITY" title={<>Beyond building, I <em>keep learning.</em></>} note="A profile snapshot of coding consistency and collaborative milestones." effect="slide"/>
        <p className="activity-snapshot">Figures supplied for this portfolio and not live-synced. See the linked profiles for the latest activity.</p>
        <div className="stats-grid">{achievements.map(([number, label], i) => <motion.div className="stat-card" key={label} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}><span className="stat-index">0{i + 1}</span><strong>{number}</strong><p>{label}</p></motion.div>)}</div>
        <div className="achievement-list">
          {[
            'Qualified for Round 2 of Smart India Hackathon (SIH).',
            'Tech Leader — Flipkart Gridlock Hackathon 2.0; reached the Prefinal Round (Prototype Phase).',
            'Placement Coordinator for CSE.',
            'Selected as AI/ML Engineer and core team member at NODE.'
          ].map((item, i) => <div className="achievement-row" key={i}><Award size={17}/><p><ScrollRevealText variant="rise">{item}</ScrollRevealText></p><span>0{i + 1}</span></div>)}
        </div>
        <div className="activity-links">
          <a href={profile.github} target="_blank" rel="noreferrer"><Github size={15}/>GitHub profile<ArrowUpRight size={13}/></a>
          <a href={profile.codolio} target="_blank" rel="noreferrer"><Code2 size={15}/>Codolio profile<ArrowUpRight size={13}/></a>
        </div>
      </section>

      <section className="certifications section-wrap section-pad" id="certifications">
        <SectionHeading eyebrow="10 / CERTIFICATIONS" title={<>Learning in <em>motion.</em></>} effect="mask"/>
        <div className="cert-list">{certifications.map((cert, i) => <div className="cert-row" key={cert}><span>0{i + 1}</span><p><ScrollRevealText variant="flip">{cert}</ScrollRevealText></p><CheckCircle2 size={17}/></div>)}</div>
      </section>

      <section className="contact section-wrap section-pad" id="contact">
        <div className="contact-panel">
          <div className="contact-copy"><AnimatedText className="section-eyebrow-motion" variant="slide"><span className="eyebrow">11 / RECRUITER & CONTACT</span></AnimatedText><h2><MagneticText className="magnetic-heading"><ScrollRevealText block variant="mask">Have a challenging problem? Let's build something <em>intelligent</em><span className="lime">.</span></ScrollRevealText></MagneticText></h2><p><ScrollRevealText block variant="blur">Interested in an AI Engineer, SDE, Generative AI, backend, or LLM application internship? Share the problem you are working on and let's talk.</ScrollRevealText></p>
            <div className="contact-details"><a href={`mailto:${profile.email}`}><Mail size={17}/>{profile.email}</a><a href={`tel:${profile.phone.replaceAll(' ', '')}`}><Phone size={17}/>{profile.phone}</a><span><MapPin size={17}/>Noida, India</span></div><SocialLinks/>
            <a className="contact-resume-link" href={`mailto:${profile.email}?subject=${encodeURIComponent('Resume request')}`}><ArrowDownRight size={15}/> Request Sana's resume by email</a>
          </div>
          <form className="contact-form" onSubmit={submitContact}>
            <label>Your name<input name="name" placeholder="How should I call you?" required /></label>
            <label>Email address<input type="email" name="email" placeholder="you@example.com" required /></label>
            <label>Subject<input name="subject" placeholder="What's this about?" required /></label>
            <label>Message<textarea name="message" rows="4" placeholder="Tell me a little about it..." required /></label>
            <button className="button button-primary submit-button" type="submit" disabled={sending}>{sending ? 'Sending...' : 'Send message'} <Send size={16}/></button>
            {formState.message && <p className={`form-feedback ${formState.status}`} role="status">{formState.message}</p>}
            {!endpoint && <p className="form-hint">Without a configured form service, submitting opens your email app with the message filled in.</p>}
          </form>
        </div>
      </section>
    </main>

    <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">SB</span><span>SANA BHATT<span className="brand-dot">.</span></span></a><p>Building with curiosity. Shipping with purpose.</p><div className="footer-right"><SocialLinks/><span>© {new Date().getFullYear()} Sana Bhatt</span></div></footer>
  </div>
}

export default App
