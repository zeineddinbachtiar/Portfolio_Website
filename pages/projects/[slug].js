import { useState } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import Navbar from '../../components/Navbar'

const DASHBOARD_MAP = {
  'ev-market-dashboard':         dynamic(() => import('../../components/dashboard/EVDashboard'),         { ssr:false }),
  'ecommerce-delivery-analysis': dynamic(() => import('../../components/dashboard/EcommerceDashboard'),  { ssr:false }),
}

const DASHBOARD_TABS = {
  'ev-market-dashboard':         ['Executive Summary', 'Sales Trend', 'Brand Performance'],
  'ecommerce-delivery-analysis': ['Overview', 'Regional Risk', 'Satisfaction'],
}

const PROJECTS = [
  {
    slug: 'stockflow',
    cat: 'Full-Stack Engineering',
    date: '2026',
    title: 'StockFlow — Inventory & Order Management System',
    github: 'https://github.com/zeineddinbachtiar/Stockflow',
    live: 'https://stockflow-management.vercel.app',
    apiDocs: 'https://stockflow-api-ruby.vercel.app/api/v1/docs',
    overview: 'StockFlow is a full-stack inventory and order management application developed as a freelance software project. It brings product and category management, multi-warehouse inventory, stock movement history, customer records, and sales order workflows into one system. The application combines a React frontend with an Express 5 REST API and PostgreSQL persistence.',
    tools: ['React 19', 'TypeScript', 'Vite', 'Express 5', 'PostgreSQL 18', 'TanStack Query', 'Zod', 'JWT / RBAC', 'Docker'],
    metric: null,
    images: [
      '/assets/projects/stockflow_inventory.png',
      '/assets/projects/stockflow_movement.png',
      '/assets/projects/stockflow_dashboard.png',
    ],
    sections: [
      {
        heading: 'Inventory Model & Warehouse Operations',
        body: [
          'StockFlow maintains inventory balances at the product–warehouse level, allowing the same product to be tracked independently across multiple warehouses. Product and category records serve as master data, while inventory records maintain the corresponding stock quantities.',
          'The Inventory Explorer brings these records into a unified view, with filters for warehouse, category, product, SKU/name search, and low-stock status.',
        ],
      },
      {
        heading: 'Inventory Transactions & Audit Trail',
        body: [
          'Stock receipts, issues, and adjustments update inventory balances together with their corresponding movement records within a database transaction. Both changes are committed as a single operation, preventing inventory updates from being recorded without an accompanying audit entry.',
          'Stock validation prevents negative balances, while concurrent issue handling protects against overselling. Stock movement records are append-only and preserve the history of inventory operations.',
        ],
      },
      {
        heading: 'Order Lifecycle & Stock Control',
        body: [
          'StockFlow implements a three-state order workflow: DRAFT, CONFIRMED, and CANCELLED. Draft creation and updates do not deduct inventory. Confirmation triggers an atomic stock deduction, while cancellation of a confirmed order restores the previously deducted quantity. Cancelled orders cannot be modified or cancelled again.',
          'Item prices are determined by the server and stored when an order is created or updated. Confirmation uses the stored order-item prices rather than recalculating them from current product prices.',
        ],
      },
      {
        heading: 'System Architecture & Quality Assurance',
        body: [
          'The backend uses a layered Express 5 and TypeScript architecture, separating routes, controllers, services, repositories, validators, and middleware. PostgreSQL 18 handles persistence, while Zod provides request validation and JWT-based authentication enforces role-based access for ADMIN, WAREHOUSE_STAFF, and SALES_STAFF.',
          'The frontend is built with React 19, TypeScript, Vite, and TanStack Query, with feature-oriented API modules and reusable UI components.',
          'Verification includes backend integration tests, frontend tests, and a Playwright full-stack smoke workflow covering the ADMIN order lifecycle. The current E2E coverage is limited to this workflow and does not represent a complete role-based test matrix.',
        ],
      },
    ],
  },
  {
    slug: 'ecommerce-delivery-analysis',
    cat: 'Data Diagnostics',
    date: 'Apr 2026',
    title: 'E-Commerce Delivery & Satisfaction Analysis',
    github: 'https://github.com/zeineddinbachtiar/ecommerce-delivery-analysis',
    overview: 'A descriptive analysis of 113,314 joined order-item records from Brazil\'s Olist marketplace across 27 states and 71 product categories. The original source dataset contains 99,441 orders; the joined dataset contains 98,666 unique order_id values.',
    tools: ['Python', 'Pandas', 'Matplotlib', 'Seaborn', 'Power BI', 'DAX'],
    metric: 'Alagoas: 23.93% order-level late-delivery rate vs 8.11% national average (about 3.0×).',
    images: ['/assets/projects/commerce_1.png', '/assets/projects/commerce_2.png'],
    imageCaptions: ['Delay Deep Dive', 'Geographic Analysis'],
    sections: [
      { heading: 'Problem Statement', body: 'The analysis examines how order delivery timing relates to review satisfaction and how order-level late-delivery rates differ across Brazilian states. It describes patterns and associations and does not establish their causes.' },
      { heading: 'Methodology', body: 'The source dataset contains 99,441 orders, and the joined dataset contains 113,314 order-item records. Delivery performance is calculated at order level, using only the 96,476 orders with both actual and estimated delivery dates as the denominator; 7,827 of those orders were late. Product-category counts are item-level, not unique-order counts. For orders with multiple review records, review scores were first averaged by `order_id`. The resulting order-level scores were then grouped by delivery-delay category. Review satisfaction is summarized by order delivery-delay bucket: on-time 4.294/5, 1–2 days 3.917/5, 3–5 days 2.809/5, 6–7 days 2.008/5, and 8+ days 1.730/5.' },
      { heading: 'Key Findings', body: 'The national order-level late-delivery rate was 8.11%, while Alagoas recorded 23.93% (about 3.0× the national rate). Average order review scores declined from 4.294/5 for on-time orders to 1.730/5 for orders delayed 8+ days, an approximately 59.71% reduction. These findings identify regional differences and an association between delivery delay and review score, but do not establish the causes of regional differences or prove causation.' },
      { heading: 'Recommendations', body: 'Analytical recommendations include regional warehouse expansion with a below-10% late-rate target, seller performance scorecards, proactive notifications for at-risk orders, heavy-item delivery SLAs, and monthly regional delivery dashboards. These are proposed actions, not implemented outcomes.' },
    ],
  },
  {
    slug: 'ev-market-dashboard',
    cat: 'Market Intelligence',
    date: 'Apr 2026',
    title: 'Electric Vehicle Market Analysis & Dashboard',
    github: 'https://github.com/zeineddinbachtiar/EV_Market_Dashboard',
    overview: 'A market analysis of country-level EV adoption in France, India, the Netherlands, and the United Kingdom from 2019 to 2023. A separate brand dataset records BYD, Tesla, and VW sales in China, Norway, Germany, and the United States; these brand records cover different markets from the country-level analysis.',
    tools: ['Python', 'Pandas', 'Power BI', 'DAX'],
    metric: 'India recorded a 120.99% CAGR and 4.70% market share in the country-level dataset.',
    images: ['/assets/projects/ev_market_1.png', '/assets/projects/ev_market_02.png'],
    imageCaptions: ['Executive Summary', 'Market Intelligence'],
    sections: [
      { heading: 'Scope & Data', body: 'The country-level EV adoption dataset covers France, India, the Netherlands, and the United Kingdom from 2019 to 2023. A separate brand dataset contains records for China, Norway, Germany, and the United States; it is not the same four-country dataset. Python and Pandas were used for analysis, with Power BI and DAX for the dashboard.' },
      { heading: 'Key Findings', body: 'India recorded a 120.99% CAGR while accounting for 4.70% of the country-level dataset\'s market share. Selected-market brand records include BYD China (12,695,472), Tesla China (1,703,580), Tesla USA (4,287,156), and VW Germany (559,893). Brand-market coverage differs by country and period, so these figures are not directly comparable global totals.' },
      { heading: 'Dashboard Pages', body: 'The Power BI report presents an Executive Summary, Sales Trend Analysis, Market Intelligence, and Brand Performance. Country-level market analysis is distinct from the separate brand comparison dataset.' },
    ],
  },
  {
    slug: 'iot-machine-monitoring',
    cat: 'IoT Engineering',
    date: 'Feb – May 2025',
    title: 'IoT Machine Life Monitoring System (Thesis)',
    sourceLinks: [
      { label: 'Frontend Source', href: 'https://github.com/zeineddinbachtiar/Dashboard_Monitoring_Frontend' },
      { label: 'Backend Source', href: 'https://github.com/zeineddinbachtiar/Dashboard_Monitoring_Backend' },
    ],
    overview: 'A lathe-machine monitoring system that uses an ESP32 microcontroller and Omron E3Z-D61 sensor to count shaft revolutions. Machine readings are sent over Wi-Fi via WebSocket to a Next.js / React dashboard backed by an Express.js backend and MongoDB.',
    tools: ['ESP32', 'Omron E3Z-D61', 'WebSocket', 'Wi-Fi', 'Next.js', 'React', 'Express.js', 'MongoDB'],
    metric: null,
    images: ['/assets/projects/thesis_1.png', '/assets/projects/thesis_2.jpg'],
    imageCaptions: ['Machine Usage Monitoring Dashboard', 'Lathe Machine Setup'],
    sections: [
      { heading: 'System Architecture', body: 'An ESP32 microcontroller reads shaft revolutions using an Omron E3Z-D61 sensor and sends machine readings over Wi-Fi via WebSocket. The Express.js backend stores readings in MongoDB and broadcasts updates to a Next.js / React dashboard.' },
      { heading: 'Technical Challenges', body: 'An implementation challenge was coordinating incoming readings with dashboard updates: the backend validates WebSocket messages, persists the readings to MongoDB, and broadcasts machine-status updates to connected dashboard clients.' },
      { heading: 'Outcome', body: 'The dashboard presents live and historical machine readings, including RPM and operating time, along with machine statistics.' },
    ],
  },
  {
    slug: 'google-maps-crawler',
    cat: 'Data Automation',
    date: 'Jun – Aug 2024',
    title: 'Google Maps Review Crawler',
    github: 'https://github.com/zeineddinbachtiar/Crawling_Google_Maps',
    overview: 'A data collection and analysis pipeline built to extract Google Maps reviews from five major malls in Surabaya. The project collected and analyzed 1,000+ reviews using Python-based scraping and text-processing workflows. The public repository contains selected sample records from the broader working dataset.',
    tools: ['Python', 'Selenium', 'Pandas', 'ChromeDriver', 'CSV'],
    metric: null,
    images: ['/assets/projects/google_maps.png', '/assets/projects/google_maps_sample_sentiment.svg'],
    imageCaptions: ['Google Maps Review Interface', 'Sentiment Labels in Selected Public Samples'],
    sections: [
      { heading: 'How It Works', body: 'Python scripts use Selenium and ChromeDriver to load and scroll Google Maps review panels, collect reviewer names and review text, then clean, deduplicate, and process review text for sentiment analysis.' },
      { heading: 'Findings', body: [
        'Across 1,000+ reviews from five major malls in Surabaya, parking availability and cleanliness frequently appeared in positive feedback; queue length and staff responsiveness appeared among recurring negative feedback.',
        'The public repository contains selected sample records; the complete working dataset is not published.',
      ] },
    ],
  },
]

const tabStyle = (active) => ({
  padding: '7px 16px', fontSize: '12px', fontWeight: active ? 700 : 400,
  fontFamily: 'var(--sans)', border: '1px solid',
  borderColor: active ? 'var(--ink)' : 'var(--rule)',
  background: active ? 'var(--ink)' : 'transparent',
  color: active ? 'var(--paper)' : 'var(--muted)',
  cursor: 'pointer', transition: 'all .15s', letterSpacing: '.06em',
})


export async function getStaticPaths() {
  return {
    paths: PROJECTS.map(p => ({ params: { slug: p.slug } })),
    fallback: false,
  }
}

export async function getStaticProps({ params }) {
  const project = PROJECTS.find(p => p.slug === params.slug) || null
  return { props: { project } }
}

export default function ProjectPage({ project }) {
  const [tab, setTab] = useState(0)

  if (!project) return null

  const Dashboard = DASHBOARD_MAP[project.slug]
  const tabs = DASHBOARD_TABS[project.slug]

  const prevIdx = PROJECTS.findIndex(p => p.slug === project.slug) - 1
  const nextIdx = PROJECTS.findIndex(p => p.slug === project.slug) + 1
  const prev = PROJECTS[prevIdx]
  const next = PROJECTS[nextIdx]

  const screenshots = project.images && project.images.length > 0 ? project.images : [null, null]
  const sourceLinks = project.sourceLinks || [{ label: 'View on GitHub', href: project.github }]

  return (
    <>
      <Head>
        <title>{project.title} — Zeineddin Ahmad Bachtiar</title>
        <meta name="description" content={project.overview} />
        <link rel="canonical" href={`https://zeineddin-bachtiar.vercel.app/projects/${project.slug}`} />
        <meta property="og:title" content={`${project.title} — Zeineddin Ahmad Bachtiar`} />
        <meta property="og:description" content={project.overview} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://zeineddin-bachtiar.vercel.app/projects/${project.slug}`} />
        <meta property="og:image" content={`https://zeineddin-bachtiar.vercel.app${project.images?.[0] || ''}`} />
      </Head>
      <Navbar />

      <main id="main-content" className="project-page" tabIndex={-1} style={{ marginTop: '52px', fontFamily: 'var(--sans)' }}>

        {/* Breadcrumb */}
        <div className="project-breadcrumb" style={{ padding: '8px 24px', borderBottom: '1px solid var(--rule)', fontSize: '12.5px', color: 'var(--muted)', display: 'flex', gap: '8px', alignItems: 'center' }}>
          <Link href="/#projects" style={{ color: 'var(--muted)' }}>← All projects</Link>
          <span>/</span>
          <span className="project-breadcrumb-title" style={{ color: 'var(--ink)', fontWeight: 500 }}>{project.title}</span>
        </div>

        {/* Hero */}
        <header style={{ padding: '0 24px', borderBottom: '3px solid var(--ink)' }}>
          <div className="project-hero-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 200px', gap: '48px', alignItems: 'end', padding: '32px 0 28px' }}>
            <div className="project-hero-copy">
              <div style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '.18em', color: 'var(--burg)', fontWeight: 900, marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ display: 'block', width: '16px', height: '1px', background: 'var(--burg)' }} />
                {project.cat} · {project.date}
              </div>
              <h1 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(24px,3.5vw,44px)', fontWeight: 700, lineHeight: 1.1, letterSpacing: '-.02em', marginBottom: '16px' }}>
                {project.title}
              </h1>
              <p style={{ fontSize: '15px', color: 'var(--muted)', lineHeight: 1.75, fontWeight: 500, maxWidth: '560px', borderTop: '1px solid var(--rule)', paddingTop: '14px', textAlign: 'justify' }}>
                {project.overview}
              </p>
            </div>
            <div className="project-hero-details">
              <div style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '.12em', color: 'var(--burg)', fontWeight: 900, borderBottom: '1px solid var(--rule)', paddingBottom: '6px', marginBottom: '0' }}>Stack</div>
              {project.tools.map(t => (
                <div key={t} style={{ padding: '8px 0', borderBottom: '1px solid var(--rule)', fontSize: '13px', fontWeight: 500 }}>{t}</div>
              ))}
              {[
                ...sourceLinks,
                ...(project.live ? [{ label: 'View Live App', href: project.live }] : []),
                ...(project.apiDocs ? [{ label: 'API Documentation', href: project.apiDocs }] : []),
              ].map((link, idx) => (
                <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" style={{
                  display: 'block', textAlign: 'center', background: idx === 0 ? 'var(--ink)' : 'transparent',
                  color: idx === 0 ? 'var(--paper)' : 'var(--burg)',
                  border: idx === 0 ? 'none' : '1.5px solid var(--burg)',
                  padding: '12px', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '.1em',
                  fontWeight: 900, marginTop: idx === 0 ? '14px' : '6px', transition: 'background .18s',
                }}
                  onMouseEnter={e => e.currentTarget.style.background = idx === 0 ? 'var(--burg)' : 'var(--rule)'}
                  onMouseLeave={e => e.currentTarget.style.background = idx === 0 ? 'var(--ink)' : 'transparent'}
                >
                  {link.label} →
                </a>
              ))}
            </div>
          </div>
        </header>

        {/* Project gallery */}
        <div
          className={
            project.slug === 'stockflow'
              ? 'project-gallery stockflow-gallery'
              : project.slug === 'google-maps-crawler'
                ? 'project-gallery google-maps-gallery'
                : 'project-gallery'
          }
          style={{ padding: '24px', borderBottom: '1px solid var(--rule)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}
        >
          {project.slug === 'stockflow' ? (
            <>
              <h2 className="gallery-heading">Application Interface</h2>
              <figure className="stockflow-primary">
                <img src={project.images[0]} alt={`${project.title} — Inventory Explorer`} />
                <figcaption>Inventory Explorer</figcaption>
              </figure>
              {[
                { src: project.images[1], label: 'Stock Movement History' },
                { src: project.images[2], label: 'Operations Dashboard' },
              ].map(item => (
                <figure className="stockflow-supporting" key={item.src}>
                  <img src={item.src} alt={`${project.title} — ${item.label}`} />
                  <figcaption>{item.label}</figcaption>
                </figure>
              ))}
            </>
          ) : (
            <>
              <h2 className="gallery-heading">Project Visuals</h2>
              {screenshots.map((src, idx) => (
                <figure className="project-gallery-figure" key={src || idx}>
                  {src && (
                    <img
                      src={src}
                      alt={`${project.title} — ${project.imageCaptions[idx]}`}
                    />
                  )}
                  <figcaption>{project.imageCaptions[idx]}</figcaption>
                </figure>
              ))}
            </>
          )}
        </div>

        {/* Content sections */}
        <div style={{ padding: '0 24px', borderBottom: '1px solid var(--rule)' }}>
          <div className="project-case-study-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
            {project.sections.map((sec, i) => (
              <div className="project-case-study-section" key={i} style={{
                padding: i % 2 === 0 ? '24px 32px 24px 0' : '24px 0 24px 32px',
                borderRight: i % 2 === 0 ? '1px solid var(--rule)' : 'none',
                borderBottom: i < project.sections.length - 2 ? '1px solid var(--rule)' : 'none',
              }}>
                <div style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '.18em', color: 'var(--burg)', fontWeight: 900, marginBottom: '10px' }}>{sec.heading}</div>
                {Array.isArray(sec.body) ? (
                  <div style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.8, fontWeight: 500 }}>
                    {sec.body.map((item, itemIdx) => (
                      <p key={itemIdx} style={{ marginBottom: itemIdx < sec.body.length - 1 ? '12px' : '0' }}>{item}</p>
                    ))}
                  </div>
                ) : (
                  <p style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.8, fontWeight: 500, textAlign: 'justify' }}>{sec.body}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Key metric */}
        {project.metric && (
          <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--rule)' }}>
            <div style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: '18px', color: 'var(--burg)', borderLeft: '3px solid var(--burg)', paddingLeft: '18px', lineHeight: 1.5 }}>
              {project.metric}
            </div>
          </div>
        )}

        {/* Interactive dashboard */}
        {Dashboard && (
          <div style={{ padding: '28px 24px', borderBottom: '1px solid var(--rule)' }}>
            <div style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '.18em', color: 'var(--burg)', fontWeight: 900, marginBottom: '18px' }}>Interactive Dashboard</div>
            <div style={{ display: 'flex', gap: '6px', marginBottom: '20px' }}>
              {tabs.map((t, i) => (
                <button key={t} style={tabStyle(tab === i)} onClick={() => setTab(i)}>{t}</button>
              ))}
            </div>
            <Dashboard tab={tab} />
          </div>
        )}

        {/* Prev / Next */}
        <div className="project-navigation">
          {prev ? (
            <Link href={`/projects/${prev.slug}`} className="project-navigation-link" aria-label={`Previous project: ${prev.title}`}>
              <span className="project-navigation-label">← Previous</span>
              <span className="project-navigation-title">{prev.title}</span>
            </Link>
          ) : (
            <div className="project-navigation-link project-navigation-disabled" aria-disabled="true">
              <span className="project-navigation-label">← Previous</span>
              <span className="project-navigation-title">—</span>
            </div>
          )}
          {next ? (
            <Link href={`/projects/${next.slug}`} className="project-navigation-link project-navigation-next" aria-label={`Next project: ${next.title}`}>
              <span className="project-navigation-label">Next →</span>
              <span className="project-navigation-title">{next.title}</span>
            </Link>
          ) : (
            <div className="project-navigation-link project-navigation-next project-navigation-disabled" aria-disabled="true">
              <span className="project-navigation-label">Next →</span>
              <span className="project-navigation-title">—</span>
            </div>
          )}
        </div>

      </main>
      <style jsx>{`
        .project-page,
        .project-page * {
          box-sizing: border-box;
        }

        .project-hero-grid,
        .project-hero-copy,
        .project-hero-details,
        .project-case-study-grid,
        .project-case-study-section {
          min-width: 0;
        }

        .project-breadcrumb-title {
          min-width: 0;
          overflow-wrap: anywhere;
        }

        .stockflow-gallery {
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) !important;
          gap: 12px 16px !important;
        }

        .project-gallery .gallery-heading {
          grid-column: 1 / -1;
          margin: 0 0 4px;
          color: var(--burg);
          font-family: var(--sans);
          font-size: 12px;
          font-weight: 900;
          letter-spacing: .18em;
          line-height: 1.4;
          text-transform: uppercase;
        }

        .project-gallery:not(.stockflow-gallery) {
          grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          gap: 16px;
        }

        .project-gallery-figure {
          min-width: 0;
          margin: 0;
        }

        .project-gallery-figure img {
          display: block;
          width: 100%;
          height: auto;
          border: 1px solid var(--rule);
        }

        .project-gallery-figure figcaption {
          padding-top: 7px;
          color: var(--ink);
          font-size: 10px;
          font-weight: 900;
          letter-spacing: .1em;
          line-height: 1.5;
          text-transform: uppercase;
        }

        .stockflow-primary,
        .stockflow-supporting {
          min-width: 0;
          margin: 0;
        }

        .stockflow-primary {
          grid-column: 1 / -1;
        }

        .stockflow-primary img,
        .stockflow-supporting img {
          display: block;
          width: 100%;
          height: auto;
          border: 1px solid var(--rule);
        }

        .stockflow-gallery figcaption {
          padding-top: 7px;
          color: var(--ink);
          font-size: 10px;
          font-weight: 900;
          letter-spacing: .1em;
          line-height: 1.5;
          text-transform: uppercase;
        }

        .project-navigation {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          border-top: 2px solid var(--ink);
        }

        .project-navigation-link {
          display: block;
          min-width: 0;
          padding: 20px 24px;
          color: inherit;
          text-decoration: none;
        }

        .project-navigation-link:hover {
          background: var(--rule);
        }

        .project-navigation-next {
          border-left: 1px solid var(--rule);
          text-align: right;
        }

        .project-navigation-label {
          display: block;
          margin-bottom: 5px;
          color: var(--burg);
          font-size: 11px;
          font-weight: 900;
          letter-spacing: .14em;
          text-transform: uppercase;
        }

        .project-navigation-title {
          display: block;
          overflow-wrap: anywhere;
          font-family: var(--serif);
          font-size: 15px;
          font-weight: 700;
          line-height: 1.35;
        }

        .project-navigation-disabled {
          opacity: .3;
        }

        @media (max-width: 767px) {
          .project-breadcrumb {
            padding-right: 16px !important;
            padding-left: 16px !important;
          }

          .project-hero-grid {
            grid-template-columns: minmax(0, 1fr) !important;
            gap: 22px !important;
            align-items: start !important;
            padding: 24px 0 22px !important;
          }

          .project-hero-copy h1 {
            overflow-wrap: anywhere;
          }

          .project-hero-copy p {
            text-align: left !important;
          }

          .project-hero-details a {
            min-height: 44px;
            padding: 14px 12px !important;
            font-size: 12px !important;
            letter-spacing: .07em !important;
            overflow-wrap: anywhere;
          }

          .project-gallery {
            padding: 20px 16px !important;
          }

          .stockflow-gallery {
            grid-template-columns: minmax(0, 1fr) !important;
            gap: 16px !important;
          }

          .stockflow-primary {
            grid-column: auto;
          }

          .project-gallery:not(.stockflow-gallery) {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }

          .project-case-study-grid {
            grid-template-columns: minmax(0, 1fr) !important;
          }

          .project-case-study-section {
            padding: 20px 0 !important;
            border-right: 0 !important;
            border-bottom: 1px solid var(--rule) !important;
          }

          .project-case-study-section:last-child {
            border-bottom: 0 !important;
          }

          .project-navigation-link {
            padding: 16px 12px;
          }

          .project-navigation-title {
            font-size: 14px;
          }
        }

        @media (max-width: 600px) {
          .project-gallery:not(.stockflow-gallery) {
            grid-template-columns: minmax(0, 1fr) !important;
          }
        }

        .project-gallery.google-maps-gallery {
          grid-template-columns: minmax(0, 1fr) !important;
        }
      `}</style>
    </>
  )
}