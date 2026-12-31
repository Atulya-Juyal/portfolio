import { ShieldAlert, ShieldCheck } from 'lucide-react';
import { NEGD, PII_SYNTHETIC_SAMPLE } from '../../data/catalog';

export function NegdCard() {
  return (
    <>
      <div>
        <div className="card-header-bar">
          <span>INTERNSHIP · {NEGD.period.toUpperCase()}</span>
          <span className="ink-stamp">{NEGD.location.toUpperCase()}</span>
        </div>
        <div className="card-redline" />
      </div>

      <div className="card-body">
        <div>
          <h1 className="card-title-compact">{NEGD.organization}</h1>
          <p className="card-role">{NEGD.role.toUpperCase()}</p>
        </div>

        <div className="proof-box">
          <div className="proof-head">
            <span>Pre-LLM Security Layer — Before &amp; After</span>
            <span className="synthetic-tag">SYNTHETIC INPUT</span>
          </div>

          <div className="pii-compare">
            <div className="pii-panel is-raw">
              <div className="pii-label">
                <ShieldAlert size={13} aria-hidden="true" /> Raw input (blocked)
              </div>
              <div>{PII_SYNTHETIC_SAMPLE.raw}</div>
            </div>
            <div className="pii-panel is-safe">
              <div className="pii-label">
                <ShieldCheck size={13} aria-hidden="true" /> After PII mask + injection filter
              </div>
              <div>{PII_SYNTHETIC_SAMPLE.masked}</div>
            </div>
          </div>
        </div>

        <ul className="card-bullets">
          {NEGD.bullets.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>

      <div className="card-footer-bar">
        <span className="grid-entry-meta">50+ official healthcare guidelines indexed</span>
        <span className="rod-hole" aria-hidden="true" />
        <span className="grid-entry-meta">{NEGD.period}</span>
      </div>
    </>
  );
}
