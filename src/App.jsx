import { lazy, Suspense, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDownRight, ArrowUpRight, Github, Linkedin, Menu, X, Mail, Phone,
  MapPin, Code2, BrainCircuit, Database, Cloud, ShieldCheck,
  Layers3, Terminal, GraduationCap, Award, Send, CheckCircle2, Sparkles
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

const nav = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Achievements', 'Contact']
const skills = [
  { title: 'Programming', icon: Code2, items: ['C++', 'Python', 'JavaScript (ES6+)'] },
  { title: 'AI & Machine Learning', icon: BrainCircuit, items: ['Generative AI', 'RAG', 'LangChain', 'LLM Integration', 'Prompt Engineering', 'NLP', 'Scikit-learn', 'XGBoost', 'RDKit'] },
  { title: 'Backend Development', icon: Terminal, items: ['Node.js', 'Flask', 'REST APIs', 'API Integration'] },
  { title: 'Frontend Development', icon: Layers3, items: ['React.js', 'HTML5', 'CSS3', 'Responsive Web Design'] },
  { title: 'Databases', icon: Database, items: ['PostgreSQL', 'pgvector', 'MySQL', 'PL/SQL', 'Vector Similarity Search'] },
  { title: 'Cloud & DevOps', icon: Cloud, items: ['AWS EC2', 'AWS S3', 'Load Balancer', 'Auto Scaling', 'CI/CD'] },
  { title: 'Security', icon: ShieldCheck, items: ['JWT Authentication', 'Authorization', 'Secure REST API Design', 'Linux Security Basics', 'Cryptography Basics', 'Network Security'] },
  { title: 'Core Computer Science', icon: GraduationCap, items: ['Data Structures and Algorithms', 'Object-Oriented Programming', 'Operating Systems', 'Computer Networks', 'Git', 'GitHub'] }
]

const projects = [
  {
    number: '01', type: 'GENERATIVE AI · RAG',
    title: 'AI Research Copilot',
    subtitle: 'Research Paper Intelligence Platform',
    description: 'An end-to-end document intelligence workflow that turns research papers into searchable, context-aware answers.',
    details: ['Text extraction, document chunking, embedding generation, and metadata management', 'PostgreSQL + pgvector for vector storage and similarity retrieval', 'Five-stage RAG pipeline using cosine similarity search and Gemini AI'],
    stack: ['Python', 'Node.js', 'PostgreSQL', 'pgvector', 'Gemini AI', 'REST APIs'],
    github: 'https://github.com/bhattsana/AI-Research-Copilot',
    visual: 'copilot'
  },
  {
    number: '02', type: 'AI/ML · COMPUTATIONAL CHEMISTRY',
    title: 'EGFR Inhibitor Screening',
    subtitle: 'AI-Driven Molecular Screening',
    description: 'A molecular screening platform focused on prioritizing potential EGFR inhibitors for early-stage NSCLC drug discovery.',
    details: ['Combined machine learning with computational chemistry workflows', 'Connected model predictions to a Flask backend and React frontend', 'Built an interactive interface for exploring screening results'],
    stack: ['React.js', 'Python', 'Flask', 'Scikit-learn', 'XGBoost', 'RDKit', 'Pandas', 'NumPy'],
    github: 'https://github.com/bhattsana/EGFR-',
    visual: 'molecule'
  }
]

const experience = [
  { role: 'AI/ML Intern', company: 'EduSkills Virtual Internship', date: 'Jul 2025 — Sep 2025', mode: 'REMOTE', points: ['Built and trained machine learning models using Python, NumPy, Pandas, and Scikit-learn.', 'Performed data preprocessing, feature selection, model evaluation, and debugging.', 'Followed structured development and validation cycles.'] },
  { role: 'Web Development Intern', company: 'Cognifyz Technologies', date: 'Internship', mode: 'WEB DEVELOPMENT', points: ['Gained practical experience in frontend development and responsive design.', 'Worked on real-world web development projects.'] }
]

const achievements = [
  ['1,000', 'Problems solved on Codolio'],
  ['900', 'Total submissions'],
  ['300', 'Active coding days'],
  ['1,677', 'LeetCode contest rating'],
  ['137,905', 'Global ranking'],
  ['12', 'Coding badges earned']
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
function SectionHeading({ eyebrow, title, note }) {
  return <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} className="section-heading">
    <span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{note && <p>{note}</p>}
  </motion.div>
}
function SocialLinks() {
  return <div className="socials">
    <a aria-label="LinkedIn" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/></a>
    <a aria-label="GitHub" href={profile.github} target="_blank" rel="noreferrer"><Github size={18}/></a>
    <a aria-label="Codolio" href={profile.codolio} target="_blank" rel="noreferrer"><Code2 size={18}/></a>
  </div>
}
function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [sending, setSending] = useState(false)
  const [formState, setFormState] = useState({ status: 'idle', message: '' })
  const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT

  const submitContact = async (e) => {
    e.preventDefault()
    if (!endpoint) {
      setFormState({ status: 'error', message: 'Contact form is not configured yet. Please email Sana directly or add your Formspree endpoint in the environment variables.' })
      return
    }
    setSending(true)
    setFormState({ status: 'idle', message: '' })
    try {
      const response = await fetch(endpoint, { method: 'POST', body: new FormData(e.currentTarget), headers: { Accept: 'application/json' } })
      if (!response.ok) throw new Error('Submission failed')
      e.currentTarget.reset()
      setFormState({ status: 'success', message: 'Your message was sent successfully. Thank you for reaching out!' })
    } catch {
      setFormState({ status: 'error', message: 'Message could not be sent. Please try again or email Sana directly.' })
    } finally { setSending(false) }
  }

  return <div className="app-shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="topbar">
      <a className="brand" href="#home" aria-label="Sana Bhatt home"><span className="brand-mark">S.</span><span>SANA BHATT<span className="brand-dot">.</span></span></a>
      <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        {nav.map((item, i) => <a key={item} className={i === 0 ? 'active' : ''} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
      </nav>
      <a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={15}/></a>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }} className="availability"><span className="pulse-dot"/> OPEN TO OPPORTUNITIES <span className="availability-line"/></motion.div>
          <motion.p className="hero-intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .15 }}>Hi, I'm <span>Sana Bhatt</span></motion.p>
          <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .25, duration: .8 }}>
            Building <em>intelligent</em><br/>solutions with AI<br/> & technology<span className="lime">.</span>
          </motion.h1>
          <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .45 }}>
            Computer Science undergraduate passionate about AI, machine learning, Generative AI, and building intelligent applications that solve real-world problems.
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .55 }}>
            <a className="button button-primary" href="#projects">Explore projects <ArrowUpRight size={17}/></a>
            <a className="button button-ghost" href={`mailto:${profile.email}?subject=${encodeURIComponent('Resume request')}`}>Request resume <ArrowDownRight size={17}/></a>
          </motion.div>
          <motion.div className="hero-bottom" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .7 }}>
            <SocialLinks/><span className="hero-location"><MapPin size={14}/> Noida, India</span>
          </motion.div>
        </div>
        <motion.div className="hero-art" initial={{ opacity: 0, scale: .92, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: .35, duration: .9 }}>
          <Suspense fallback={<div className="cosmic-scene" aria-hidden="true"><div className="cosmic-stars"/><div className="cosmic-planet"><span/></div><div className="cosmic-horizon"/></div>}>
            <CosmicScene/>
          </Suspense>
          <div className="portrait-backdrop"/>
          <div className="portrait-orbit portrait-orbit-one"><span/></div>
          <div className="portrait-orbit portrait-orbit-two"><span/></div>
          <div className="portrait-frame">
            <img src="/sana-bhatt-portrait.png" alt="Sana Bhatt wearing a black blazer"/>
            <div className="portrait-shade"/>
            <div className="portrait-caption"><span className="portrait-caption-icon"><Sparkles size={15}/></span><span><b>Sana Bhatt</b><small>AI & SOFTWARE DEVELOPER</small></span></div>
          </div>
          <div className="float-card float-card-top"><span className="mini-icon"><BrainCircuit size={15}/></span><span><b>AI / ML</b><small>building what’s next</small></span></div>
          <div className="float-card float-card-bottom"><span className="mini-icon purple"><Code2 size={15}/></span><span><b>Creative engineer</b><small>ideas into impact</small></span></div>
          <div className="art-index">CURIOUS BY NATURE <span>—</span> BUILT WITH PURPOSE</div>
          <div className="art-cross cross-one">+</div><div className="art-cross cross-two">✳</div>
        </motion.div>
        <a href="#about" className="scroll-cue"><span/> SCROLL TO EXPLORE</a>
      </section>

      <section className="about section-wrap section-pad" id="about">
        <SectionHeading eyebrow="01 / ABOUT ME" title={<>Curiosity into<br/><em>capability.</em></>} note="A little about the person behind the projects."/>
        <div className="about-grid">
          <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} className="about-statement"><span className="quote-mark">“</span><p>I enjoy working at the intersection of <strong>intelligent systems</strong> and thoughtful software — turning complex ideas into useful, well-built experiences.</p></motion.div>
          <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} className="about-content">
            <p>I'm a Computer Science and Engineering undergraduate at <strong>Galgotias University</strong>, graduating in 2027, with a current CGPA of <strong>8.69</strong>.</p>
            <p>My interests span Artificial Intelligence, Machine Learning, Generative AI, Retrieval-Augmented Generation, and full-stack development. I like exploring how models, data, and software systems come together to solve practical problems.</p>
            <p>Alongside building projects, I keep strengthening my foundations in data structures, algorithms, and core computer science.</p>
            <div className="about-facts"><div><span>2023 — 2027</span><small>B.Tech · CSE</small></div><div><span>8.69 / 10</span><small>Current CGPA</small></div><div><span>NOIDA, IN</span><small>Based in India</small></div></div>
          </motion.div>
        </div>
      </section>

      <section className="skills section-wrap section-pad" id="skills">
        <SectionHeading eyebrow="02 / TOOLKIT" title={<>Tools for <em>making.</em></>} note="A growing toolkit across software engineering, AI, and infrastructure."/>
        <div className="skills-grid">{skills.map((group, i) => {
          const Icon = group.icon
          return <motion.article className="skill-card" key={group.title} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: i * .04 }}>
            <div className="skill-card-head"><span className="skill-icon"><Icon size={19}/></span><span className="skill-number">0{i + 1}</span></div>
            <h3>{group.title}</h3><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div>
          </motion.article>
        })}</div>
      </section>

      <section className="projects section-wrap section-pad" id="projects">
        <SectionHeading eyebrow="03 / SELECTED WORK" title={<>Ideas made <em>real.</em></>} note="A selection of projects exploring intelligent applications and practical engineering."/>
        <div className="project-list">{projects.map((project, i) => <motion.article className="project-card" key={project.number} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <div className={`project-visual ${project.visual}`}>
            <div className="visual-top"><span>PROJECT / {project.number}</span><span>2025 — 2026</span></div>
            {project.visual === 'copilot' ? <div className="copilot-visual"><div className="doc-stack"><div className="doc doc-back"/><div className="doc doc-front"><span/><span/><span/><span/></div></div><div className="flow-line"/><div className="ai-node"><BrainCircuit size={31}/><small>RAG ENGINE</small></div><div className="answer-node"><span/><span/><span/></div></div> : <div className="molecule-visual"><div className="mol-ring ring-one"/><div className="mol-ring ring-two"/><div className="mol-ring ring-three"/><div className="mol-center">EGFR</div><i/><i/><i/><i/><i/></div>}
            <div className="visual-caption">{project.type}</div>
          </div>
          <div className="project-info"><span className="eyebrow">{project.number} / FEATURED PROJECT</span><h3>{project.title}</h3><h4>{project.subtitle}</h4><p>{project.description}</p>
            <ul>{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
            <div className="project-stack">{project.stack.map(tech => <span key={tech}>{tech}</span>)}</div>
            <a className="text-link" href={project.github} target="_blank" rel="noreferrer">View source code <ArrowUpRight size={16}/></a>
          </div>
        </motion.article>)}</div>
      </section>

      <section className="experience section-wrap section-pad" id="experience">
        <SectionHeading eyebrow="04 / EXPERIENCE" title={<>Learning by <em>building.</em></>} note="Practical experience across machine learning and web development."/>
        <div className="timeline">{experience.map((item, i) => <motion.article className="timeline-item" key={item.company} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <div className="timeline-marker">{String(i + 1).padStart(2, '0')}</div><div className="timeline-main"><div className="timeline-meta"><span>{item.date}</span><span className="tag-outline">{item.mode}</span></div><h3>{item.role}</h3><h4>{item.company}</h4><ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul></div>
        </motion.article>)}</div>
      </section>

      <section className="education section-wrap section-pad">
        <SectionHeading eyebrow="05 / EDUCATION" title={<>The <em>foundation.</em></>} />
        <div className="education-grid">
          <motion.article className="education-card primary-education" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}><GraduationCap size={22}/><span className="eyebrow">2023 — 2027</span><h3>B.Tech — Computer Science & Engineering</h3><p>Galgotias University · Greater Noida</p><strong>CGPA 8.69</strong></motion.article>
          <motion.article className="education-card" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}><span className="eyebrow">2021</span><h3>Class XII — CBSE</h3><p>Scottish Public School</p><strong>83.8%</strong></motion.article>
          <motion.article className="education-card" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}><span className="eyebrow">2019</span><h3>Class X — CBSE</h3><p>Scottish Public School</p><strong>90%</strong></motion.article>
        </div>
      </section>

      <section className="achievements section-wrap section-pad" id="achievements">
        <SectionHeading eyebrow="06 / MILESTONES" title={<>Progress, not <em>perfection.</em></>} note="Consistency in problem-solving, collaboration, and learning."/>
        <div className="stats-grid">{achievements.map(([number, label], i) => <motion.div className="stat-card" key={label} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}><span className="stat-index">0{i + 1}</span><strong>{number}<span>+</span></strong><p>{label}</p></motion.div>)}</div>
        <div className="achievement-list">
          {[
            'Qualified for Round 2 of Smart India Hackathon (SIH).',
            'Tech Leader — Flipkart Gridlock Hackathon 2.0; reached the Prefinal Round (Prototype Phase).',
            'Placement Coordinator for CSE.',
            'Selected as AI/ML Engineer and core team member at NODE.',
            'LeetCode: 1,677 contest rating; global ranking 137,905 across 11 contests.',
            'Maximum coding streak: 300 days; earned 12 badges, including the 200 Days Badge 2026.'
          ].map((item, i) => <div className="achievement-row" key={i}><Award size={17}/><p>{item}</p><span>0{i + 1}</span></div>)}
        </div>
        <a className="text-link" href={profile.codolio} target="_blank" rel="noreferrer">Explore coding profile <ArrowUpRight size={16}/></a>
      </section>

      <section className="certifications section-wrap section-pad">
        <SectionHeading eyebrow="07 / CERTIFICATIONS" title={<>Learning in <em>motion.</em></>} />
        <div className="cert-list">{certifications.map((cert, i) => <div className="cert-row" key={cert}><span>0{i + 1}</span><p>{cert}</p><CheckCircle2 size={17}/></div>)}</div>
      </section>

      <section className="contact section-wrap section-pad" id="contact">
        <div className="contact-panel">
          <div className="contact-copy"><span className="eyebrow">08 / GET IN TOUCH</span><h2>Let's build something <em>intelligent</em> together<span className="lime">.</span></h2><p>Have an exciting project, opportunity, or collaboration in mind? I'd love to connect and explore what we can create together.</p>
            <div className="contact-details"><a href={`mailto:${profile.email}`}><Mail size={17}/>{profile.email}</a><a href={`tel:${profile.phone.replaceAll(' ', '')}`}><Phone size={17}/>{profile.phone}</a><span><MapPin size={17}/>Noida, India</span></div><SocialLinks/>
          </div>
          <form className="contact-form" onSubmit={submitContact}>
            <label>Your name<input name="name" placeholder="How should I call you?" required /></label>
            <label>Email address<input type="email" name="email" placeholder="you@example.com" required /></label>
            <label>Subject<input name="subject" placeholder="What's this about?" required /></label>
            <label>Message<textarea name="message" rows="4" placeholder="Tell me a little about it..." required /></label>
            <button className="button button-primary submit-button" type="submit" disabled={sending}>{sending ? 'Sending...' : 'Send message'} <Send size={16}/></button>
            {formState.message && <p className={`form-feedback ${formState.status}`} role="status">{formState.message}</p>}
            {!endpoint && <p className="form-hint">Form setup required: add a Formspree endpoint to enable message delivery.</p>}
          </form>
        </div>
      </section>
    </main>

    <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">S.</span><span>SANA BHATT<span className="brand-dot">.</span></span></a><p>Building with curiosity. Shipping with purpose.</p><div className="footer-right"><SocialLinks/><span>© {new Date().getFullYear()} Sana Bhatt</span></div></footer>
  </div>
}

export default App
