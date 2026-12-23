import Link from 'next/link'

export default function Masthead() {
  return (
    <header id="home" style={{
      background: 'var(--paper)',
      borderBottom: '3px solid var(--ink)',
      overflow: 'hidden',
      marginTop: '32px',
    }}>
      <div className="masthead-overlap" style={{ position: 'relative', borderBottom: '1px solid var(--rule)', height: 'clamp(500px, 42vw, 660px)', overflow: 'hidden' }}>
        <div className="masthead-textblock" style={{ position: 'relative', zIndex: 2, maxWidth: '54%', height: '100%', padding: 'clamp(32px, 5vw, 64px) 28px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div className="masthead-name" style={{ fontFamily: 'var(--serif)', fontWeight: 700, lineHeight: .9, letterSpacing: '-.03em' }}>
            <span style={{ fontSize: 'clamp(38px, 8.2vw, 92px)', display: 'block', color: 'var(--burg)', textTransform: 'uppercase' }}>Zeineddin</span>
            <span className="masthead-name-line2" style={{ fontSize: 'clamp(32px, 6.6vw, 76px)', display: 'block', fontStyle: 'italic', textAlign: 'right' }}>
              Ahmad Bachtiar
            </span>
          </div>

          <div className="masthead-eyebrow" style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '.12em', color: 'var(--burg)', marginTop: '16px' }}>
            COMPUTER ENGINEERING · ITS SURABAYA
          </div>

          <h1 className="masthead-headline" style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(20px, 2vw, 26px)', fontWeight: 700, lineHeight: 1.3, marginTop: '8px', maxWidth: '480px' }}>
            Business Operations, Data Analysis &amp; Software Development
          </h1>

          <p style={{ fontSize: '15px', fontWeight: 500, color: 'var(--muted)', lineHeight: 1.65, maxWidth: '500px', marginTop: '8px' }}>
            I bring a technical foundation to operational problem-solving, from analysing data and documenting workflows to building web and IoT solutions.
          </p>

          <div className="masthead-btns" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '16px' }}>
            <Link href="/resume" style={{ minHeight: '42px', padding: '10px 18px', fontSize: '10.5px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '.14em', background: 'var(--ink)', color: 'var(--paper)', display: 'inline-flex', alignItems: 'center', gap: '8px', transition: 'background .18s', cursor: 'pointer' }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--burg)'}
              onMouseLeave={e => e.currentTarget.style.background = 'var(--ink)'}
            >
              View CVs <span>→</span>
            </Link>
            <a href="https://github.com/zeineddinbachtiar" target="_blank" rel="noopener noreferrer" style={{ minHeight: '42px', padding: '10px 18px', fontSize: '10.5px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '.14em', background: 'transparent', color: 'var(--ink)', border: '1.5px solid var(--ink)', display: 'inline-flex', alignItems: 'center', gap: '8px', transition: 'all .18s', cursor: 'pointer' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--ink)'; e.currentTarget.style.color = 'var(--paper)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--ink)' }}
            >
              GitHub <span>→</span>
            </a>
          </div>
        </div>

        <div className="masthead-photo" style={{ position: 'absolute', top: 0, right: 0, bottom: 0, width: '46%', zIndex: 1, overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(12,10,7,.05) 2px,rgba(12,10,7,.05) 3px)', pointerEvents: 'none', zIndex: 1 }} />
          <img
            src="/assets/pic_masthead.jpg"
            alt="Zeineddin Ahmad Bachtiar"
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 12%', filter: 'grayscale(1) contrast(1.05)' }}
          />
        </div>
      </div>
    </header>
  )
}
