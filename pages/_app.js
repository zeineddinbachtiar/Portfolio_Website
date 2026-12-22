import '../styles/globals.css'

export default function App({ Component, pageProps }) {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      {/* eslint-disable-next-line react/no-unknown-property */}
      <style jsx global>{`
        .skip-link {
          position: fixed;
          top: 8px;
          left: 8px;
          z-index: 1000;
          padding: 10px 14px;
          transform: translateY(calc(-100% - 12px));
          background: var(--paper);
          color: var(--ink);
          border: 2px solid var(--burg);
          font: 700 14px var(--sans);
          transition: transform .15s ease;
        }

        .skip-link:focus {
          transform: translateY(0);
        }

        #main-content {
          scroll-margin-top: 60px;
        }

        :focus-visible {
          outline: 3px solid var(--burg);
          outline-offset: 3px;
          box-shadow: 0 0 0 2px var(--paper);
        }

        .dashboard-kpi-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 10px;
          margin-bottom: 18px;
        }

        .dashboard-kpi {
          min-width: 0;
          overflow-wrap: anywhere;
        }

        .dashboard-kpi-value {
          overflow-wrap: anywhere;
          word-break: break-word;
        }

        @media (max-width: 1023px) {
          .dashboard-kpi-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 440px) {
          .dashboard-kpi-grid {
            grid-template-columns: minmax(0, 1fr);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            scroll-behavior: auto !important;
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>
      <Component {...pageProps} />
    </>
  )
}
