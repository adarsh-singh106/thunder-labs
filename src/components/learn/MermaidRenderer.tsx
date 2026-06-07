import { useEffect, useRef, useState } from 'react'
import mermaid from 'mermaid'

mermaid.initialize({
  startOnLoad: false,
  theme: 'base',
  themeVariables: {
    primaryColor: '#3b82f6',
    primaryTextColor: '#f8fafc',
    primaryBorderColor: '#1e293b',
    lineColor: '#64748b',
    secondaryColor: '#8b5cf6',
    tertiaryColor: '#10b981',
    fontFamily: 'Inter, sans-serif'
  },
  flowchart: {
    curve: 'basis' // makes lines smooth and curved
  }
})

export default function MermaidRenderer({ chart }: { chart: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [svgContent, setSvgContent] = useState<string>('')

  useEffect(() => {
    const renderChart = async () => {
      try {
        const id = `mermaid-${Math.random().toString(36).substring(7)}`
        const { svg } = await mermaid.render(id, chart)
        setSvgContent(svg)
      } catch (error) {
        console.error("Mermaid parsing error:", error)
        setSvgContent(`<div style="color: red;">Error rendering diagram</div>`)
      }
    }
    renderChart()
  }, [chart])

  return (
    <div 
      ref={ref} 
      className="mermaid-wrapper" 
      dangerouslySetInnerHTML={{ __html: svgContent }} 
      style={{ width: '100%', overflowX: 'auto', display: 'flex', justifyContent: 'center' }}
    />
  )
}
