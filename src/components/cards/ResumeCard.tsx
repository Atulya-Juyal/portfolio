import { Check, Copy, Download, ExternalLink, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../../data/catalog';

interface ResumeCardProps {
  onCopyEmail: () => void;
  copied: boolean;
}

export function ResumeCard({ onCopyEmail, copied }: ResumeCardProps) {
  return (
    <>
      <div>
        <div className="card-header-bar">
          <span>TAKE-AWAY COPY &amp; DIRECT CONTACT</span>
          <span className="ink-stamp">{copied ? 'EMAIL COPIED' : 'PDF READY'}</span>
        </div>
        <div className="card-redline" />
      </div>

      <div className="card-body">
        <div>
          <h1 className="card-title-compact">Resume &amp; Contact</h1>
          <p className="card-prose" style={{ marginTop: 6 }}>
            Open to 2027 full-time AI/ML Engineer and GenAI Software Engineer roles. Download the
            1-page PDF below or reach out directly.
          </p>
        </div>

        <div className="proof-box">
          <div className="proof-head">
            <span>{PROFILE.resumeFilename}</span>
            <span>1 page · PDF</span>
          </div>
          <p className="stage-note">
            VIT Bhopal CS ’27 (9.13 CGPA), DAV Public School Kotdwara (Class X 95%, Class XII
            88.6%), NeGD internship, <strong>myRAG</strong>, <strong>myPR</strong>, and both AWS
            certifications.
          </p>
          <div className="card-actions" style={{ marginTop: 4 }}>
            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFilename}
              className="btn-cobalt"
            >
              <Download size={14} aria-hidden="true" /> Download Resume PDF
            </a>
            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noreferrer"
              className="card-text-link"
            >
              Open in browser <ExternalLink size={12} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="contact-ledger">
          <button type="button" className="contact-row" onClick={onCopyEmail}>
            <span className="contact-key">
              <Mail size={14} aria-hidden="true" /> Email
            </span>
            <span className="contact-val">
              {PROFILE.email}{' '}
              {copied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
            </span>
          </button>

          <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" className="contact-row">
            <span className="contact-key">
              <Linkedin size={14} aria-hidden="true" /> LinkedIn
            </span>
            <span className="contact-val">
              {PROFILE.linkedinLabel} <ExternalLink size={13} aria-hidden="true" />
            </span>
          </a>

          <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" className="contact-row">
            <span className="contact-key">
              <Github size={14} aria-hidden="true" /> GitHub
            </span>
            <span className="contact-val">
              {PROFILE.githubLabel} <ExternalLink size={13} aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>

      <div className="card-footer-bar">
        <span className="grid-entry-meta">Atulya Juyal · AI Engineer</span>
        <span className="rod-hole" aria-hidden="true" />
        <span className="grid-entry-meta">2027 full-time roles</span>
      </div>
    </>
  );
}
