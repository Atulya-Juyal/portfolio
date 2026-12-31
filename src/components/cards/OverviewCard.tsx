import { Check, Copy, Download, Github } from 'lucide-react';
import { PROFILE, type DrawerId } from '../../data/catalog';

interface OverviewCardProps {
  onSelectDrawer: (id: DrawerId) => void;
  onCopyEmail: () => void;
  copied: boolean;
}

export function OverviewCard({ onSelectDrawer, onCopyEmail, copied }: OverviewCardProps) {
  return (
    <>
      <div>
        <div className="card-header-bar">
          <span>CLASS: AI ENGINEERING / {PROFILE.years}</span>
          <span className="ink-stamp">VERIFIED</span>
        </div>
        <div className="card-redline" />
      </div>

      <div className="card-body">
        <div>
          <h1 className="card-title">{PROFILE.name}</h1>
          <p className="card-role">{PROFILE.role.toUpperCase()}</p>
        </div>

        <p className="card-prose">
          Building grounded RAG systems, deterministic pull-request verification pipelines, and
          security-hardened healthcare AI — open any drawer on the left to inspect the full record.
        </p>

        <dl className="overview-ledger">
          <div className="overview-row" onClick={() => onSelectDrawer('credentials')}>
            <dt>Credentials</dt>
            <dd>VIT Bhopal B.Tech CS ’27 (9.13) · DAV Kotdwara (95% / 88.6%) · AWS SAA &amp; AI Practitioner</dd>
          </div>
          <div className="overview-row" onClick={() => onSelectDrawer('myrag')}>
            <dt>Project myRAG</dt>
            <dd>Multi-workspace RAG with pdfplumber 400/1800 chunking, pgvector &amp; LangGraph fallback</dd>
          </div>
          <div className="overview-row" onClick={() => onSelectDrawer('mypr')}>
            <dt>Project myPR</dt>
            <dd>Fan-out PR reviewer with deterministic diff-hunk clamping, 422 fallback &amp; Supabase RLS</dd>
          </div>
          <div className="overview-row" onClick={() => onSelectDrawer('negd')}>
            <dt>Internship</dt>
            <dd>NeGD AI/ML Intern · 50+ healthcare policies with PII masking &amp; injection filtering</dd>
          </div>
        </dl>
      </div>

      <div className="card-footer-bar">
        <div className="card-actions">
          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeFilename}
            className="btn-cobalt"
          >
            <Download size={14} aria-hidden="true" /> Download Resume
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-ink"
          >
            <Github size={14} aria-hidden="true" /> GitHub
          </a>
        </div>
        <span className="rod-hole" aria-hidden="true" />
        <button type="button" className="card-email-copy" onClick={onCopyEmail}>
          {copied ? (
            <>
              <Check size={13} aria-hidden="true" /> Copied email
            </>
          ) : (
            <>
              <Copy size={13} aria-hidden="true" /> {PROFILE.email}
            </>
          )}
        </button>
      </div>
    </>
  );
}
