import { useState, useRef, useEffect, useCallback } from 'react';
import ForceGraph2D from 'react-force-graph-2d';
import { ZoomIn, ZoomOut, Maximize, Share2 } from 'lucide-react';

const priorityColors: Record<number, string> = {
  1: '#64748B', // Slate 500
  2: '#10B981', // Emerald 500
  3: '#EAB308', // Yellow 500
  4: '#F97316', // Orange 500
  5: '#EF4444', // Red 500
};

// Generate dummy graph data
const gData = {
  nodes: Array.from({ length: 30 }).map((_, id) => ({
    id: `node-${id}`,
    name: `User ${id}`,
    priority: Math.floor(Math.random() * 5) + 1,
    val: Math.random() * 1.5 + 0.5 // Node size relative to connectivity/trust
  })),
  links: Array.from({ length: 45 }).map(() => ({
    source: `node-${Math.floor(Math.random() * 30)}`,
    target: `node-${Math.floor(Math.random() * 30)}`,
    trustScore: Math.floor(Math.random() * 100)
  })).filter(l => l.source !== l.target) // Remove self-links
};

export default function NetworkGraph() {
  const fgRef = useRef<any>(null);
  const [containerDimensions, setContainerDimensions] = useState({ width: 800, height: 600 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Update dimensions on mount and resize
    const updateDimensions = () => {
      if (containerRef.current) {
        setContainerDimensions({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight
        });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  const handleZoomIn = () => {
    if (fgRef.current) {
      const currentZoom = fgRef.current.zoom();
      fgRef.current.zoom(currentZoom * 1.5, 400);
    }
  };

  const handleZoomOut = () => {
    if (fgRef.current) {
      const currentZoom = fgRef.current.zoom();
      fgRef.current.zoom(currentZoom / 1.5, 400);
    }
  };

  const handleFit = () => {
    if (fgRef.current) {
      fgRef.current.zoomToFit(400, 50);
    }
  };

  const drawNode = useCallback((node: any, ctx: CanvasRenderingContext2D, globalScale: number) => {
    const label = node.name;
    const fontSize = 12 / globalScale;
    ctx.font = `${fontSize}px Sans-Serif`;
    const textWidth = ctx.measureText(label).width;
    const bckgDimensions = [textWidth, fontSize].map(n => n + fontSize * 0.2); // some padding

    const color = priorityColors[node.priority as number];
    
    // Draw Node Circle
    ctx.beginPath();
    ctx.arc(node.x, node.y, node.val * 4, 0, 2 * Math.PI, false);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    ctx.lineWidth = 1 / globalScale;
    ctx.stroke();

    // Draw Label if zoomed in enough
    if (globalScale > 1.5) {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.8)';
      ctx.fillRect(node.x - bckgDimensions[0] / 2, node.y + node.val * 4 + 2, bckgDimensions[0], bckgDimensions[1]);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F8FAFC';
      ctx.fillText(label, node.x, node.y + node.val * 4 + 2 + fontSize/2);
    }
  }, []);

  return (
    <div className="h-full flex flex-col space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-50">Social Network Graph</h1>
          <p className="text-slate-400 mt-1">Interactive topology mapping nodes and trust edges</p>
        </div>
      </div>

      <div className="flex-1 relative glass-panel rounded-xl overflow-hidden" ref={containerRef}>
        
        {/* Floating Controls */}
        <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
          <button onClick={handleZoomIn} className="w-10 h-10 glass-card flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-700/50 transition-colors">
            <ZoomIn className="w-5 h-5" />
          </button>
          <button onClick={handleZoomOut} className="w-10 h-10 glass-card flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-700/50 transition-colors">
            <ZoomOut className="w-5 h-5" />
          </button>
          <button onClick={handleFit} className="w-10 h-10 glass-card flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-700/50 transition-colors">
            <Maximize className="w-5 h-5" />
          </button>
        </div>

        {/* Legend */}
        <div className="absolute bottom-4 left-4 z-10 glass-card p-4">
          <h3 className="text-sm font-bold text-slate-200 mb-2 flex items-center gap-2">
            <Share2 className="w-4 h-4" /> Priority Legend
          </h3>
          <div className="flex flex-col gap-2">
            {[5, 4, 3, 2, 1].map(p => (
              <div key={p} className="flex items-center gap-2 text-xs text-slate-300">
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: priorityColors[p] }}></span>
                Priority {p} {p === 5 && '(Highest)'} {p === 1 && '(Lowest)'}
              </div>
            ))}
          </div>
        </div>

        <ForceGraph2D
          ref={fgRef}
          width={containerDimensions.width}
          height={containerDimensions.height}
          graphData={gData}
          nodeCanvasObject={drawNode}
          nodePointerAreaPaint={(node: any, color, ctx) => {
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(node.x, node.y, node.val * 4, 0, 2 * Math.PI, false);
            ctx.fill();
          }}
          linkColor={() => 'rgba(148, 163, 184, 0.2)'}
          linkWidth={(link: any) => link.trustScore ? Math.max(0.5, link.trustScore / 20) : 1}
          linkDirectionalParticles={2}
          linkDirectionalParticleWidth={1.5}
          linkDirectionalParticleColor={() => 'rgba(59, 130, 246, 0.6)'}
          backgroundColor="transparent"
          cooldownTicks={100}
        />
      </div>
    </div>
  );
}
