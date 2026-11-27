import { motion } from 'framer-motion'
import {
  BrainCircuit, Database, Server, FlaskConical, Code2, Cloud, Terminal, Boxes
} from 'lucide-react'

const capabilityCards = [
  {
    title: 'LLM & AI applications',
    icon: BrainCircuit,
    summary: 'Connect model APIs to useful, context-aware application flows.',
    evidence: ['Gemini API', 'Embedding generation', 'Grounded chat', 'Conversation context'],
    familiarity: ['LangChain', 'Prompt design']
  },
  {
    title: 'Retrieval & search systems',
    icon: Database,
    summary: 'Turn long documents into searchable context for downstream answers.',
    evidence: ['PDF text extraction', 'Chunking', 'PostgreSQL + pgvector', 'Cosine retrieval', 'Section-aware re-ranking'],
    familiarity: ['Information retrieval']
  },
  {
    title: 'Backend engineering',
    icon: Server,
    summary: 'Build APIs and data paths that connect frontends, services, and models.',
    evidence: ['Node.js + Express', 'FastAPI', 'REST endpoints', 'PostgreSQL'],
    familiarity: ['SQL', 'API integration']
  },
  {
    title: 'Machine learning',
    icon: FlaskConical,
    summary: 'Build molecular analysis workflows and evaluate model behavior.',
    evidence: ['Scikit-learn Random Forest', 'RDKit', 'Morgan fingerprints', 'Pandas + NumPy'],
    familiarity: ['Model evaluation', 'Cheminformatics']
  }
]

const supportingSkills = [
  { title: 'Programming foundations', icon: Code2, items: ['Python', 'JavaScript', 'C++', 'Java', 'SQL'], label: 'Projects & coursework' },
  { title: 'Frontend', icon: Boxes, items: ['React', 'Vite', 'HTML', 'CSS', 'Responsive UI'], label: 'Project implementation' },
  { title: 'Cloud & delivery', icon: Cloud, items: ['AWS', 'Linux', 'Docker', 'CI/CD'], label: 'Internship exposure' },
  { title: 'Systems foundations', icon: Terminal, items: ['Data structures', 'OOP', 'Operating systems', 'Computer networks', 'Git'], label: 'Academic foundations' }
]

export default function CapabilitySection() {
  return <>
    <section className="capability-section section-wrap section-pad" id="capabilities">
      <div className="section-heading">
        <motion.span className="eyebrow" initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>02 / ENGINEERING CAPABILITIES</motion.span>
        <h2>What I <em>build.</em></h2>
        <p>Capabilities tied to public project code, with familiarity separated from technologies used in implementations.</p>
      </div>
      <div className="capability-grid">
        {capabilityCards.map(({ title, icon: Icon, summary, evidence, familiarity }, index) => <motion.article
          className="capability-card"
          key={title}
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.45, delay: index * 0.06 }}
        >
          <div className="capability-card-top"><span className="capability-icon"><Icon size={20}/></span><span className="capability-index">0{index + 1}</span></div>
          <h3>{title}</h3>
          <p>{summary}</p>
          <div className="capability-list"><span>USED IN PROJECTS</span><div>{evidence.map(item => <span className="capability-chip verified" key={item}>{item}</span>)}</div></div>
          <div className="capability-list familiarity"><span>FAMILIARITY</span><div>{familiarity.map(item => <span className="capability-chip" key={item}>{item}</span>)}</div></div>
        </motion.article>)}
      </div>
    </section>

    <section className="toolkit-section section-wrap" id="skills" aria-labelledby="toolkit-title">
      <div className="section-heading compact-heading">
        <span className="eyebrow">03 / TOOLKIT</span>
        <h2 id="toolkit-title">Tools and <em>foundations.</em></h2>
        <p>Experience level is shown by context rather than implying equal depth across every tool.</p>
      </div>
      <div className="toolkit-grid">
        {supportingSkills.map(({ title, icon: Icon, items, label }) => <article className="toolkit-card" key={title}>
          <div><Icon size={18}/><span>{label}</span></div>
          <h3>{title}</h3>
          <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
        </article>)}
      </div>
    </section>
  </>
}
