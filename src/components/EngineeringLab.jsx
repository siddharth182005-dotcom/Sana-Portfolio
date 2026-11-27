import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight, Bot, Check, CircleHelp, Database, FileText, FlaskConical,
  Play, Search, Sparkles, Workflow
} from 'lucide-react'

const demoCorpus = [
  {
    id: 'pdf-ingestion',
    title: 'AI Research Copilot · document ingestion',
    source: 'Public repository · PDFProcessor / ChunkingService',
    text: 'Uploaded research papers are parsed into text, divided into manageable chunks, and kept with section information for downstream retrieval.'
  },
  {
    id: 'embeddings',
    title: 'AI Research Copilot · embeddings',
    source: 'Public repository · EmbeddingService',
    text: 'The backend requests text-embedding-004 vectors from Gemini for document chunks and caches embeddings during development.'
  },
  {
    id: 'vector-search',
    title: 'AI Research Copilot · vector retrieval',
    source: 'Public repository · RAGEngine',
    text: 'PostgreSQL with pgvector compares query and chunk embeddings using cosine distance. Candidate passages are re-ranked with section weights before context is assembled.'
  },
  {
    id: 'grounded-chat',
    title: 'AI Research Copilot · grounded responses',
    source: 'Public repository · RAGEngine',
    text: 'Gemini generates a response from retrieved paper passages, with instructions to stay grounded in the context and cite source passages.'
  },
  {
    id: 'egfr-pipeline',
    title: 'EGFR screening · molecular pipeline',
    source: 'Public repository · README / backend',
    text: 'A React interface sends molecular structures to a FastAPI backend. RDKit validates structures and creates Morgan fingerprints used by a Scikit-learn Random Forest model.'
  },
  {
    id: 'egfr-evaluation',
    title: 'EGFR screening · model evaluation',
    source: 'Public repository · model_evaluation.md',
    text: 'The held-out scaffold test reports Random Forest MAE 0.6986 pIC50, RMSE 0.9081, and R-squared 0.5247. Predictions are exploratory estimates, not clinical evidence.'
  }
]

const conceptGroups = [
  { id: 'ingestion', terms: ['document', 'paper', 'pdf', 'upload', 'extract', 'text', 'chunk', 'passage'] },
  { id: 'retrieval', terms: ['search', 'semantic', 'similarity', 'cosine', 'vector', 'pgvector', 'embedding', 'retrieve', 'rank'] },
  { id: 'generation', terms: ['answer', 'response', 'gemini', 'generate', 'context', 'grounded', 'citation', 'chat'] },
  { id: 'molecular', terms: ['molecule', 'molecular', 'compound', 'smiles', 'rdkit', 'fingerprint', 'chemistry', 'egfr'] },
  { id: 'evaluation', terms: ['model', 'random', 'forest', 'machine', 'learning', 'metric', 'mae', 'rmse', 'score', 'scaffold', 'prediction'] },
  { id: 'backend', terms: ['backend', 'server', 'api', 'fastapi', 'node', 'express', 'database', 'postgresql'] }
]

const ignoredTerms = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'does', 'for', 'from', 'how',
  'i', 'in', 'is', 'it', 'of', 'on', 'or', 'the', 'to', 'what', 'which', 'with'
])

const agentSteps = [
  { title: 'User query', detail: 'Capture the request and its context.' },
  { title: 'Intent routing', detail: 'Choose a relevant local project knowledge source.' },
  { title: 'Tool selection', detail: 'Select the curated-document search tool.' },
  { title: 'Tool execution', detail: 'Run the local concept-vector search.' },
  { title: 'Context processing', detail: 'Select a matching excerpt and its source.' },
  { title: 'Structured response', detail: 'Return the excerpt with an explicit citation.' }
]

const ragSteps = [
  { title: 'Document upload', detail: 'Select a curated sample project note; no file is uploaded.' },
  { title: 'Text extraction', detail: 'Use its pre-extracted text from the local demo corpus.' },
  { title: 'Chunking', detail: 'Treat each source excerpt as a retrieval chunk.' },
  { title: 'Embedding generation', detail: 'Create a transparent concept vector in the browser.' },
  { title: 'Vector database', detail: 'Use the small in-memory corpus; no database connection is made.' },
  { title: 'Similarity search', detail: 'Rank chunks with cosine similarity.' },
  { title: 'LLM response', detail: 'Show retrieved context only; no model is called.' }
]

function tokenize(value) {
  return new Set(
    value.toLowerCase().match(/[a-z0-9]+/g)?.filter(term => term.length > 1 && !ignoredTerms.has(term)) ?? []
  )
}

function conceptVector(value) {
  const tokens = tokenize(value)
  const vector = new Map([...tokens].map(term => [`term:${term}`, 1]))

  for (const group of conceptGroups) {
    if (group.terms.some(term => tokens.has(term))) {
      vector.set(`concept:${group.id}`, 1)
      for (const term of group.terms) vector.set(`alias:${term}`, 0.35)
    }
  }

  return vector
}

function cosineSimilarity(left, right) {
  let dotProduct = 0
  let leftMagnitude = 0
  let rightMagnitude = 0

  for (const [key, value] of left) {
    leftMagnitude += value * value
    dotProduct += value * (right.get(key) ?? 0)
  }
  for (const value of right.values()) rightMagnitude += value * value

  if (leftMagnitude === 0 || rightMagnitude === 0) return 0
  return dotProduct / Math.sqrt(leftMagnitude * rightMagnitude)
}

function searchCorpus(query) {
  const queryTerms = tokenize(query)
  const queryVector = conceptVector(query)
  const results = demoCorpus.map(document => {
    const documentTerms = tokenize(document.title + ' ' + document.text)
    const keywordMatches = [...queryTerms].filter(term => documentTerms.has(term)).length
    return {
      ...document,
      keywordScore: queryTerms.size ? keywordMatches / queryTerms.size : 0,
      conceptScore: cosineSimilarity(queryVector, conceptVector(document.title + ' ' + document.text))
    }
  })

  return {
    keyword: [...results].sort((a, b) => b.keywordScore - a.keywordScore),
    concept: [...results].sort((a, b) => b.conceptScore - a.conceptScore)
  }
}

function sequenceClass(index, currentIndex, isRunning) {
  if (index < currentIndex) return 'is-complete'
  if (isRunning && index === currentIndex) return 'is-active'
  return ''
}

function StepList({ steps, currentStep, isRunning }) {
  return <ol className="lab-step-list">
    {steps.map((step, index) => <li className={sequenceClass(index, currentStep, isRunning)} key={step.title}>
      <span className="lab-step-number">{index < currentStep ? <Check size={14}/> : String(index + 1).padStart(2, '0')}</span>
      <span className="lab-step-copy"><strong>{step.title}</strong><small>{step.detail}</small></span>
      {index === currentStep && isRunning && <span className="lab-step-pulse" aria-hidden="true"/>}
    </li>)}
  </ol>
}

function ResultCard({ result, score, label = 'Concept-vector score' }) {
  if (!result) return <p className="lab-empty-result">No matching excerpt yet. Try “paper retrieval”, “EGFR model”, or “document chunks”.</p>
  return <article className="lab-result-card">
    <div className="lab-result-meta"><span>{result.source}</span><b>{label} · {Math.round(score * 100)}%</b></div>
    <h4>{result.title}</h4>
    <p>{result.text}</p>
    <a href={result.id.startsWith('egfr') ? 'https://github.com/bhattsana/EGFR-' : 'https://github.com/bhattsana/AI-Research-Copilot'} target="_blank" rel="noreferrer">
      Open source context <ArrowRight size={14}/>
    </a>
  </article>
}

export default function EngineeringLab() {
  const [activeDemo, setActiveDemo] = useState('agent')
  const [agentQuery, setAgentQuery] = useState('How does the Copilot find relevant paper passages?')
  const [agentStep, setAgentStep] = useState(-1)
  const [agentResult, setAgentResult] = useState(null)
  const [agentTool, setAgentTool] = useState('Curated project search')
  const [searchQuery, setSearchQuery] = useState('How does the Copilot find relevant paper passages?')
  const [submittedQuery, setSubmittedQuery] = useState(searchQuery)
  const [ragQuery, setRagQuery] = useState('How are research paper passages retrieved?')
  const [ragStep, setRagStep] = useState(-1)
  const [ragResults, setRagResults] = useState([])

  const agentRunning = agentStep >= 0 && agentStep < agentSteps.length
  const ragRunning = ragStep >= 0 && ragStep < ragSteps.length
  const searchResults = useMemo(() => searchCorpus(submittedQuery), [submittedQuery])

  useEffect(() => {
    if (!agentRunning) return undefined
    const timer = window.setTimeout(() => setAgentStep(step => step + 1), 520)
    return () => window.clearTimeout(timer)
  }, [agentStep, agentRunning])

  useEffect(() => {
    if (!ragRunning) return undefined
    const timer = window.setTimeout(() => setRagStep(step => step + 1), 470)
    return () => window.clearTimeout(timer)
  }, [ragStep, ragRunning])

  const startAgent = event => {
    event.preventDefault()
    const trimmedQuery = agentQuery.trim()
    if (!trimmedQuery) return

    const matches = searchCorpus(trimmedQuery).concept
    const result = matches.find(item => item.conceptScore > 0) ?? null
    const isMolecularQuery = /egfr|molecul|smiles|chemistry/i.test(trimmedQuery)
    setAgentTool(isMolecularQuery ? 'EGFR project index' : 'Research project index')
    setAgentResult(result)
    setAgentStep(0)
  }

  const startRag = event => {
    event.preventDefault()
    const trimmedQuery = ragQuery.trim()
    if (!trimmedQuery) return
    setRagResults(searchCorpus(trimmedQuery).concept.filter(item => item.conceptScore > 0).slice(0, 2))
    setRagStep(0)
  }

  const submitSearch = event => {
    event.preventDefault()
    if (searchQuery.trim()) setSubmittedQuery(searchQuery.trim())
  }

  const tabs = [
    { id: 'agent', label: 'Agent workflow', icon: Workflow },
    { id: 'search', label: 'Semantic search', icon: Search },
    { id: 'rag', label: 'RAG pipeline', icon: Database }
  ]

  return <section className="engineering-lab section-wrap section-pad mx-auto" id="lab">
    <div className="section-heading">
      <motion.span className="eyebrow" initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>04 / INTERACTIVE ENGINEERING LAB</motion.span>
      <h2>Make the system <em>visible.</em></h2>
      <p>Small, transparent browser demos inspired by the public project repositories—not live AI services or benchmark claims.</p>
    </div>

    <div className="engineering-lab-shell">
      <div className="engineering-lab-topline"><span><i/> LOCAL DEMO ENVIRONMENT</span><span>NO API KEYS · NO USER DATA SENT</span></div>
      <div className="engineering-lab-tabs" role="tablist" aria-label="Engineering demonstrations">
        {tabs.map(({ id, label, icon: Icon }) => <button
          type="button"
          role="tab"
          id={`lab-tab-${id}`}
          aria-selected={activeDemo === id}
          aria-controls={`lab-panel-${id}`}
          className={activeDemo === id ? 'active' : ''}
          key={id}
          onClick={() => setActiveDemo(id)}
        ><Icon size={16}/>{label}</button>)}
      </div>

      <div className="engineering-lab-panel" role="tabpanel" id={`lab-panel-${activeDemo}`} aria-labelledby={`lab-tab-${activeDemo}`}>
        {activeDemo === 'agent' && <div className="lab-demo-layout">
          <div className="lab-demo-intro">
            <span className="lab-demo-index"><Bot size={16}/> DEMO 01 / AGENT WORKFLOW</span>
            <h3>From request to cited result.</h3>
            <p>Submit a question, route it to a local project index, and watch a deterministic tool workflow return a source excerpt.</p>
            <form className="lab-query-form" onSubmit={startAgent}>
              <label htmlFor="agent-query">Sample request</label>
              <div><input id="agent-query" value={agentQuery} onChange={event => setAgentQuery(event.target.value)} disabled={agentRunning} required/><button type="submit" disabled={agentRunning}><Play size={15}/>{agentRunning ? 'Running' : 'Run flow'}</button></div>
            </form>
            <p className="lab-honesty-note"><CircleHelp size={14}/> Deterministic client-side walkthrough; it does not call an LLM or external tool.</p>
          </div>
          <div className="lab-demo-visual">
            <div className="lab-flow-header"><span>AGENT TRACE</span><span>{agentRunning ? 'EXECUTING' : agentStep === agentSteps.length ? 'COMPLETE' : 'READY'}</span></div>
            <StepList steps={agentSteps} currentStep={agentStep} isRunning={agentRunning}/>
            {agentStep === agentSteps.length && <div className="lab-demo-output" aria-live="polite">
              <span><Sparkles size={14}/> TOOL: {agentTool}</span>
              <ResultCard result={agentResult} score={agentResult?.conceptScore ?? 0}/>
            </div>}
            {!agentRunning && agentStep !== agentSteps.length && <p className="lab-flow-prompt">Run the sample to step through the trace.</p>}
          </div>
        </div>}

        {activeDemo === 'search' && <div className="lab-search-layout">
          <div className="lab-demo-intro">
            <span className="lab-demo-index"><Search size={16}/> DEMO 02 / RETRIEVAL PLAYGROUND</span>
            <h3>Search beyond exact words.</h3>
            <p>Compare exact keyword overlap with a small concept-expanded vector search over documented excerpts from the AI Research Copilot and EGFR repositories.</p>
            <form className="lab-query-form" onSubmit={submitSearch}>
              <label htmlFor="semantic-query">Search the sample corpus</label>
              <div><input id="semantic-query" value={searchQuery} onChange={event => setSearchQuery(event.target.value)} placeholder="Try: how are paper passages ranked?" required/><button type="submit"><Search size={15}/>Search</button></div>
            </form>
            <p className="lab-honesty-note"><CircleHelp size={14}/> Transparent concept expansion + cosine similarity; not a trained embedding model.</p>
          </div>
          <div className="lab-search-results" aria-live="polite">
            <div className="lab-flow-header"><span>RETRIEVAL COMPARISON</span><span>{demoCorpus.length} LOCAL EXCERPTS</span></div>
            <div className="lab-comparison">
              <div><span>KEYWORD BASELINE</span><ResultCard result={searchResults.keyword[0]?.keywordScore > 0 ? searchResults.keyword[0] : null} score={searchResults.keyword[0]?.keywordScore ?? 0} label="Query-term overlap"/></div>
              <div><span>CONCEPT-VECTOR RANKING</span><ResultCard result={searchResults.concept[0]?.conceptScore > 0 ? searchResults.concept[0] : null} score={searchResults.concept[0]?.conceptScore ?? 0}/></div>
            </div>
            <p className="lab-dataset-note"><FileText size={14}/> Dataset: six hand-authored excerpts based on the public AI Research Copilot and EGFR repositories. Scores are relative to this tiny corpus, not model accuracy or benchmark performance.</p>
          </div>
        </div>}

        {activeDemo === 'rag' && <div className="lab-demo-layout">
          <div className="lab-demo-intro">
            <span className="lab-demo-index"><FlaskConical size={16}/> DEMO 03 / RAG PIPELINE</span>
            <h3>Follow the path to context.</h3>
            <p>The real Copilot repository contains document, embedding, vector-search and Gemini services. This sample walks those stages locally without connecting to them.</p>
            <form className="lab-query-form" onSubmit={startRag}>
              <label htmlFor="rag-query">Question for the sample notes</label>
              <div><input id="rag-query" value={ragQuery} onChange={event => setRagQuery(event.target.value)} disabled={ragRunning} required/><button type="submit" disabled={ragRunning}><Play size={15}/>{ragRunning ? 'Processing' : 'Run pipeline'}</button></div>
            </form>
            <p className="lab-honesty-note"><CircleHelp size={14}/> The “response” is retrieved context, not generated text. No Gemini or PostgreSQL request is made.</p>
          </div>
          <div className="lab-demo-visual">
            <div className="lab-flow-header"><span>RAG TRACE</span><span>{ragRunning ? 'PROCESSING' : ragStep === ragSteps.length ? 'COMPLETE' : 'READY'}</span></div>
            <StepList steps={ragSteps} currentStep={ragStep} isRunning={ragRunning}/>
            {ragStep === ragSteps.length && <div className="lab-demo-output" aria-live="polite">
              <span><Database size={14}/> RETRIEVED CONTEXT · {ragResults.length} SOURCE{ragResults.length === 1 ? '' : 'S'}</span>
              {ragResults.length ? ragResults.map(result => <ResultCard key={result.id} result={result} score={result.conceptScore}/>) : <p className="lab-empty-result">No matching context found in the local corpus.</p>}
            </div>}
            {!ragRunning && ragStep !== ragSteps.length && <p className="lab-flow-prompt">Run the sample to follow each pipeline stage.</p>}
          </div>
        </div>}
      </div>
      <div className="engineering-lab-footer"><span>ARCHITECTURE REFERENCES</span><a href="https://github.com/bhattsana/AI-Research-Copilot" target="_blank" rel="noreferrer">AI Research Copilot <ArrowRight size={13}/></a><a href="https://github.com/bhattsana/EGFR-" target="_blank" rel="noreferrer">EGFR Molecular Platform <ArrowRight size={13}/></a></div>
    </div>
  </section>
}
