import React, { useEffect, useRef, useState } from 'react';
import mermaid from 'mermaid';

mermaid.initialize({
  startOnLoad: false,
  theme: 'dark',
  fontFamily: 'Inter, sans-serif',
  securityLevel: 'loose',
});

export function sanitizeMermaid(chart: string): string {
  let cleaned = chart.trim();

  // Ensure diagram starts with either sequenceDiagram or graph
  const seqIdx = cleaned.indexOf('sequenceDiagram');
  const graphIdx = cleaned.indexOf('graph ');
  
  if (seqIdx !== -1 && (graphIdx === -1 || seqIdx < graphIdx)) {
    cleaned = cleaned.substring(seqIdx);
  } else if (graphIdx !== -1) {
    cleaned = cleaned.substring(graphIdx);
  } else {
    cleaned = `sequenceDiagram\n${cleaned}`;
  }

  const lines = cleaned.split('\n');
  const sanitizedLines = lines.map(line => {
    // Remove + and - activation markers
    let l = line.replace(/(-+>>?)[+-]/g, '$1');
    
    // Replace spaces in participant names -> remove them
    if (l.trim().startsWith('participant ')) {
      const match = l.match(/participant\s+([^:\n]+?)(?:\s+as\s+.*)?$/);
      if (match) {
        const name = match[1];
        if (name.includes(' ')) {
          const noSpaceName = name.replace(/\s+/g, '');
          l = l.replace(name, noSpaceName);
        }
      }
    } else {
      // Fix items with arrows that might have spaces
      const arrowMatch = l.match(/^(\s*)([^:-]+?)\s*(-+>>?)\s*([^:-]+?)\s*:\s*(.*)$/);
      if (arrowMatch) {
         const [, indent, left, arrow, right, rest] = arrowMatch;
         const leftClean = left.replace(/\s+/g, '');
         const rightClean = right.replace(/\s+/g, '');
         l = `${indent}${leftClean}${arrow}${rightClean}: ${rest}`;
      } else {
         const arrowMatchNoMsg = l.match(/^(\s*)([^:-]+?)\s*(-+>>?|-+>|-+)\s*([^:-]+?)\s*$/);
         if (arrowMatchNoMsg) {
             const [, indent, left, arrow, right] = arrowMatchNoMsg;
             const leftClean = left.replace(/\s+/g, '');
             const rightClean = right.replace(/\s+/g, '');
             l = `${indent}${leftClean}${arrow}${rightClean}`;
         }
      }
    }
    return l;
  });

  return sanitizedLines.join('\n');
}

interface MermaidRendererProps {
  chart: string;
}

export const MermaidRenderer: React.FC<MermaidRendererProps> = ({ chart }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [sanitizedChart, setSanitizedChart] = useState(() => sanitizeMermaid(chart));

  const renderDiagram = async (currentChart: string) => {
    if (!containerRef.current) return;
    setIsLoading(true);
    setError(null);
    try {
      const id = `graph_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
      const { svg } = await mermaid.render(id, currentChart);
      containerRef.current.innerHTML = svg;
    } catch (err: any) {
      console.error("Mermaid rendering failed:", err);
      setError(err?.message || "Diagram failed to render. Click to regenerate.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const clean = sanitizeMermaid(chart);
    setSanitizedChart(clean);
  }, [chart]);

  useEffect(() => {
    renderDiagram(sanitizedChart);
  }, [sanitizedChart]);

  const handleRegenerate = () => {
    renderDiagram(sanitizedChart);
  };

  return (
    <div className="mermaid-wrapper" style={{ margin: '16px 0', width: '100%' }}>
      {isLoading && (
        <div className="mermaid-skeleton" style={{
          height: '200px',
          background: 'linear-gradient(90deg, rgba(30, 41, 59, 0.5), rgba(51, 65, 85, 0.5), rgba(30, 41, 59, 0.5))',
          backgroundSize: '200% 100%',
          animation: 'shimmer 1.5s infinite',
          borderRadius: '12px',
          width: '100%'
        }} />
      )}
      
      <div 
        className={`mermaid-container ${isLoading ? 'hidden' : 'fade-in'}`}
        ref={containerRef}
        style={{
          display: error ? 'none' : 'flex',
          justifyContent: 'center',
          padding: '24px',
          background: 'rgba(15, 23, 42, 0.6)',
          borderRadius: '12px',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
          overflowX: 'auto',
          width: '100%',
          marginTop: '1.5rem',
          boxSizing: 'border-box'
        }}
      />

      {error && (
        <div 
          className="mermaid-error fade-in" 
          style={{ 
            color: '#ef4444', 
            background: 'rgba(239, 68, 68, 0.1)', 
            padding: '16px', 
            borderRadius: '12px', 
            fontSize: '14px',
            border: '1px solid rgba(239, 68, 68, 0.2)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '12px',
            width: '100%',
            boxSizing: 'border-box'
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <strong>⚠️ Diagram failed to render. Click to regenerate.</strong>
          </div>
          <button 
            onClick={handleRegenerate}
            style={{
              padding: '8px 16px',
              background: '#ef4444',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: 500,
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'background 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.background = '#dc2626'}
            onMouseOut={(e) => e.currentTarget.style.background = '#ef4444'}
          >
            Regenerate Diagram
          </button>
          <details style={{ width: '100%', marginTop: '8px', cursor: 'pointer' }}>
            <summary style={{ fontSize: '12px', opacity: 0.8 }}>Show error details</summary>
            <pre style={{ marginTop: '8px', overflowX: 'auto', fontSize: '11px', textAlign: 'left', background: 'rgba(0,0,0,0.2)', padding: '8px', borderRadius: '4px' }}>
              {error}
            </pre>
          </details>
        </div>
      )}
      <style>{`
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        .fade-in {
          animation: fadeIn 0.4s ease-out forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .hidden {
          display: none !important;
        }
      `}</style>
    </div>
  );
};
