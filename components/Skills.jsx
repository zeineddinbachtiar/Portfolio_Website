import { useState } from 'react'
import CertModal from './CertModal'

const CORE_ICONS = {
  'Python': <svg viewBox="0 0 20 20" fill="none"><path d="M9.9 2C7.2 2 7.4 3.1 7.4 3.1V5h5.1v.6H5.7S3 5.3 3 8c0 2.7 1.5 2.6 1.5 2.6h.9V8.5S5.3 7 6.8 7h4.3s1.4.02 1.4-1.3V3.5S12.7 2 9.9 2z" fill="var(--burg)"/><path d="M10.1 18c2.7 0 2.5-1.1 2.5-1.1V15H7.5v-.6h6.8s2.7.3 2.7-2.4c0-2.7-1.5-2.6-1.5-2.6h-.9v2.1S14.7 13 13.2 13H8.9s-1.4-.02-1.4 1.3v2.2S7.3 18 10.1 18z" fill="var(--burg)" fillOpacity=".55"/></svg>,
  'SQL': <svg viewBox="0 0 20 20" fill="none"><ellipse cx="10" cy="5.5" rx="6" ry="2.5" fill="var(--burg)"/><path d="M4 5.5v3c0 1.38 2.69 2.5 6 2.5s6-1.12 6-2.5v-3c0 1.38-2.69 2.5-6 2.5S4 6.88 4 5.5z" fill="var(--burg)" fillOpacity=".75"/><path d="M4 8.5v3c0 1.38 2.69 2.5 6 2.5s6-1.12 6-2.5v-3c0 1.38-2.69 2.5-6 2.5S4 9.88 4 8.5z" fill="var(--burg)" fillOpacity=".55"/></svg>,
  'Power BI': <svg viewBox="0 0 20 20" fill="none"><rect x="3" y="10" width="3" height="7" rx="1" fill="var(--burg)" fillOpacity=".6"/><rect x="8" y="6" width="3" height="11" rx="1" fill="var(--burg)" fillOpacity=".8"/><rect x="13" y="3" width="3" height="14" rx="1" fill="var(--burg)"/></svg>,
  'Excel': <svg viewBox="0 0 20 20" fill="none"><rect x="2.5" y="2.5" width="15" height="15" rx="2" stroke="var(--burg)" strokeWidth="1.3"/><path d="M7 6.5l6 7M13 6.5l-6 7" stroke="var(--burg)" strokeWidth="1.4" strokeLinecap="round"/></svg>,
  'DAX': <svg viewBox="0 0 20 20" fill="none"><rect x="2.5" y="2.5" width="15" height="15" rx="2" stroke="var(--burg)" strokeWidth="1.3"/><text x="4.3" y="13.5" fontFamily="monospace" fontSize="7.5" fontWeight="bold" fill="var(--burg)">DAX</text></svg>,
  'Git': <svg viewBox="0 0 20 20" fill="none"><path d="M18.3 9.2l-7.5-7.5a1.1 1.1 0 00-1.5 0L7.5 3.5l2 2A1.3 1.3 0 0111 7.2v4.5a1.3 1.3 0 11-1 1.3 1.3 1.3 0 011-1.3V8.5L9 6.5v7.3a1.3 1.3 0 11-1 0V6l-1.7-1.7a1.1 1.1 0 000 1.5L1.7 10.8a1.1 1.1 0 001.5 1.5l7.5 7.5a1.1 1.1 0 001.5 0l6.1-6.1a1.1 1.1 0 000-1.5z" fill="var(--burg)" fillOpacity=".85"/></svg>,
  'Next.js': <svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8" fill="var(--burg)"/><path d="M7 13.5V6.5l7 9" stroke="var(--paper)" strokeWidth="1.5" strokeLinecap="round"/><path d="M13 6.5v4" stroke="var(--paper)" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  'React': <svg viewBox="0 0 20 20" fill="none"><ellipse cx="10" cy="10" rx="8" ry="3.5" stroke="var(--burg)" strokeWidth="1.2" fill="none"/><ellipse cx="10" cy="10" rx="8" ry="3.5" stroke="var(--burg)" strokeWidth="1.2" fill="none" transform="rotate(60 10 10)"/><ellipse cx="10" cy="10" rx="8" ry="3.5" stroke="var(--burg)" strokeWidth="1.2" fill="none" transform="rotate(120 10 10)"/><circle cx="10" cy="10" r="1.5" fill="var(--burg)"/></svg>,
}
const CORE_SKILLS = ['Python', 'SQL', 'Power BI', 'Excel', 'DAX', 'Git', 'Next.js', 'React']
const SECONDARY_SKILLS = ['Pandas', 'Matplotlib', 'Seaborn', 'Docker', 'MongoDB', 'REST API', 'PyTorch', 'Jupyter', 'Snowflake', 'Generative AI', 'Java', 'JavaScript']
const TOOLS = ['Google Workspace', 'Lark', 'Figma', 'Draw.io', 'Canva', 'Gather', 'Postman', 'Vercel', 'Cloudflare']

const CERTS = [
  { name: 'Career Essentials in Business Analysis',   issuer: 'Microsoft / LinkedIn', year: 'Jun 2026', file: '/certs/CertificateOfCompletion_Career Essentials in Business Analysis by Microsoft and LinkedIn.pdf' },
  { name: 'Career Essentials in Data Analysis',       issuer: 'Microsoft / LinkedIn', year: 'Jun 2026', file: '/certs/CertificateOfCompletion_Career Essentials in Data Analysis by Microsoft and LinkedIn.pdf' },
  { name: 'Career Essentials in Generative AI',       issuer: 'Microsoft / LinkedIn', year: 'Jun 2026', file: '/certs/CertificateOfCompletion_Career Essentials in Generative AI by Microsoft and LinkedIn.pdf' },
  { name: 'Career Essentials in Project Management',  issuer: 'Microsoft / LinkedIn', year: 'Jun 2026', file: '/certs/CertificateOfCompletion_Career Essentials in Project Management by Microsoft and LinkedIn.pdf' },
  { name: 'Career Essentials in Software Development', issuer: 'Microsoft / LinkedIn', year: 'Jun 2026', file: '/certs/CertificateOfCompletion_Career Essentials in Software Development by Microsoft and LinkedIn.pdf' },
  { name: 'Generative AI Professional Certificate',   issuer: 'Snowflake',           year: 'Jun 2026', file: '/certs/CertificateOfCompletion_Generative AI Professional Certificate by Snowflake.pdf' },
  { name: 'Java Foundations Professional Certificate', issuer: 'JetBrains',           year: 'Jun 2026', file: '/certs/CertificateOfCompletion_Java Foundations Professional Certificate by JetBrains.pdf' },
  { name: 'Machine Learning Statistical Foundations', issuer: 'Wolfram Research',    year: 'Jun 2026', file: '/certs/CertificateOfCompletion_Machine Learning Statistical Foundations Professional Certificate by Wolfram Research.pdf' },
  { name: 'Machine Learning with Python',             issuer: 'Anaconda',            year: 'Jun 2026', file: '/certs/CertificateOfCompletion_Machine Learning with Python Professional Certificate by Anaconda.pdf' },
  { name: 'Statistics Foundations',                   issuer: 'Wolfram Research',    year: 'Jun 2026', file: '/certs/CertificateOfCompletion_Statistics Foundations Professional Certificate by Wolfram Research.pdf' },
  { name: 'Data Fundamentals',                        issuer: 'IBM',                 year: 'Apr 2026', file: '/certs/Zeineddin A. Bachtiar - Data Fundamentals IBM.pdf' },
  { name: 'Pandas',                                   issuer: 'Kaggle',              year: 'Oct 2025', file: '/certs/pandas.pdf' },
  { name: 'Python',                                   issuer: 'Kaggle',              year: 'Jul 2025', file: '/certs/python.pdf' },
  { name: 'Advanced SQL',                             issuer: 'Kaggle',              year: 'Jul 2025', file: '/certs/advanced-sql.pdf' },
]

function DotLeaderRow({ left, right, sub, onClick, index }) {
  return (
    <div
      onClick={onClick}
      style={{
        display: 'flex', alignItems: 'baseline', gap: '10px',
        padding: '9px 0', cursor: onClick ? 'pointer' : 'default',
        transition: 'opacity .15s',
      }}
      onMouseEnter={e => onClick && (e.currentTarget.style.opacity = '.6')}
      onMouseLeave={e => onClick && (e.currentTarget.style.opacity = '1')}
    >
      {index != null && (
        <span style={{ fontFamily: 'monospace', fontSize: '11px', fontWeight: 700, color: 'var(--burg)', flexShrink: 0, minWidth: '18px' }}>
          {String(index).padStart(2, '0')}
        </span>
      )}
      <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--ink)', whiteSpace: 'nowrap' }}>{left}</span>
      <span style={{ flex: 1, borderBottom: '1px dotted var(--rule)', marginBottom: '4px' }} />
      <span style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
        <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '.08em', color: 'var(--burg)', fontWeight: 800 }}>{right}</span>
        {sub && <span style={{ fontSize: '12px', color: 'var(--muted)', fontWeight: 300, marginLeft: '8px' }}>{sub}</span>}
      </span>
    </div>
  )
}

export default function Skills() {
  const [activeCert, setActiveCert] = useState(null)
  const [showCareerEssentials, setShowCareerEssentials] = useState(false)

  const CAREER_ESSENTIALS = CERTS.filter(c => c.name.startsWith('Career Essentials'))
  const OTHER_CERTS = CERTS.filter(c => !c.name.startsWith('Career Essentials'))

  return (
    <div id="skills" style={{ padding: '0 24px', borderBottom: '1px solid var(--rule)' }}>

      {/* Section header */}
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

      {/* Stacked — skills on top, certifications below */}
      <div className="skills-grid" style={{ display: 'block', borderBottom: '1px solid var(--rule)' }}>

        {/* Top — skills, all typographic (no chips/icons) */}
        <div className="skills-left" style={{ padding: '24px 0' }}>

          <div style={{ marginBottom: '18px' }}>
            <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '.18em', color: 'var(--burg)', fontWeight: 900, borderBottom: '1px solid var(--rule)', paddingBottom: '5px', marginBottom: '10px' }}>
              Business & Operations
            </div>
            <p style={{ fontSize: '13px', color: 'var(--muted)', fontWeight: 500, lineHeight: 1.8, textAlign: 'justify' }}>
              Process Mapping · SOP Development · Workflow Documentation · Requirements Gathering · Vendor Evaluation · Cross-functional Coordination · Stakeholder Management
            </p>
          </div>

          <div style={{ marginBottom: '18px' }}>
            <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '.18em', color: 'var(--burg)', fontWeight: 900, borderBottom: '1px solid var(--rule)', paddingBottom: '5px', marginBottom: '10px' }}>
              Data & Technical
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '14px' }}>
              {CORE_SKILLS.map((s) => (
                <div key={s} style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '7px',
                  width: '78px', height: '78px', border: '1.5px solid var(--burg)',
                  transition: 'background .18s', cursor: 'default',
                }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(139,26,26,.08)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <div style={{ width: '26px', height: '26px' }}>
                    {CORE_ICONS[s]}
                  </div>
                  <span style={{ fontSize: '9.5px', fontWeight: 800, letterSpacing: '.04em', textTransform: 'uppercase', color: 'var(--ink)', textAlign: 'center' }}>
                    {s}
                  </span>
                </div>
              ))}
            </div>
            <p style={{ fontSize: '13px', color: 'var(--muted)', fontWeight: 500, lineHeight: 1.8, textAlign: 'justify' }}>
              {SECONDARY_SKILLS.join(' · ')}
            </p>
          </div>

          <div>
            <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '.18em', color: 'var(--burg)', fontWeight: 900, borderBottom: '1px solid var(--rule)', paddingBottom: '5px', marginBottom: '10px' }}>
              Tools & Collaboration
            </div>
            <p style={{ fontSize: '13px', color: 'var(--muted)', fontWeight: 500, lineHeight: 1.8, textAlign: 'justify' }}>
              {TOOLS.join(' · ')}
            </p>
          </div>

        </div>

        {/* Divider */}
        <div className="skills-divider" style={{ background: 'var(--rule)', height: '1px', margin: '4px 0' }} />

        {/* Bottom — certifications, dot-leader index style */}
        <div className="skills-certs" style={{ padding: '24px 0' }}>
          <div style={{ fontSize: '11px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '.2em', color: 'var(--burg)', borderBottom: '2px solid var(--ink)', paddingBottom: '6px', marginBottom: '0' }}>
            Certifications
          </div>

          <div style={{ marginTop: '4px' }}>
            <DotLeaderRow
              index={1}
              left={`${CAREER_ESSENTIALS.length}× Career Essentials Certificates ${showCareerEssentials ? '−' : '+'}`}
              right="Microsoft / LinkedIn"
              sub="Jun 2026"
              onClick={() => setShowCareerEssentials(v => !v)}
            />

            {showCareerEssentials && (
              <div style={{ paddingLeft: '28px', borderLeft: '2px solid var(--rule)', marginBottom: '4px' }}>
                {CAREER_ESSENTIALS.map((cert, i) => (
                  <div key={i}
                    onClick={() => setActiveCert(cert)}
                    style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '12px', fontWeight: 500, color: 'var(--muted)', padding: '6px 0', cursor: 'pointer', transition: 'opacity .15s' }}
                    onMouseEnter={e => e.currentTarget.style.opacity = '.6'}
                    onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                  >
                    <span style={{ width: '4px', height: '4px', background: 'var(--muted)', flexShrink: 0 }} />
                    {cert.name.replace('Career Essentials in ', '')}
                  </div>
                ))}
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 32px', maxHeight: '260px', overflowY: 'auto', paddingRight: '6px' }}>
              {OTHER_CERTS.map((cert, i) => (
                <DotLeaderRow key={i} index={i + 2} left={cert.name} right={cert.issuer} sub={cert.year} onClick={() => setActiveCert(cert)} />
              ))}
            </div>
          </div>
        </div>

      </div>
      <CertModal cert={activeCert} onClose={() => setActiveCert(null)} />
    </div>
  )
}