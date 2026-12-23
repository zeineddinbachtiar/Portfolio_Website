import { useEffect, useRef } from 'react'

export default function CertModal({ cert, onClose }) {
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const previouslyFocusedRef = useRef(null)
  const onCloseRef = useRef(onClose)
  const isOpen = Boolean(cert)
  const isPdf = Boolean(cert?.file && cert.file.toLowerCase().endsWith('.pdf'))

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!isOpen) return undefined

    previouslyFocusedRef.current = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const getFocusableElements = () => {
      const focusableElements = dialogRef.current?.querySelectorAll(
        'a[href], area[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), iframe, object, embed, [contenteditable="true"], [tabindex]:not([tabindex="-1"])'
      )

      return Array.from(focusableElements || []).filter(
        element => element.getClientRects().length > 0
      )
    }

    const handleKeyDown = event => {
      if (event.key === 'Escape') {
        onCloseRef.current()
        return
      }

      if (event.key !== 'Tab') return

      const focusableElements = getFocusableElements()
      if (!focusableElements.length) {
        event.preventDefault()
        dialogRef.current?.focus()
        return
      }

      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]
      const activeElement = document.activeElement

      if (!dialogRef.current?.contains(activeElement)) {
        event.preventDefault()
        ;(event.shiftKey ? lastElement : firstElement).focus()
      } else if (event.shiftKey && activeElement === firstElement) {
        event.preventDefault()
        lastElement.focus()
      } else if (!event.shiftKey && activeElement === lastElement) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    const handleFocusIn = event => {
      if (!dialogRef.current?.contains(event.target)) {
        const focusableElements = getFocusableElements()
        ;(focusableElements[0] || dialogRef.current)?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('focusin', handleFocusIn)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('focusin', handleFocusIn)
      document.body.style.overflow = previousOverflow

      const previouslyFocused = previouslyFocusedRef.current
      if (previouslyFocused && document.contains(previouslyFocused)) {
        previouslyFocused.focus()
      }
    }
  }, [isOpen])

  if (!cert) return null

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 500,
        background: 'rgba(12,10,7,.75)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '16px',
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cert-modal-title"
        tabIndex={-1}
        onClick={e => e.stopPropagation()}
        style={{
          background: '#fff', width: '100%', maxWidth: '1100px',
          height: '92vh', maxHeight: 'calc(100vh - 32px)',
          minWidth: 0, minHeight: 0, display: 'flex', flexDirection: 'column',
          boxShadow: '0 8px 48px rgba(0,0,0,.3)',
          animation: 'certIn .18s ease',
        }}
      >
        <style>{`@keyframes certIn { from { transform:translateY(10px);opacity:0 } to { transform:translateY(0);opacity:1 } }`}</style>

        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 16px', height: '44px',
          borderBottom: '1px solid var(--rule)', background: '#FAFAF8', flexShrink: 0,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0, overflow: 'hidden' }}>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <rect x="2" y="1" width="10" height="14" rx="1" stroke="var(--ink)" strokeWidth="1.2"/>
              <path d="M5 5h6M5 8h6M5 11h4" stroke="var(--ink)" strokeWidth="1" strokeLinecap="round"/>
            </svg>
            <h2 id="cert-modal-title" style={{ fontSize: '12px', fontWeight: 500, color: 'var(--ink)', margin: 0, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{cert.name}</h2>
            <span style={{ fontSize: '11px', color: 'var(--muted)', whiteSpace: 'nowrap' }}>· {cert.issuer}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <a
              href={cert.file || '#'}
              download={cert.file ? cert.file.split('/').pop() : undefined}
              aria-label={`Download certificate: ${cert.name}`}
              style={{
                display: 'flex', alignItems: 'center', gap: '6px',
                padding: '5px 14px', fontSize: '11px', fontWeight: 700,
                textTransform: 'uppercase', letterSpacing: '.08em',
                background: 'var(--ink)', color: 'var(--paper)',
                cursor: 'pointer', border: 'none', fontFamily: 'var(--sans)',
                transition: 'background .15s', textDecoration: 'none',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--burg)'}
              onMouseLeave={e => e.currentTarget.style.background = 'var(--ink)'}
            >
              ↓ Download
            </a>
            <button type="button" ref={closeButtonRef} onClick={onClose} aria-label={`Close certificate preview for ${cert.name}`} style={{
              width: '30px', height: '30px', display: 'flex', alignItems: 'center',
              justifyContent: 'center', background: 'none', border: 'none',
              cursor: 'pointer', fontSize: '18px', color: 'var(--muted)',
              transition: 'color .15s', fontFamily: 'var(--sans)',
            }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--ink)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--muted)'}
            >✕</button>
          </div>
        </div>

        {/* Body — cert preview */}
        <div style={{
          flex: '1 1 auto', minHeight: 0, overflow: isPdf ? 'hidden' : 'auto', background: '#888',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '12px', boxSizing: 'border-box',
        }}>
          {cert.file ? (
            isPdf
              ? <iframe src={cert.file} title={`Certificate preview: ${cert.name}`} style={{ width: '100%', height: '100%', flex: '1 1 auto', minHeight: 0, border: 'none' }} />
              : <img src={cert.file} alt={cert.name} style={{ maxWidth: '100%', maxHeight: '520px', objectFit: 'contain', boxShadow: '0 2px 16px rgba(0,0,0,.3)' }} />
          ) : (
            /* Placeholder — styled certificate card */
            <div style={{
              background: 'var(--paper)', width: '100%', maxWidth: '560px',
              padding: '48px 52px', boxShadow: '0 2px 16px rgba(0,0,0,.25)',
              position: 'relative', overflow: 'hidden',
            }}>
              {/* decorative corner lines */}
              <div style={{ position: 'absolute', top: 12, left: 12, width: 28, height: 28, borderTop: '2px solid var(--burg)', borderLeft: '2px solid var(--burg)' }} />
              <div style={{ position: 'absolute', top: 12, right: 12, width: 28, height: 28, borderTop: '2px solid var(--burg)', borderRight: '2px solid var(--burg)' }} />
              <div style={{ position: 'absolute', bottom: 12, left: 12, width: 28, height: 28, borderBottom: '2px solid var(--burg)', borderLeft: '2px solid var(--burg)' }} />
              <div style={{ position: 'absolute', bottom: 12, right: 12, width: 28, height: 28, borderBottom: '2px solid var(--burg)', borderRight: '2px solid var(--burg)' }} />

              <div style={{ textAlign: 'center', borderBottom: '1px solid var(--rule)', paddingBottom: '20px', marginBottom: '24px' }}>
                <div style={{ fontSize: '8px', textTransform: 'uppercase', letterSpacing: '.22em', color: 'var(--muted)', fontWeight: 900, marginBottom: '8px' }}>
                  Certificate of Completion
                </div>
                <div style={{ fontFamily: 'var(--serif)', fontSize: '11px', color: 'var(--muted)', fontStyle: 'italic' }}>
                  This is to certify that
                </div>
              </div>

              <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                <div style={{ fontFamily: 'var(--serif)', fontSize: '28px', fontWeight: 700, color: 'var(--ink)', letterSpacing: '-.02em', marginBottom: '6px' }}>
                  Zeineddin Ahmad Bachtiar
                </div>
                <div style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: '12px', color: 'var(--muted)' }}>
                  has successfully completed
                </div>
              </div>

              <div style={{ textAlign: 'center', background: 'var(--ink)', color: 'var(--paper)', padding: '14px 24px', marginBottom: '24px' }}>
                <div style={{ fontFamily: 'var(--serif)', fontSize: '20px', fontWeight: 700, letterSpacing: '-.01em' }}>
                  {cert.name}
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                  <div style={{ fontSize: '7.5px', textTransform: 'uppercase', letterSpacing: '.16em', color: 'var(--muted)', fontWeight: 900, marginBottom: '4px' }}>Issued by</div>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: '14px', fontWeight: 700, color: 'var(--ink)' }}>{cert.issuer}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '7.5px', textTransform: 'uppercase', letterSpacing: '.16em', color: 'var(--muted)', fontWeight: 900, marginBottom: '4px' }}>Date</div>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: '14px', fontWeight: 700, color: 'var(--ink)' }}>{cert.year}</div>
                </div>
              </div>

              <div style={{ textAlign: 'center', marginTop: '28px', fontSize: '9px', color: 'var(--muted)', fontStyle: 'italic' }}>
                * Upload file sertifikat ke /public/certs/ untuk menampilkan dokumen asli
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div style={{
          padding: '8px 16px', borderTop: '1px solid var(--rule)',
          background: '#FAFAF8', display: 'flex', justifyContent: 'space-between',
          alignItems: 'center', flexShrink: 0,
        }}>
          <span style={{ fontSize: '11px', color: 'var(--muted)' }}>{cert.issuer} · {cert.year}</span>
          <button type="button" onClick={onClose} aria-label={`Close certificate preview for ${cert.name}`} style={{
            padding: '5px 14px', fontSize: '11px', fontWeight: 700,
            textTransform: 'uppercase', letterSpacing: '.08em',
            background: 'transparent', color: 'var(--ink)',
            border: '1px solid var(--rule)', cursor: 'pointer',
            fontFamily: 'var(--sans)', transition: 'all .15s',
          }}
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--ink)'; e.currentTarget.style.color = 'var(--paper)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--ink)' }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}