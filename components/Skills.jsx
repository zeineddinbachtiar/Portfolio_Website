import { useState } from 'react'
import CertModal from './CertModal'

const SKILL_CATEGORIES = [
  {
    name: 'Business & Operations',
    skills: [
      'Process Mapping',
      'SOP Development',
      'Workflow Documentation',
      'Requirements Gathering',
      'Vendor Evaluation',
      'Cross-functional Coordination',
      'Stakeholder Management',
    ],
  },
  {
    name: 'Data & Analytics',
    skills: ['Python', 'SQL', 'Pandas', 'Power BI', 'Excel', 'DAX', 'Matplotlib', 'Seaborn', 'Jupyter'],
  },
  {
    name: 'Software & Web Development',
    skills: [
      'C',
      'C++',
      'C#',
      'JavaScript',
      'TypeScript',
      'HTML',
      'CSS',
      'React',
      'Next.js',
      'Node.js',
      'Express.js',
      'AdonisJS',
      'Tailwind CSS',
      'REST API',
    ],
  },
  {
    name: 'Embedded Systems & IoT',
    skills: [
      'Embedded Systems',
      'Internet of Things (IoT)',
      'ESP32',
      'Arduino IDE',
      'PlatformIO',
      'Omron Sensors',
      'AD8232',
    ],
  },
  {
    name: 'Database, ML & Development Tools',
    skills: ['PostgreSQL', 'MongoDB', 'Docker', 'Git', 'Postman', 'TensorFlow', 'PyTorch', 'Figma', 'n8n'],
  },
]

const CERTS = [
  { name: 'Career Essentials in Business Analysis', issuer: 'Microsoft / LinkedIn', year: 'Jun 2026', file: '/certs/CertificateOfCompletion_Career Essentials in Business Analysis by Microsoft and LinkedIn.pdf' },
  { name: 'Career Essentials in Data Analysis', issuer: 'Microsoft / LinkedIn', year: 'Jun 2026', file: '/certs/CertificateOfCompletion_Career Essentials in Data Analysis by Microsoft and LinkedIn.pdf' },
  { name: 'Career Essentials in Generative AI', issuer: 'Microsoft / LinkedIn', year: 'Jun 2026', file: '/certs/CertificateOfCompletion_Career Essentials in Generative AI by Microsoft and LinkedIn.pdf' },
  { name: 'Career Essentials in Project Management', issuer: 'Microsoft / LinkedIn', year: 'Jun 2026', file: '/certs/CertificateOfCompletion_Career Essentials in Project Management by Microsoft and LinkedIn.pdf' },
  { name: 'Career Essentials in Software Development', issuer: 'Microsoft / LinkedIn', year: 'Jun 2026', file: '/certs/CertificateOfCompletion_Career Essentials in Software Development by Microsoft and LinkedIn.pdf' },
  { name: 'Generative AI Professional Certificate', issuer: 'Snowflake', year: 'Jun 2026', file: '/certs/CertificateOfCompletion_Generative AI Professional Certificate by Snowflake.pdf' },
  { name: 'Java Foundations Professional Certificate', issuer: 'JetBrains', year: 'Jun 2026', file: '/certs/CertificateOfCompletion_Java Foundations Professional Certificate by JetBrains.pdf' },
  { name: 'Machine Learning Statistical Foundations', issuer: 'Wolfram Research', year: 'Jun 2026', file: '/certs/CertificateOfCompletion_Machine Learning Statistical Foundations Professional Certificate by Wolfram Research.pdf' },
  { name: 'Machine Learning with Python', issuer: 'Anaconda', year: 'Jun 2026', file: '/certs/CertificateOfCompletion_Machine Learning with Python Professional Certificate by Anaconda.pdf' },
  { name: 'Statistics Foundations', issuer: 'Wolfram Research', year: 'Jun 2026', file: '/certs/CertificateOfCompletion_Statistics Foundations Professional Certificate by Wolfram Research.pdf' },
  { name: 'Data Fundamentals', issuer: 'IBM', year: 'Apr 2026', file: '/certs/Zeineddin A. Bachtiar - Data Fundamentals IBM.pdf' },
]

const CAREER_ESSENTIALS = CERTS.filter(cert => cert.name.startsWith('Career Essentials'))
const OTHER_CERTS = CERTS.filter(cert => !cert.name.startsWith('Career Essentials'))

function DotLeaderRow({ left, right, sub, onClick, index, ...buttonProps }) {
  const rowClassName = `skills-cert-row${index == null ? ' skills-cert-nested' : ''}`
  const content = (
    <>
      {index != null && (
        <span className="skills-cert-index">
          {String(index).padStart(2, '0')}
        </span>
      )}
      <span className="skills-cert-name">{left}</span>
      <span className="skills-cert-leader" aria-hidden="true" />
      <span className="skills-cert-meta">
        <span className="skills-cert-issuer">{right}</span>
        {sub && <span className="skills-cert-date">{sub}</span>}
      </span>
    </>
  )

  if (!onClick) {
    return <div className={rowClassName}>{content}</div>
  }

  return (
    <button className={`${rowClassName} skills-cert-button`} type="button" onClick={onClick} {...buttonProps}>
      {content}
    </button>
  )
}

export default function Skills() {
  const [activeCert, setActiveCert] = useState(null)
  const [showCareerEssentials, setShowCareerEssentials] = useState(false)

  return (
    <section id="skills" style={{ padding: '0 24px', borderBottom: '1px solid var(--rule)' }}>
      <style>{`
        .skills-category-grid {
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding: 4px 0 24px;
        }
        .skills-category-items {
          display: flex;
          flex-wrap: wrap;
          align-items: stretch;
          gap: 8px;
          list-style: none;
          padding: 12px 18px 14px 70px;
        }
        .skills-category-row {
          min-width: 0;
          border: 1px solid var(--rule);
          border-top: 2px solid var(--ink);
        }
        .skills-category-label {
          display: grid;
          grid-template-columns: 40px minmax(0, 1fr) auto;
          align-items: baseline;
          gap: 12px;
          min-width: 0;
          padding: 12px 18px 14px;
          border-bottom: 1px solid var(--rule);
        }
        .skills-category-number {
          color: var(--burg);
          font: 400 27px/1 var(--serif);
          letter-spacing: -.04em;
          white-space: nowrap;
        }
        .skills-category-title {
          margin: 0;
          color: var(--ink);
          font: 700 21px/1.2 var(--serif);
          letter-spacing: -.02em;
        }
        .skills-category-count {
          color: var(--muted);
          font-size: 10px;
          line-height: 1.4;
          letter-spacing: .04em;
          text-align: right;
          white-space: nowrap;
        }
        .skills-category-item {
          display: flex;
          align-items: baseline;
          flex: 0 1 auto;
          min-width: 0;
          max-width: 100%;
          min-height: 44px;
          padding: 9px 12px;
          border: 1px solid color-mix(in srgb, var(--rule) 65%, transparent);
          color: var(--ink);
          font-size: 14px;
          line-height: 1.45;
          overflow-wrap: anywhere;
        }
        .skills-cert-row {
          display: grid;
          grid-template-columns: 22px minmax(0, auto) minmax(12px, 1fr) minmax(110px, auto);
          align-items: center;
          gap: 10px;
          width: 100%;
          padding: 10px 0;
          border: 0;
          border-bottom: 1px solid var(--rule);
          background: transparent;
          color: var(--ink);
          font: inherit;
          text-align: left;
        }
        .skills-cert-nested {
          grid-template-columns: minmax(0, auto) minmax(12px, 1fr) minmax(110px, auto);
        }
        .skills-cert-button {
          cursor: pointer;
          transition: color .15s, background .15s;
        }
        .skills-cert-button:hover,
        .skills-cert-button:focus-visible {
          color: var(--burg);
        }
        .skills-cert-button:focus-visible {
          outline: 2px solid var(--burg);
          outline-offset: 2px;
        }
        .skills-cert-index {
          color: var(--burg);
          font: 700 11px monospace;
        }
        .skills-cert-name {
          min-width: 0;
          font-size: 13px;
          font-weight: 600;
          line-height: 1.45;
          overflow-wrap: anywhere;
        }
        .skills-cert-leader {
          align-self: center;
          border-bottom: 1px dotted var(--rule);
        }
        .skills-cert-meta {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 3px;
          text-align: right;
        }
        .skills-cert-issuer {
          color: var(--burg);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .06em;
          line-height: 1.4;
          text-transform: uppercase;
          overflow-wrap: anywhere;
        }
        .skills-cert-date {
          color: var(--muted);
          font-size: 11px;
          line-height: 1.3;
        }
        .skills-career-list {
          margin: 0 0 4px 28px;
          padding-left: 14px;
          border-left: 2px solid var(--rule);
        }
        @media (max-width: 767px) {
          .skills-category-items { gap: 6px; padding: 10px 10px 12px 54px; }
          .skills-category-label {
            grid-template-columns: 34px minmax(0, 1fr) auto;
            gap: 8px;
            padding: 11px 12px 13px;
          }
          .skills-category-number { font-size: 23px; }
          .skills-category-title { font-size: 19px; }
          .skills-category-count { font-size: 10px; }
          .skills-category-item {
            min-height: 42px;
            padding: 8px 10px;
            font-size: 13px;
          }
        }
        @media (max-width: 520px) {
          .skills-cert-row {
            grid-template-columns: 22px minmax(0, 1fr) minmax(86px, auto);
            gap: 8px;
          }
          .skills-cert-nested {
            grid-template-columns: minmax(0, 1fr) minmax(86px, auto);
          }
          .skills-cert-leader { display: none; }
          .skills-cert-name { font-size: 12px; }
          .skills-cert-issuer { font-size: 9px; }
        }
      `}</style>

      <div style={{
        display: 'grid', gridTemplateColumns: 'auto 1fr auto',
        alignItems: 'stretch',
        borderTop: '1px solid var(--ink)',
        borderBottom: '1px solid var(--ink)',
      }}>
        <div style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(28px,4vw,52px)', fontWeight: 700, letterSpacing: '-.025em', lineHeight: 1, padding: '4px 20px 4px 0', borderRight: '1px solid var(--ink)' }}>
          Skills
        </div>
        <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: '2px', justifyContent: 'flex-end', height: '100%' }}>
          <span style={{ fontSize: '13px', color: 'var(--muted)', fontWeight: 500 }}>Competencies & certifications</span>
        </div>
        <div className="skills-header-date" style={{ borderLeft: '1px solid var(--ink)', padding: '0 0 0 20px', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '.18em', color: 'var(--muted)', fontWeight: 700, display: 'flex', alignItems: 'center', height: '100%' }}>
          2024 — 2026
        </div>
      </div>

      <div style={{ borderBottom: '1px solid var(--rule)' }}>
        <div className="skills-category-grid">
          {SKILL_CATEGORIES.map((category, index) => (
            <section className="skills-category-row" key={category.name}>
              <div className="skills-category-label">
                <span className="skills-category-number">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="skills-category-title">{category.name}</h3>
                <span className="skills-category-count">{category.skills.length} skills</span>
              </div>
              <ul className="skills-category-items">
                {category.skills.map(skill => (
                  <li className="skills-category-item" key={skill}>
                    {skill}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div className="skills-certs" style={{ padding: '0 0 24px' }}>
          <h3 style={{
            borderBottom: '2px solid var(--ink)',
            color: 'var(--burg)',
            fontSize: '11px',
            fontWeight: 900,
            letterSpacing: '.2em',
            paddingBottom: '6px',
            textTransform: 'uppercase',
          }}>
            Certifications
          </h3>

          <div style={{ marginTop: '4px' }}>
            <DotLeaderRow
              index={1}
              left={`${CAREER_ESSENTIALS.length}× Career Essentials Certificates`}
              right="Microsoft / LinkedIn"
              sub="Jun 2026"
              onClick={() => setShowCareerEssentials(value => !value)}
              aria-expanded={showCareerEssentials}
              aria-controls="career-essentials-certificates"
            />

            <div className="skills-career-list" id="career-essentials-certificates" hidden={!showCareerEssentials}>
              {CAREER_ESSENTIALS.map(cert => (
                <DotLeaderRow
                  key={cert.name}
                  left={cert.name.replace('Career Essentials in ', '')}
                  right={cert.issuer}
                  sub={cert.year}
                  onClick={() => setActiveCert(cert)}
                />
              ))}
            </div>

            {OTHER_CERTS.map((cert, index) => (
              <DotLeaderRow
                key={cert.name}
                index={index + 2}
                left={cert.name}
                right={cert.issuer}
                sub={cert.year}
                onClick={() => setActiveCert(cert)}
              />
            ))}
          </div>
        </div>
      </div>
      <CertModal cert={activeCert} onClose={() => setActiveCert(null)} />
    </section>
  )
}
