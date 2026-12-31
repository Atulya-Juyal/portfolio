import { ExternalLink, Github, Layers } from 'lucide-react';
import { PROJECTS, RAG_SYNTHETIC_CHUNKS } from '../../data/catalog';

export function MyRagCard() {
  const sample = RAG_SYNTHETIC_CHUNKS[1];

  return (
    <>
      <div>
        <div className="card-header-bar">
          <span>PROJECT · {PROJECTS.myrag.year} · WORKSPACE RAG</span>
          <span className="ink-stamp emerald">DEPLOYED · RENDER</span>
        </div>
        <div className="card-redline" />
      </div>

      <div className="card-body">
        <div className="card-head-stack">
          <h1 className="card-title-compact">
            {PROJECTS.myrag.title} — {PROJECTS.myrag.subtitle}
          </h1>
          <div className="tag-row">
            {PROJECTS.myrag.stack.map((item) => (
              <span key={item} className="tag-outline">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="proof-box">
          <div className="proof-head">
            <span>
              <Layers size={12} style={{ verticalAlign: 'middle', marginRight: 5 }} aria-hidden="true" />
              Architecture Flow &amp; Parent-Child Chunking
            </span>
            <span className="synthetic-tag">SYNTHETIC EXAMPLE</span>
          </div>

          <div className="pipeline-strip" aria-label="myRAG architecture flow">
            <span className="pipe-node">pdfplumber</span>
            <span className="pipe-arrow" aria-hidden="true">→</span>
            <span className="pipe-node is-accent">400 / 1800 chunks</span>
            <span className="pipe-arrow" aria-hidden="true">→</span>
            <span className="pipe-node">pgvector</span>
            <span className="pipe-arrow" aria-hidden="true">→</span>
            <span className="pipe-node is-primary">retrieve</span>
            <span className="pipe-arrow" aria-hidden="true">→</span>
            <span className="pipe-node">process</span>
            <span className="pipe-arrow" aria-hidden="true">→</span>
            <span className="pipe-node">fallback</span>
          </div>

          <div className="chunk-excerpt">
            {sample.parentBefore}
            <mark className="chunk-hit">{sample.excerpt}</mark>
            {sample.parentAfter}
          </div>
        </div>

        <ul className="card-bullets">
          {PROJECTS.myrag.bullets.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>

      <div className="card-footer-bar">
        <div className="card-actions">
          <a href={PROJECTS.myrag.liveUrl} target="_blank" rel="noreferrer" className="btn-cobalt">
            <ExternalLink size={14} aria-hidden="true" /> Live Demo
          </a>
          <a href={PROJECTS.myrag.repoUrl} target="_blank" rel="noreferrer" className="btn-ink">
            <Github size={14} aria-hidden="true" /> Repository
          </a>
        </div>
        <span className="rod-hole" aria-hidden="true" />
        <span className="grid-entry-meta">{PROJECTS.myrag.liveLabel}</span>
      </div>
    </>
  );
}
