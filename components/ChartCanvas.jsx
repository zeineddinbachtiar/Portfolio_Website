import { useEffect, useId, useRef } from 'react'

function formatCell(value) {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? String(value) : 'Not available'
  }
  if (typeof value === 'string') {
    return value.trim() || 'Not available'
  }
  if (typeof value === 'boolean') {
    return value ? 'Yes' : 'No'
  }
  return 'Not available'
}

export default function ChartCanvas({ config, name, height = '260px' }) {
  const canvasRef = useRef(null)
  const chartRef = useRef(null)
  const descriptionId = useId()
  const labels = Array.isArray(config?.data?.labels) ? config.data.labels : []
  const datasets = Array.isArray(config?.data?.datasets) ? config.data.datasets : []
  const rowCount = Math.max(
    labels.length,
    ...datasets.map(dataset => Array.isArray(dataset?.data) ? dataset.data.length : 0)
  )
  const hasTableData = datasets.length > 0 && rowCount > 0

  useEffect(() => {
    let active = true
    const canvas = canvasRef.current
    if (!canvas) return

    import('chart.js').then(({ Chart, registerables }) => {
      if (!active) return
      Chart.register(...registerables)
      if (chartRef.current) {
        chartRef.current.destroy()
      }
      chartRef.current = new Chart(canvas, config)
    })

    return () => {
      active = false
      if (chartRef.current) {
        chartRef.current.destroy()
        chartRef.current = null
      }
    }
  }, [config])

  return (
    <>
      <div style={{ height, width: '100%', minWidth: 0 }}>
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={name}
          aria-describedby={descriptionId}
          style={{ maxWidth: '100%' }}
        />
      </div>
      <span id={descriptionId} style={{
        position: 'absolute', width: '1px', height: '1px',
        padding: 0, margin: '-1px', overflow: 'hidden',
        clip: 'rect(0, 0, 0, 0)', whiteSpace: 'nowrap', border: 0,
      }}>
        {hasTableData ? 'Chart data is available in the expandable table.' : 'No structured chart data table is available.'}
      </span>
      {hasTableData && (
        <details style={{ marginTop: '8px', fontSize: '12px', color: 'var(--muted)' }}>
          <summary style={{ cursor: 'pointer', width: 'fit-content' }}>
            View {name} data table
          </summary>
          <div
            role="region"
            aria-label={`${name} data table`}
            tabIndex={0}
            style={{ maxWidth: '100%', overflowX: 'auto', marginTop: '8px' }}
          >
            <table style={{ borderCollapse: 'collapse', minWidth: '100%', textAlign: 'left' }}>
              <caption style={{
                position: 'absolute', width: '1px', height: '1px',
                padding: 0, margin: '-1px', overflow: 'hidden',
                clip: 'rect(0, 0, 0, 0)', whiteSpace: 'nowrap', border: 0,
              }}>
                {name} chart data
              </caption>
              <thead>
                <tr>
                  <th scope="col" style={{ padding: '7px 10px', borderBottom: '1px solid var(--rule)' }}>Category</th>
                  {datasets.map((dataset, index) => (
                    <th key={index} scope="col" style={{ padding: '7px 10px', borderBottom: '1px solid var(--rule)' }}>
                      {typeof dataset?.label === 'string' && dataset.label.trim()
                        ? dataset.label
                        : `Dataset ${index + 1}`}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: rowCount }, (_, rowIndex) => (
                  <tr key={rowIndex}>
                    <th scope="row" style={{ padding: '7px 10px', borderBottom: '1px solid var(--rule)' }}>
                      {labels[rowIndex] == null
                        ? `Category ${rowIndex + 1}`
                        : formatCell(labels[rowIndex])}
                    </th>
                    {datasets.map((dataset, datasetIndex) => (
                      <td key={datasetIndex} style={{ padding: '7px 10px', borderBottom: '1px solid var(--rule)' }}>
                        {formatCell(Array.isArray(dataset?.data) ? dataset.data[rowIndex] : undefined)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      )}
    </>
  )
}
