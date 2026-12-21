const EXPERIENCE = [
  {
    period: 'Apr 2026 — Present',
    location: 'Sidoarjo, Indonesia',
    role: 'Freelancer',
    org: 'Independent Projects · Automation, Web & Data',
    points: [
      'Design and develop StockFlow, a full-stack inventory and order management application built with Express 5, TypeScript, and PostgreSQL, covering products, categories, warehouses, inventory, stock movements, customers, and orders',
      'Develop n8n workflow automations and websites based on project requirements',
      'Build Python programs for data cleaning, transformation, and analysis',
      'Develop Python-based audio signal-processing programs',
    ],
  },
  {
    period: 'Dec 2025 — Mar 2026',
    location: 'Batu, Indonesia',
    role: 'Executive Assistant',
    org: 'Turnkey Inside · FinTech & Operations',
    points: [
      'Compared 5 proprietary trading firms across 10+ criteria, including payout rules, profit splits, drawdown limits, penalties, and restricted countries; prepared a ranked recommendation report',
      'Built an Excel daily P/L dashboard consolidating trader results across multiple trading platforms',
      'Documented 10+ operational workflows across 6 process areas and trained operational team members on updated procedures',
      'Evaluated 5+ vendors and tracked milestones across 5+ concurrent projects',
      'Supported operational execution across finance, support, product, and business functions',
    ],
  },
  {
    period: 'Aug 2024 — May 2025',
    location: 'Surabaya, Indonesia',
    role: 'Laboratory Assistant',
    org: 'ITS · Multimedia & IoT Laboratory',
    points: [
      'Facilitated practical sessions for 40+ engineering students per semester in embedded systems, IoT, and machine learning',
      'Guided students through hardware-to-cloud integration during practical projects',
    ],
  },
  {
    period: 'Feb 2024 — Jun 2024',
    location: 'Jakarta, Indonesia',
    role: 'Business Development Intern',
    org: 'PT Satkomindo Mediyasa',
    points: [
      'Conducted market and regulatory research related to IoT and industrial automation',
      'Built a remote monitoring dashboard for 200+ IoT devices deployed across Indonesia',
    ],
  },
]

export default function Experience() {
  return (
    <div id="experience" style={{ padding: '0 24px', borderBottom: '1px solid var(--rule)' }}>

      {/* Section header */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'auto 1fr auto',
        alignItems: 'stretch',
        borderTop: '1px solid var(--ink)',
        borderBottom: '1px solid var(--ink)',
      }}>
        <div style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(28px,4vw,52px)', fontWeight: 700, letterSpacing: '-.025em', lineHeight: 1, padding: '4px 20px 4px 0', borderRight: '1px solid var(--ink)' }}>
          Experience
        </div>
        <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: '2px', justifyContent: 'flex-end', height: '100%' }}>
          <span style={{ fontSize: '13px', color: 'var(--muted)', fontWeight: 500 }}>Professional track record</span>
        </div>
        <div className="exp-header-date" style={{ borderLeft: '1px solid var(--ink)', padding: '0 0 0 20px', fontSize: '12.5px', textTransform: 'uppercase', letterSpacing: '.18em', color: 'var(--muted)', fontWeight: 700, display: 'flex', alignItems: 'center', height: '100%' }}>
          2024 — PRESENT
        </div>
      </div>

      {/* Desktop — zigzag timeline */}
      <div className="exp-zigzag" style={{ position: 'relative' }}>
        <div className="exp-spine" style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', top: 0, bottom: 0, width: '1px', background: 'var(--ink)' }} />

        {EXPERIENCE.map((exp, i) => {
          const isLeft = i % 2 === 0
          return (
            <div key={i} className="exp-row" style={{
              display: 'grid',
              gridTemplateColumns: '1fr 48px 1fr',
              alignItems: 'start',
              padding: '36px 0',
              borderBottom: i < EXPERIENCE.length - 1 ? '1px solid var(--rule)' : 'none',
              position: 'relative',
            }}>
              {isLeft ? (
                <>
                  <div style={{ paddingRight: '36px' }}>
                    <div style={{ fontFamily: 'var(--serif)', fontSize: '18px', fontWeight: 700, lineHeight: 1.1, marginBottom: '3px', letterSpacing: '-.01em', textAlign: 'right' }}>{exp.role}</div>
                    <div style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '.12em', color: 'var(--burg)', fontWeight: 800, marginBottom: '12px', textAlign: 'right' }}>{exp.org}</div>
                    <ul style={{ listStyle: 'none' }}>
                      {exp.points.map((pt, j) => (
                        <li key={j} style={{ fontSize: '14px', color: 'var(--muted)', fontWeight: 500, padding: '3px 0 3px 12px', position: 'relative', lineHeight: 1.6, textAlign: 'left' }}>
                          <span style={{ position: 'absolute', left: '2px', color: 'var(--burg)', fontWeight: 900 }}>·</span>{pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'center', paddingTop: '4px' }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--burg)', border: '2px solid var(--paper)', outline: '1.5px solid var(--burg)', position: 'relative', zIndex: 1 }} />
                  </div>
                  <div style={{ paddingRight: '12px' }}>
                    <div style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '.18em', color: 'var(--burg)', fontWeight: 900, marginBottom: '8px', textAlign: 'left' }}>{exp.period} · {exp.location}</div>
                  </div>
                </>
              ) : (
                <>
                  <div style={{ paddingLeft: '12px', textAlign: 'right' }}>
                    <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '.18em', color: 'var(--burg)', fontWeight: 900, marginBottom: '8px' }}>{exp.period} · {exp.location}</div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'center', paddingTop: '4px' }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--burg)', border: '2px solid var(--paper)', outline: '1.5px solid var(--burg)', position: 'relative', zIndex: 1 }} />
                  </div>
                  <div style={{ paddingLeft: '36px' }}>
                    <div style={{ fontFamily: 'var(--serif)', fontSize: '18px', fontWeight: 700, lineHeight: 1.1, marginBottom: '3px', letterSpacing: '-.01em' }}>{exp.role}</div>
                    <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '.12em', color: 'var(--burg)', fontWeight: 800, marginBottom: '12px' }}>{exp.org}</div>
                    <ul style={{ listStyle: 'none' }}>
                      {exp.points.map((pt, j) => (
                        <li key={j} style={{ fontSize: '14px', color: 'var(--muted)', fontWeight: 500, padding: '3px 0 3px 12px', position: 'relative', lineHeight: 1.6 }}>
                          <span style={{ position: 'absolute', left: '2px', color: 'var(--burg)', fontWeight: 900 }}>·</span>{pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              )}
            </div>
          )
        })}
      </div>

      {/* Mobile — single column list */}
      <div className="exp-mobile">
        {EXPERIENCE.map((exp, i) => (
          <div key={i} style={{
            padding: '24px 0',
            borderBottom: i < EXPERIENCE.length - 1 ? '1px solid var(--rule)' : 'none',
          }}>
            <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '.16em', color: 'var(--burg)', fontWeight: 900, marginBottom: '8px' }}>
              {exp.period} · {exp.location}
            </div>
            <div style={{ fontFamily: 'var(--serif)', fontSize: '18px', fontWeight: 700, lineHeight: 1.1, marginBottom: '3px' }}>{exp.role}</div>
            <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '.12em', color: 'var(--burg)', fontWeight: 800, marginBottom: '12px' }}>{exp.org}</div>
            <ul style={{ listStyle: 'none' }}>
              {exp.points.map((pt, j) => (
                <li key={j} style={{ fontSize: '13px', color: 'var(--muted)', fontWeight: 500, padding: '3px 0 3px 12px', position: 'relative', lineHeight: 1.6 }}>
                  <span style={{ position: 'absolute', left: '2px', color: 'var(--burg)', fontWeight: 900 }}>·</span>{pt}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

    </div>
  )
}