import { useMemo } from 'react'
import ChartCanvas from '../ChartCanvas'

const GRID = { color:'rgba(128,128,128,0.08)' }
const STATE_DATA = [
  {state:'AL',rate:23.93},{state:'MA',rate:19.67},{state:'PI',rate:15.97},{state:'CE',rate:15.32},
  {state:'SE',rate:15.22},{state:'BA',rate:14.04},{state:'RJ',rate:13.47},{state:'TO',rate:12.77},
  {state:'PA',rate:12.37},{state:'ES',rate:12.23},{state:'RR',rate:12.20},{state:'MS',rate:11.55},
  {state:'PB',rate:11.03},{state:'PE',rate:10.80},{state:'RN',rate:10.76},{state:'SC',rate:9.75},
  {state:'GO',rate:8.18},{state:'RS',rate:7.15},{state:'DF',rate:7.07},{state:'MT',rate:6.77},
  {state:'SP',rate:5.89},{state:'MG',rate:5.62},{state:'PR',rate:5.00},{state:'AP',rate:4.48},
  {state:'AM',rate:4.14},{state:'AC',rate:3.75},{state:'RO',rate:2.88},
]
const SATISFACTION_DATA = [
  {delay:'On-time',score:4.294},
  {delay:'1–2 days',score:3.917},
  {delay:'3–5 days',score:2.809},
  {delay:'6–7 days',score:2.008},
  {delay:'8+ days',score:1.730},
]
const CATEGORY_DATA = [
  {category:'Bed & Bath',onTime:10326,late:781},
  {category:'Health & Beauty',onTime:8800,late:721},
  {category:'Furniture & Decor',onTime:7664,late:575},
  {category:'Sports & Leisure',onTime:7957,late:532},
  {category:'Computers & Accessories',onTime:7209,late:498},
]

const KPI = ({ label, value, sub, danger }) => (
  <div className="dashboard-kpi" style={{ background:'var(--rule)', padding:'12px 14px' }}>
    <div style={{ fontSize:'9px', textTransform:'uppercase', letterSpacing:'.1em', color:'var(--muted)', fontWeight:700, marginBottom:'4px' }}>{label}</div>
    <div className="dashboard-kpi-value" style={{ fontFamily:'var(--serif)', fontSize:'20px', fontWeight:700, color: danger ? '#A32D2D' : 'var(--ink)' }}>{value}</div>
    {sub && <div style={{ fontSize:'10px', color:'var(--muted)', marginTop:'2px' }}>{sub}</div>}
  </div>
)

export default function EcommerceDashboard({ tab }) {
  const overviewConfig = useMemo(() => ({
    type:'bar',
    data:{
      labels:CATEGORY_DATA.map(item => item.category),
      datasets:[
        { label:'On-time item records', data:CATEGORY_DATA.map(item => item.onTime), backgroundColor:'#185FA5', borderRadius:3, borderWidth:0 },
        { label:'Late item records', data:CATEGORY_DATA.map(item => item.late), backgroundColor:'#993C1D', borderRadius:3, borderWidth:0 },
      ]
    },
    options:{ responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false},tooltip:{mode:'index',intersect:false}}, scales:{ y:{ticks:{callback:v=>(v/1000).toFixed(1)+'K',font:{size:11}},grid:GRID}, x:{ticks:{font:{size:11},maxRotation:30},grid:{display:false}} } }
  }), [])

  const satConfig = useMemo(() => ({
    type:'bar',
    data:{
      labels:SATISFACTION_DATA.map(item => item.delay),
      datasets:[{ label:'Average order review score (out of 5)', data:SATISFACTION_DATA.map(item => item.score), backgroundColor:['#185FA5','#3B6D11','#BA7517','#E24B4A','#A32D2D'], borderWidth:0, borderRadius:4 }]
    },
    options:{ responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false},tooltip:{callbacks:{label:c=>` Average order review score: ${c.parsed.y.toFixed(3)}/5`}}}, scales:{ y:{min:0,max:5,ticks:{callback:v=>v+'/5',font:{size:11}},grid:GRID}, x:{ticks:{font:{size:11},maxRotation:20},grid:{display:false}} } }
  }), [])

  if (tab === 0) return (
    <>
      <div className="dashboard-kpi-grid">
        <KPI label="Source orders" value="99,441" sub="Across 27 states" />
        <KPI label="Orders with both dates" value="96,476" sub="Delivery-rate denominator" />
        <KPI label="National late orders" value="7,827" sub="8.11% of orders with both dates" />
        <KPI label="Alagoas late-delivery rate" value="23.93%" sub="About 3.0× the national rate" danger />
      </div>
      <div style={{ fontSize:'12px', color:'var(--muted)', marginBottom:'10px' }}>Product-category delivery counts are item-level records, not unique orders.</div>
      <div style={{ display:'flex', gap:'12px', marginBottom:'10px' }}>
        {[{color:'#185FA5',label:'On-time item records'},{color:'#993C1D',label:'Late item records'}].map(({color,label}) => (
          <span key={label} style={{ display:'flex', alignItems:'center', gap:'5px', fontSize:'11px', color:'var(--muted)' }}>
            <span style={{ width:10, height:10, borderRadius:2, background:color, display:'inline-block' }} />{label}
          </span>
        ))}
      </div>
      <ChartCanvas config={overviewConfig} name="On-time and late item records by product category" height='260px' />
    </>
  )

  if (tab === 1) return (
    <>
      <div style={{ fontSize:'13px', color:'var(--muted)', marginBottom:'14px' }}>
        Order-level late-delivery rate by state — <strong style={{ color:'#A32D2D', fontWeight:500 }}>red = above 8.11% national average</strong>
      </div>
      {STATE_DATA.map(s => {
        const hi = s.rate > 8.11
        const pct = Math.round(s.rate / 23.93 * 100)
        return (
          <div key={s.state} style={{ display:'flex', alignItems:'center', gap:'10px', padding:'7px 0', borderBottom:'0.5px solid var(--rule)' }}>
            <span style={{ width:'28px', fontSize:'12px', fontWeight:500, color: hi ? '#A32D2D' : 'var(--muted)', flexShrink:0 }}>{s.state}</span>
            <div style={{ flex:1, height:'7px', background:'var(--rule)', borderRadius:'4px', overflow:'hidden' }}>
              <div style={{ width:`${pct}%`, height:'100%', background: hi ? '#E24B4A' : '#888780', borderRadius:'4px' }} />
            </div>
            <span style={{ width:'48px', textAlign:'right', fontSize:'12px', color: hi ? '#A32D2D' : 'var(--muted)', fontWeight: hi ? 500 : 400 }}>{s.rate.toFixed(2)}%</span>
            {hi && <span style={{ fontSize:'10px', background:'#FCEBEB', color:'#A32D2D', padding:'2px 6px', borderRadius:'3px' }}>above avg</span>}
          </div>
        )
      })}
      <div style={{ marginTop:'14px', padding:'12px 16px', background:'var(--rule)', fontSize:'13px', color:'var(--muted)', lineHeight:1.65 }}>
        Rates use orders with both actual and estimated delivery dates. The state comparisons identify regional differences but do not establish their causes.
      </div>
    </>
  )

  if (tab === 2) return (
    <>
      <div style={{ display:'grid', gridTemplateColumns:'1fr', gap:'24px' }}>
        <div>
          <div style={{ fontSize:'9px', textTransform:'uppercase', letterSpacing:'.1em', color:'var(--muted)', marginBottom:'10px' }}>Average order review score by delivery delay</div>
          <ChartCanvas config={satConfig} name="Average order review score by delivery delay" height='240px' />
        </div>
      </div>
      <div style={{ marginTop:'14px', padding:'12px 16px', background:'var(--rule)', fontSize:'13px', color:'var(--muted)', lineHeight:1.65 }}>
        Average scores range from 4.294/5 for on-time orders to 1.730/5 for orders delayed 8+ days, an approximately 59.71% reduction. The score distribution is omitted because verified order-grouped review records are unavailable.
      </div>
    </>
  )

  return null
}