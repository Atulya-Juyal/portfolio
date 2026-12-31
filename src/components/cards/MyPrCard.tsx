import { ExternalLink, Github, ShieldCheck } from 'lucide-react';
import { PROJECTS, PR_SYNTHETIC_STAGES } from '../../data/catalog';

export function MyPrCard() {
  return (
    <>
      <div>
        <div className="card-header-bar">
          <span>PROJECT · {PROJECTS.mypr.year} · FAN-OUT PR REVIEWER</span>
          <span className="ink-stamp">
            <ShieldCheck size={12} aria-hidden="true" /> 422 FALLBACK READY
          </span>
        </div>
        <div className="card-redline" />
      </div>

      <div className="card-body">
        <div className="card-head-stack">
          <h1 className="card-title-compact">
            {PROJECTS.mypr.title} — {PROJECTS.mypr.subtitle}
          </h1>
          <div className="tag-row">
            {PROJECTS.mypr.stack.map((item) => (
              <span key={item} className="tag-outline">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="proof-box">
          <div className="proof-head">
            <span>LangGraph Fan-Out &amp; Deterministic Diff-Hunk Verifier</span>
            <span className="synthetic-tag">SYNTHETIC SAMPLE</span>
          </div>

          <div className="pipeline-strip" aria-label="myPR fan-out pipeline stages">
            {PR_SYNTHETIC_STAGES.map((st, idx) => (
              <span key={st.id} style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <span className={`pipe-node${st.id === 'verify' ? ' is-accent' : ''}`}>
                  {st.label}
                </span>
                {idx < PR_SYNTHETIC_STAGES.length - 1 && (
                  <span className="pipe-arrow" aria-hidden="true">→</span>
                )}
              </span>
            ))}
          </div>

          <div className="diff-surface" aria-label="Synthetic Python diff verification preview">
            <div className="diff-line">
              <span className="diff-ln">42</span>
              <span>def publish_review(hunk, anchors):</span>
            </div>
            <div className="diff-line is-removed">
              <span className="diff-ln">43</span>
              <span>-  inline_comment(line=912)  # hallucinated anchor</span>
            </div>
            <div className="diff-line is-clamped">
              <span className="diff-ln">43</span>
              <span>✓  clamped/dropped · 422 stale-anchor fallback ready</span>
            </div>
            <div className="diff-line is-added">
              <span className="diff-ln">44</span>
              <span>+  return batch_github_review(deduped, heartbeats=&quot;15s&quot;)</span>
            </div>
          </div>
        </div>

        <ul className="card-bullets">
          {PROJECTS.mypr.bullets.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>

      <div className="card-footer-bar">
        <div className="card-actions">
          <a href={PROJECTS.mypr.liveUrl} target="_blank" rel="noreferrer" className="btn-cobalt">
            <ExternalLink size={14} aria-hidden="true" /> Live Demo
          </a>
          <a href={PROJECTS.mypr.repoUrl} target="_blank" rel="noreferrer" className="btn-ink">
            <Github size={14} aria-hidden="true" /> Repository
          </a>
        </div>
        <span className="rod-hole" aria-hidden="true" />
        <span className="grid-entry-meta">{PROJECTS.mypr.liveLabel}</span>
      </div>
    </>
  );
}
