import { useMemo } from 'react'
import ChartCanvas from '../ChartCanvas'

const GRID = { color: 'rgba(128,128,128,0.08)' }
const COLORS = { uk:'#185FA5', fr:'#3B6D11', india:'#BA7517', nl:'#993C1D' }

const Legend = ({ items }) => (
  <div style={{ display:'flex', gap:'12px', flexWrap:'wrap', marginBottom:'10px' }}>
    {items.map(({ color, label }) => (
      <span key={label} style={{ display:'flex', alignItems:'center', gap:'5px', fontSize:'11px', color:'var(--muted)' }}>
        <span style={{ width:10, height:10, borderRadius:2, background:color, display:'inline-block', flexShrink:0 }} />
        {label}
      </span>
    ))}
  </div>
)

const KPI = ({ label, value, sub }) => (
  <div className="dashboard-kpi" style={{ background:'var(--rule)', padding:'12px 14px' }}>
    <div style={{ fontSize:'9px', textTransform:'uppercase', letterSpacing:'.1em', color:'var(--muted)', fontWeight:700, marginBottom:'4px' }}>{label}</div>
    <div className="dashboard-kpi-value" style={{ fontFamily:'var(--serif)', fontSize:'20px', fontWeight:700, color:'var(--ink)' }}>{value}</div>
    {sub && <div style={{ fontSize:'10px', color:'var(--muted)', marginTop:'2px' }}>{sub}</div>}
  </div>
)

export default function EVDashboard({ tab }) {
  const evShareConfig = useMemo(() => ({
    type: 'doughnut',
    data: {
      labels: ['United Kingdom','France','India','Netherlands'],
      datasets: [{ label:'Market share (%)', data:[41.19,40.75,4.70,13.37], backgroundColor:[COLORS.uk,COLORS.fr,COLORS.india,COLORS.nl], borderWidth:0 }]
    },
    options: { responsive:true, maintainAspectRatio:false, cutout:'65%', plugins:{ legend:{display:false}, tooltip:{callbacks:{label:c=>` ${c.label}: ${c.parsed}%`}} } }
  }), [])

  const evTrendConfig = useMemo(() => ({
    type: 'line',
    data: {
      labels: ['2019','2020','2021','2022','2023'],
      datasets: [
        { label:'United Kingdom', data:[75228,175080,305064,371520,480000], borderColor:COLORS.uk,    tension:0.4, fill:false, pointRadius:4, borderWidth:2 },
        { label:'France',         data:[61608,185664,297096,371088,476448], borderColor:COLORS.fr,    tension:0.4, fill:false, pointRadius:4, borderDash:[5,3] },
        { label:'India',          data:[3792,4992,13188,48168,90432],       borderColor:COLORS.india, tension:0.4, fill:false, pointRadius:4, borderDash:[2,2] },
        { label:'Netherlands',    data:[87192,73260,119136,71136,105888],   borderColor:COLORS.nl,    tension:0.4, fill:false, pointRadius:4, borderDash:[8,4] },
      ]
    },
    options: { responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false},tooltip:{mode:'index',intersect:false}}, scales:{ y:{ticks:{callback:v=>(v/1000).toFixed(0)+'K',font:{size:11}},grid:GRID}, x:{ticks:{font:{size:11}},grid:{display:false}} } }
  }), [])

  const evBrandVolConfig = useMemo(() => ({
    type: 'bar',
    data: {
      labels: ['BYD China','BYD Norway','Tesla China','Tesla USA','VW Germany'],
      datasets: [{ label:'Recorded units (millions)', data:[12.695472,0.030123,1.703580,4.287156,0.559893], backgroundColor:['#185FA5','#185FA5','#993C1D','#993C1D','#3B6D11'], borderWidth:0, borderRadius:4 }]
    },
    options: { responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false},tooltip:{callbacks:{label:c=>` ${c.label}: ${(c.parsed.y*1000000).toLocaleString('en-US')} recorded units`}}}, scales:{ y:{ticks:{callback:v=>v+'M',font:{size:11}},grid:GRID}, x:{ticks:{font:{size:11}},grid:{display:false}} } }
  }), [])

  if (tab === 0) return (
    <>
      <div className="dashboard-kpi-grid">
        <KPI label="Total EV units" value="3.416M" sub="2019–2023 cumulative" />
        <KPI label="Fastest growing" value="India" sub="120% CAGR · 4.7% share" />
        <KPI label="Selected brand record" value="BYD China" sub="12,695,472 units" />
        <KPI label="Netherlands infrastructure" value="163,800" sub="Recorded cumulative chargers" />
      </div>
      <Legend items={[{color:COLORS.uk,label:'United Kingdom'},{color:COLORS.fr,label:'France'},{color:COLORS.india,label:'India'},{color:COLORS.nl,label:'Netherlands'}]} />
      <ChartCanvas config={evShareConfig} name="Electric vehicle market share by country, 2019–2023" height='260px' />
    </>
  )

  if (tab === 1) return (
    <>
      <Legend items={[{color:COLORS.uk,label:'United Kingdom'},{color:COLORS.fr,label:'France'},{color:COLORS.india,label:'India'},{color:COLORS.nl,label:'Netherlands'}]} />
      <ChartCanvas config={evTrendConfig} name="Electric vehicle adoption trend by country, 2019–2023" height='300px' />
      <div style={{ marginTop:'14px', padding:'12px 16px', background:'var(--rule)', fontSize:'13px', color:'var(--muted)', lineHeight:1.65 }}>
        Fuel prices in 2021–2022 and EV sales show observed co-movement across the 4 markets; this does not establish a causal relationship. India's growth velocity exceeds all others from 2022 onward.
      </div>
    </>
  )

  if (tab === 2) return (
    <div>
      <div style={{ fontSize:'9px', textTransform:'uppercase', letterSpacing:'.1em', color:'var(--muted)', marginBottom:'10px' }}>Selected-market recorded units (M)</div>
      <Legend items={[{color:'#185FA5',label:'BYD'},{color:'#993C1D',label:'Tesla'},{color:'#3B6D11',label:'Volkswagen'}]} />
      <ChartCanvas config={evBrandVolConfig} name="Selected electric vehicle brand-market recorded units" height='300px' />
      <div style={{ marginTop:'14px', padding:'12px 16px', background:'var(--rule)', fontSize:'13px', color:'var(--muted)', lineHeight:1.65 }}>
        These are selected-market records, not global sales totals. Brand-market coverage differs by country and period, so the values are not directly comparable.
      </div>
    </div>
  )

  return null
}