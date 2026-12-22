'use client'
import { useState } from 'react'
import Link from 'next/link'

const PROJECTS = [
  {
    slug: 'stockflow',
    cap: 'StockFlow · Inventory & Order Management',
    cat: 'Full-Stack Engineering · 2026',
    title: 'StockFlow — Inventory & Order Management System',
    desc: 'A full-stack inventory and order management application for managing products, warehouses, inventory balances, stock movements, customers, and sales orders through a React frontend and REST API.',
    metric: null,
    tools: ['React', 'TypeScript', 'Express 5', 'PostgreSQL 18', 'Docker', 'JWT / RBAC'],
    img: '/assets/projects/stockflow_inventory.png',
  },
  {
    slug: 'ecommerce-delivery-analysis',
    cap: 'E-Commerce Analysis · 2026',
    cat: 'Data Diagnostics · Apr 2026',
    title: 'E-Commerce Delivery & Satisfaction Analysis',
    desc: 'Descriptive analysis of 113,314 joined order-item records across 27 Brazilian states and 71 product categories, based on 99,441 source orders and 98,666 unique order IDs in the joined dataset.',
    metric: 'Alagoas: 23.93% order-level late-delivery rate vs 8.11% national average (about 3.0×).',
    tools: ['Python', 'Pandas', 'Matplotlib', 'Seaborn', 'Power BI', 'DAX'],
    img: '/assets/projects/commerce_1.png',
  },
  {
    slug: 'ev-market-dashboard',
    cap: 'EV Market Analysis · 2026',
    cat: 'Market Intelligence · Apr 2026',
    title: 'Electric Vehicle Market Analysis & Dashboard',
    desc: 'Country-level EV adoption analysis for France, India, the Netherlands, and the United Kingdom (2019–2023), alongside a separate brand dataset with records from China, Norway, Germany, and the United States.',
    metric: 'India recorded a 120.99% CAGR and 4.70% market share in the country-level dataset.',
    tools: ['Python', 'Pandas', 'Power BI', 'DAX'],
    img: '/assets/projects/ev_market_1.png',
  },
  {
    slug: 'iot-machine-monitoring',
    cap: 'IoT Monitoring · 2025',
    cat: 'IoT Engineering · Feb–May 2025',
    title: 'IoT Machine Life Monitoring System (Thesis)',
    desc: 'A lathe-machine monitoring system using an ESP32 and Omron E3Z-D61 sensor to count shaft revolutions. Machine readings are sent over Wi-Fi via WebSocket to a Next.js dashboard backed by an Express.js backend and MongoDB.',
    metric: null,
    tools: ['ESP32', 'Omron E3Z-D61', 'WebSocket', 'Wi-Fi', 'Next.js', 'React', 'Express.js', 'MongoDB'],
    img: '/assets/projects/thesis_2.jpg',
  },
  {
    slug: 'google-maps-crawler',
    cap: 'Review Crawler · 2024',
    cat: 'Data Automation · Jun–Aug 2024',
    title: 'Google Maps Review Crawler',
    desc: 'Python-based scraping and sentiment analysis of 1,000+ reviews from five major malls in Surabaya. The public repository contains selected sample records from the broader working dataset.',
    metric: null,
    tools: ['Python', 'Selenium', 'Pandas', 'ChromeDriver', 'CSV'],
    img: '/assets/projects/google_maps.png',
  },
]

const heroStyle = {
  display: 'block', padding: '20px 20px 20px 0',
  cursor: 'pointer', textDecoration: 'none', color: 'inherit',
  transition: 'background .2s',
}


function handleEnter(e) {
  e.currentTarget.style.background = 'var(--ink)'
  e.currentTarget.querySelectorAll('.pc-title').forEach(el => el.style.color = 'var(--paper)')
  e.currentTarget.querySelectorAll('.pc-desc').forEach(el => el.style.color = '#5A5040')
  e.currentTarget.querySelectorAll('.pc-cat').forEach(el => el.style.color = '#8A7060')
  e.currentTarget.querySelectorAll('.pc-metric').forEach(el => { el.style.color = '#8A6050'; el.style.borderColor = '#3A2820' })
  e.currentTarget.querySelectorAll('.pc-tool').forEach(el => { el.style.borderColor = '#2A2018'; el.style.color = '#5A5040' })
  e.currentTarget.querySelectorAll('.pc-cta').forEach(el => { el.style.background = 'var(--burg)'; el.style.color = 'var(--paper)' })
  e.currentTarget.querySelectorAll('.pc-img').forEach(el => el.style.filter = 'brightness(.5)')
}

function handleLeave(e) {
  e.currentTarget.style.background = 'transparent'
  e.currentTarget.querySelectorAll('.pc-title').forEach(el => el.style.color = 'var(--ink)')
  e.currentTarget.querySelectorAll('.pc-desc').forEach(el => el.style.color = 'var(--muted)')
  e.currentTarget.querySelectorAll('.pc-cat').forEach(el => el.style.color = 'var(--burg)')
  e.currentTarget.querySelectorAll('.pc-metric').forEach(el => { el.style.color = 'var(--burg)'; el.style.borderColor = 'var(--burg)' })
  e.currentTarget.querySelectorAll('.pc-tool').forEach(el => { el.style.borderColor = 'var(--rule)'; el.style.color = 'var(--muted)' })
  e.currentTarget.querySelectorAll('.pc-cta').forEach(el => { el.style.background = 'transparent'; el.style.color = 'var(--burg)' })
  e.currentTarget.querySelectorAll('.pc-img').forEach(el => el.style.filter = 'brightness(1)')
}

export default function Projects() {
  const [{ mainIdx, carouselIdx }, setSelection] = useState({ mainIdx: 0, carouselIdx: 0 })
  const main = PROJECTS[mainIdx]
  const alternatives = PROJECTS.filter((_, index) => index !== mainIdx)
  const alternative = alternatives[carouselIdx]

  const goTo = (index) => {
    setSelection(current => {
      const count = PROJECTS.length - 1
      return {
        ...current,
        carouselIdx: (index + count) % count,
      }
    })
  }

  const selectProject = (projectIndex) => {
    setSelection(current => {
      const previousMain = current.mainIdx
      const nextAlternatives = PROJECTS.filter((_, index) => index !== projectIndex)
      const previousMainPosition = nextAlternatives.indexOf(PROJECTS[previousMain])

      return {
        mainIdx: projectIndex,
        carouselIdx: previousMainPosition >= 0 ? previousMainPosition : 0,
      }
    })
  }

  return (
    <div id="projects" style={{ padding: '0 24px', borderBottom: '1px solid var(--rule)' }}>

      {/* Section header */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'auto 1fr auto',
        alignItems: 'stretch',
        borderTop: '1px solid var(--ink)',
        borderBottom: '1px solid var(--ink)',
      }}>
        <div style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(28px,4vw,52px)', fontWeight: 700, letterSpacing: '-.025em', lineHeight: 1, padding: '4px 20px 4px 0', borderRight: '1px solid var(--ink)' }}>
          Projects
        </div>
        <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: '2px', justifyContent: 'flex-end', height: '100%' }}>
          <span style={{ fontSize: '13px', color: 'var(--muted)', fontWeight: 500 }}>Analytical & engineering work</span>
        </div>
        <div className="proj-header-date" style={{ borderLeft: '1px solid var(--ink)', padding: '0 0 0 20px', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '.18em', color: 'var(--muted)', fontWeight: 700, display: 'flex', alignItems: 'center', height: '100%' }}>
          2024 — 2026
        </div>
      </div>

      {/* Desktop — magazine grid */}
      <div className="proj-desktop" style={{ display: 'grid', gridTemplateColumns: '1fr 1px 1fr' }}>
        <Link href={`/projects/${main.slug}`} passHref legacyBehavior>
          <a style={heroStyle} onMouseEnter={handleEnter} onMouseLeave={handleLeave}>
            <div className="pc-img" style={{
              width: '100%', aspectRatio: '16/9', background: '#C4B480',
              marginBottom: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center',
              position: 'relative', overflow: 'hidden', transition: 'filter .2s',
            }}>
              <img src={main.img} alt={main.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', objectPosition: 'center top' }} />
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'var(--ink)', color: 'var(--paper)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '.14em', padding: '5px 10px', fontWeight: 900 }}>
                {main.cap}
              </div>
            </div>
            <div className="pc-cat" style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '.18em', color: 'var(--burg)', fontWeight: 900, marginBottom: '5px', transition: 'color .2s' }}>{main.cat}</div>
            <div className="pc-title" style={{ fontFamily: 'var(--serif)', fontSize: '22px', fontWeight: 700, lineHeight: 1.15, color: 'var(--ink)', marginBottom: '6px', transition: 'color .2s' }}>{main.title}</div>
            <p className="pc-desc" style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.75, marginBottom: '10px', fontWeight: 500, textAlign: 'justify', transition: 'color .2s' }}>{main.desc}</p>
            {main.metric && (
              <div className="pc-metric" style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: '14px', color: 'var(--burg)', borderLeft: '2px solid var(--burg)', paddingLeft: '8px', marginBottom: '10px', lineHeight: 1.5, transition: 'all .2s' }}>{main.metric}</div>
            )}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginBottom: '10px' }}>
              {main.tools.map(t => (
                <span key={t} className="pc-tool" style={{ fontSize: '10.5px', border: '1px solid var(--rule)', padding: '4px 10px', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.08em', fontWeight: 700, transition: 'all .2s' }}>{t}</span>
              ))}
            </div>
            <div className="pc-cta" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '.14em', color: 'var(--burg)', padding: '8px 16px', border: '1.5px solid var(--burg)', transition: 'all .2s' }}>
              View full project →
            </div>
          </a>
        </Link>

        <div style={{ background: 'var(--ink)', width: '1px' }} />

        <div style={{ padding: '0 0 0 20px', display: 'flex', flexDirection: 'column', maxHeight: '600px', overflowY: 'auto' }}>
          {PROJECTS.map((p, i) => {
            if (i === mainIdx) return null
            return (
              <button key={p.slug}
                type="button"
                aria-label={`Select ${p.title} as the featured project`}
                onClick={() => selectProject(i)}
                style={{ appearance: 'none', width: '100%', background: 'transparent', border: 'none', borderBottom: '1px solid var(--rule)', color: 'inherit', font: 'inherit', textAlign: 'left', padding: '14px 0', cursor: 'pointer', transition: 'all .18s', display: 'flex', gap: '12px', alignItems: 'center', justifyContent: 'space-between' }}
                onMouseEnter={e => { e.currentTarget.style.paddingLeft = '6px'; const n = e.currentTarget.querySelector('.sm-num'); if (n) n.style.color = 'var(--burg)' }}
                onMouseLeave={e => { e.currentTarget.style.paddingLeft = '0'; const n = e.currentTarget.querySelector('.sm-num'); if (n) n.style.color = 'rgba(12,10,7,.12)' }}
              >
                <span className="sm-num" style={{ display: 'block', fontFamily: 'var(--serif)', fontSize: '24px', fontWeight: 700, color: 'rgba(12,10,7,.12)', lineHeight: 1, flexShrink: 0, transition: 'color .18s' }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span style={{ display: 'block', flex: '1 1 auto', minWidth: 0 }}>
                  <span style={{ display: 'block', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '.18em', color: 'var(--burg)', fontWeight: 900, marginBottom: '4px' }}>{p.cat}</span>
                  <span style={{ display: 'block', fontFamily: 'var(--serif)', fontSize: '16px', fontWeight: 700, lineHeight: 1.15, marginBottom: '4px' }}>{p.title}</span>
                  <span style={{ display: 'block', fontSize: '13px', color: 'var(--muted)', lineHeight: 1.6, fontWeight: 500 }}>{p.desc}</span>
                </span>
                <span style={{ display: 'block', flex: '0 0 34%', minWidth: '140px', height: '120px', overflow: 'hidden', background: '#E2D9C2', border: '1px solid var(--rule)', flexShrink: 0 }}>
                  <img src={p.img} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', objectPosition: 'center top' }} />
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Mobile — main card + carousel */}
      <div className="proj-mobile" style={{ display: 'none', flexDirection: 'column' }}>

        {/* Main card */}
        <Link href={`/projects/${main.slug}`} passHref legacyBehavior>
          <a style={{ display: 'block', textDecoration: 'none', color: 'inherit', padding: '16px 0 12px' }}>
            <div style={{ width: '100%', aspectRatio: '16/9', overflow: 'hidden', marginBottom: '10px', position: 'relative', background: '#C4B480' }}>
              <img src={main.img} alt={main.title} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'var(--ink)', color: 'var(--paper)', fontSize: '9px', textTransform: 'uppercase', letterSpacing: '.12em', padding: '4px 8px', fontWeight: 900 }}>{main.cap}</div>
            </div>
            <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '.16em', color: 'var(--burg)', fontWeight: 900, marginBottom: '5px' }}>{main.cat}</div>
            <div style={{ fontFamily: 'var(--serif)', fontSize: '20px', fontWeight: 700, lineHeight: 1.15, marginBottom: '6px' }}>{main.title}</div>
            <p style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: 1.65, fontWeight: 400, marginBottom: '10px' }}>{main.desc}</p>
            {main.metric && (
              <div style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: '13px', color: 'var(--burg)', borderLeft: '2px solid var(--burg)', paddingLeft: '8px', marginBottom: '10px', lineHeight: 1.5 }}>{main.metric}</div>
            )}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginBottom: '10px' }}>
              {main.tools.map(t => (
                <span key={t} style={{ fontSize: '9px', border: '1px solid var(--rule)', padding: '3px 8px', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.08em', fontWeight: 700 }}>{t}</span>
              ))}
            </div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '10px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '.12em', color: 'var(--burg)', padding: '7px 14px', border: '1.5px solid var(--burg)' }}>
              View project →
            </div>
          </a>
        </Link>

        {/* Carousel */}
        <div style={{ borderTop: '1px solid var(--rule)', paddingTop: '12px', position: 'relative' }}>

          {/* Arrow kiri */}
          <button
            type="button"
            aria-label="Previous alternative project"
            onClick={() => goTo(carouselIdx - 1)}
            style={{
              position: 'absolute', left: '-8px', top: '50%', transform: 'translateY(-50%)',
              width: '32px', height: '52px', zIndex: 10,
              background: 'var(--ink)', color: 'var(--paper)', border: 'none', opacity: 0.7,
              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '16px', fontFamily: 'var(--sans)',
            }}
          >←</button>
          
          {/* Card tunggal */}
          <div style={{ overflow: 'hidden', position: 'relative' }}>
            <button
              type="button"
              aria-label={`Feature ${alternative.title} as the main project`}
              onClick={() => selectProject(PROJECTS.indexOf(alternative))}
              style={{
                display: 'block', width: '100%', padding: 0, textAlign: 'left',
                font: 'inherit', color: 'inherit', background: 'transparent',
                cursor: 'pointer', border: '1px solid var(--rule)',
              }}
            >
              <span style={{ display: 'block', width: '100%', height: '120px', overflow: 'hidden', position: 'relative', background: '#C4B480' }}>
                <img
                  src={alternative.img}
                  alt={alternative.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
                />
                <span style={{ display: 'block', position: 'absolute', bottom: 0, left: 0, right: 0, background: 'var(--ink)', color: 'var(--paper)', fontSize: '8px', textTransform: 'uppercase', letterSpacing: '.1em', padding: '3px 8px', fontWeight: 900 }}>
                  {alternative.cap}
                </span>
              </span>
              <span style={{ display: 'block', padding: '10px' }}>
                <span style={{ display: 'block', fontSize: '9px', textTransform: 'uppercase', letterSpacing: '.1em', color: 'var(--burg)', fontWeight: 900, marginBottom: '3px' }}>
                  {alternative.cat}
                </span>
                <span style={{ display: 'block', fontFamily: 'var(--serif)', fontSize: '13px', fontWeight: 700, lineHeight: 1.2, color: 'var(--ink)', marginBottom: '3px' }}>
                  {alternative.title}
                </span>
                <span style={{ display: 'block', fontSize: '11px', color: 'var(--muted)', fontWeight: 400, lineHeight: 1.5 }}>
                  {alternative.desc}
                </span>
              </span>
            </button>
          </div>

          {/* Dots indicator */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '6px', marginTop: '10px' }}>
            {alternatives.map((project, i) => (
              <button key={project.slug}
                type="button"
                aria-label={`Preview ${project.title}`}
                aria-pressed={i === carouselIdx}
                onClick={() => goTo(i)}
                style={{
                  width: i === carouselIdx ? '20px' : '6px', minWidth: i === carouselIdx ? '20px' : '6px',
                  height: '6px', padding: 0, border: 'none',
                  background: i === carouselIdx ? 'var(--burg)' : 'var(--rule)',
                  borderRadius: '3px', cursor: 'pointer', transition: 'all .2s',
                }}
              />
            ))}
          </div>

          {/* Arrow kanan */}
          <button
            type="button"
            aria-label="Next alternative project"
            onClick={() => goTo(carouselIdx + 1)}
            style={{
              position: 'absolute', right: '-8px', top: '50%', transform: 'translateY(-50%)',
              width: '32px', height: '52px', zIndex: 10,
              background: 'var(--ink)', color: 'var(--paper)', border: 'none', opacity: 0.7,
              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '16px', fontFamily: 'var(--sans)',
            }}
          >→</button>

        </div>



      </div>

    </div>
  )
}