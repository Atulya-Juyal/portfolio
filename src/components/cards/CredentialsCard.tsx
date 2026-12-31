import { Award, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS, PROFILE, SCHOOLING, SKILLS } from '../../data/catalog';

export function CredentialsCard() {
  return (
    <>
      <div>
        <div className="card-header-bar">
          <span>EDUCATION, AWS &amp; TECHNICAL STACK</span>
          <span className="ink-stamp emerald">VERIFIED RECORD</span>
        </div>
        <div className="card-redline" />
      </div>

      <div className="card-body">
        <h1 className="card-title-compact">Credentials</h1>

        <div className="proof-box">
          <div className="proof-head">
            <span>
              <GraduationCap
                size={13}
                style={{ verticalAlign: 'middle', marginRight: 6 }}
                aria-hidden="true"
              />
              Education
            </span>
            <span>{PROFILE.years}</span>
          </div>

          <div className="edu-primary-row">
            <div>
              <div className="edu-school-main">{PROFILE.institution}</div>
              <div className="edu-program">{PROFILE.program}</div>
            </div>
            <div className="edu-score-main">{PROFILE.cgpa} CGPA</div>
          </div>

          <div className="edu-school-grid">
            {SCHOOLING.map((item) => (
              <div key={item.level} className="edu-school-item">
                <div>
                  <div className="edu-level">{item.level}</div>
                  <div className="edu-school-name">{item.school}</div>
                </div>
                <span className="edu-score-sub">{item.score}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="section-mini-head">
            <Award size={12} style={{ verticalAlign: 'middle', marginRight: 5 }} aria-hidden="true" />
            CERTIFICATIONS
          </div>
          <div className="cert-row">
            {CERTIFICATIONS.map((cert) => (
              <div key={cert.code} className="cert-plate">
                <div>
                  <div className="cert-name">{cert.name}</div>
                  <div className="cert-issuer">{cert.issuer}</div>
                </div>
                <span className="cert-code">{cert.code}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="skill-groups">
          {SKILLS.map((group) => (
            <div key={group.group} className="skill-group">
              <div className="skill-group-title">{group.group.toUpperCase()}</div>
              <div className="skill-items">
                {group.items.map((item) => (
                  <span key={item} className="skill-chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card-footer-bar">
        <span className="grid-entry-meta">B.Tech Computer Science · {PROFILE.cgpa} CGPA</span>
        <span className="rod-hole" aria-hidden="true" />
        <span className="grid-entry-meta">VIT Bhopal · {PROFILE.years}</span>
      </div>
    </>
  );
}
