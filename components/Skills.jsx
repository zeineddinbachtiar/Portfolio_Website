import { useState } from 'react'
import {
  SiAdonisjs,
  SiArduino,
  SiC,
  SiCplusplus,
  SiCsharp,
  SiCss3,
  SiDocker,
  SiEspressif,
  SiExpress,
  SiFigma,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiJupyter,
  SiMicrosoftexcel,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPandas,
  SiPostgresql,
  SiPostman,
  SiPowerbi,
  SiPython,
  SiPytorch,
  SiReact,
  SiTailwindcss,
  SiTensorflow,
  SiTypescript,
} from 'react-icons/si'
import { FaDatabase } from 'react-icons/fa'
import CertModal from './CertModal'

const SKILL_ICONS = {
  Python: [SiPython, '#3776AB'],
  SQL: [FaDatabase, '#687078'],
  Pandas: [SiPandas, '#150458'],
  'Power BI': [SiPowerbi, '#C9A800'],
  Excel: [SiMicrosoftexcel, '#217346'],
  Jupyter: [SiJupyter, '#F37626'],
  C: [SiC, '#555555'],
  'C++': [SiCplusplus, '#00599C'],
  'C#': [SiCsharp, '#512BD4'],
  JavaScript: [SiJavascript, '#B89B00'],
  TypeScript: [SiTypescript, '#3178C6'],
  HTML: [SiHtml5, '#E34F26'],
  CSS: [SiCss3, '#1572B6'],
  React: [SiReact, '#2596BE'],
  'Next.js': [SiNextdotjs, '#111111'],
  'Node.js': [SiNodedotjs, '#5FA04E'],
  'Express.js': [SiExpress, '#555555'],
  AdonisJS: [SiAdonisjs, '#5A45FF'],
  'Tailwind CSS': [SiTailwindcss, '#06A6C2'],
  ESP32: [SiEspressif, '#E7352C'],
  'Arduino IDE': [SiArduino, '#00979D'],
  PostgreSQL: [SiPostgresql, '#4169E1'],
  MongoDB: [SiMongodb, '#47A248'],
  Docker: [SiDocker, '#2496ED'],
  Git: [SiGit, '#F05032'],
  Postman: [SiPostman, '#FF6C37'],
  TensorFlow: [SiTensorflow, '#E66A00'],
  PyTorch: [SiPytorch, '#EE4C2C'],
  Figma: [SiFigma, '#F24E1E'],
}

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
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          padding: 0 0 24px;
          border-top: 1px solid var(--rule);
        }
        .skills-category-items {
          display: flex;
          flex-wrap: wrap;
          align-items: flex-start;
          gap: 6px;
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .skills-category-row {
          min-width: 0;
          padding: 14px 18px 16px;
          border-bottom: 1px solid var(--rule);
        }
        .skills-category-row:nth-child(odd) {
          border-right: 1px solid var(--rule);
        }
        .skills-category-row:last-child {
          grid-column: 1 / -1;
          border-right: 0;
        }
        .skills-category-label {
          margin: 0 0 10px;
          color: var(--burg);
          font-size: 11px;
          font-weight: 900;
          letter-spacing: .14em;
          line-height: 1.4;
          text-transform: uppercase;
        }
        .skills-category-item {
          display: flex;
          align-items: center;
          gap: 5px;
          flex: 0 1 auto;
          min-width: 0;
          max-width: 100%;
          padding: 4px 8px;
          border: 1px solid var(--rule);
          color: var(--ink);
          font-size: 12px;
          line-height: 1.4;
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
          .skills-category-grid {
            grid-template-columns: minmax(0, 1fr);
          }
          .skills-category-row,
          .skills-category-row:nth-child(odd) {
            padding: 12px 10px 14px;
            border-right: 0;
          }
          .skills-category-row:last-child {
            grid-column: auto;
          }
          .skills-category-label { margin-bottom: 8px; }
          .skills-category-item {
            padding: 4px 7px;
            font-size: 11px;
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
          {SKILL_CATEGORIES.map(category => (
            <section className="skills-category-row" key={category.name}>
              <h3 className="skills-category-label">{category.name}</h3>
              <ul className="skills-category-items">
                {category.skills.map(skill => {
                  const skillIcon = SKILL_ICONS[skill]
                  const Icon = skillIcon && skillIcon[0]
                  return (
                    <li className="skills-category-item" key={skill}>
                      {Icon && (
                        <Icon
                          aria-hidden="true"
                          focusable="false"
                          size={16}
                          color={skillIcon[1]}
                          style={{ flexShrink: 0 }}
                        />
                      )}
                      <span>{skill}</span>
                    </li>
                  )
                })}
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
