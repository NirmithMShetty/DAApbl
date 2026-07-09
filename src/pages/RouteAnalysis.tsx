import { useState, useCallback } from 'react';
import { Route as RouteIcon, Play, Clock, Weight, Footprints, Info } from 'lucide-react';
import { useApp, PRIORITY_COLORS, ADMIN_USER_ID } from '../context/AppContext';

type Algorithm = 'dijkstra' | 'bfs';

// ── Real Dijkstra Implementation ────────────────────────────────────────────
function dijkstra(
  users: { id: string }[],
  trustData: Record<string, Record<string, any>>,
  getRelationshipScore: (id: string) => number,
  source: string,
  dest: string
): { path: string[]; cost: number } | null {
  const ids = users.map(u => u.id);
  const dist: Record<string, number> = {};
  const prev: Record<string, string | null> = {};
  const visited = new Set<string>();

  // Build adjacency (bidirectional from trust data)
  const adj: Record<string, { to: string; weight: number }[]> = {};
  for (const id of ids) adj[id] = [];
  for (const [src, edges] of Object.entries(trustData)) {
    for (const tgt of Object.keys(edges)) {
      // Cost to enter a node is inversely proportional to their Relationship Score with Admin.
      // Score is 0-100. So Cost is 100 - score + 1 (min 1).
      // If passing through Admin, score is 100, cost is 1. Very cheap!
      const tgtScore = getRelationshipScore(tgt);
      const srcScore = getRelationshipScore(src);
      const tgtWeight = Math.max(1, 100 - tgtScore);
      const srcWeight = Math.max(1, 100 - srcScore);
      
      adj[src]?.push({ to: tgt, weight: tgtWeight });
      if (!adj[tgt]) adj[tgt] = [];
      adj[tgt].push({ to: src, weight: srcWeight }); // bidirectional
    }
  }

  for (const id of ids) {
    dist[id] = Infinity;
    prev[id] = null;
  }
  dist[source] = 0;

  while (true) {
    let u: string | null = null;
    let minDist = Infinity;
    for (const id of ids) {
      if (!visited.has(id) && dist[id] < minDist) {
        minDist = dist[id];
        u = id;
      }
    }
    if (u === null || u === dest) break;
    visited.add(u);

    for (const edge of (adj[u] || [])) {
      if (visited.has(edge.to)) continue;
      const alt = dist[u] + edge.weight;
      if (alt < dist[edge.to]) {
        dist[edge.to] = alt;
        prev[edge.to] = u;
      }
    }
  }

  if (dist[dest] === Infinity) return null;

  // Reconstruct path
  const path: string[] = [];
  let current: string | null = dest;
  while (current) {
    path.unshift(current);
    current = prev[current];
  }

  return { path, cost: +dist[dest].toFixed(2) };
}

// ── Real BFS Implementation ─────────────────────────────────────────────────
function bfs(
  users: { id: string }[],
  trustData: Record<string, Record<string, any>>,
  source: string,
  dest: string
): { path: string[]; cost: number } | null {
  const adj: Record<string, string[]> = {};
  for (const u of users) adj[u.id] = [];
  for (const [src, edges] of Object.entries(trustData)) {
    for (const tgt of Object.keys(edges)) {
      if (!adj[src]?.includes(tgt)) adj[src]?.push(tgt);
      if (!adj[tgt]) adj[tgt] = [];
      if (!adj[tgt].includes(src)) adj[tgt].push(src);
    }
  }

  const visited = new Set<string>();
  const prev: Record<string, string | null> = {};
  const queue: string[] = [source];
  visited.add(source);
  prev[source] = null;

  while (queue.length > 0) {
    const current = queue.shift()!;
    if (current === dest) {
      const path: string[] = [];
      let node: string | null = dest;
      while (node) {
        path.unshift(node);
        node = prev[node];
      }
      return { path, cost: path.length - 1 };
    }

    for (const neighbor of (adj[current] || [])) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        prev[neighbor] = current;
        queue.push(neighbor);
      }
    }
  }

  return null;
}

export default function RouteAnalysis() {
  const { users, trustData, getRelationshipScore } = useApp();
  const [source, setSource] = useState('');
  const [dest, setDest] = useState('');
  const [algo, setAlgo] = useState<Algorithm>('dijkstra');
  const [result, setResult] = useState<null | { path: string[]; cost: number; bfsCost: number; dijkstraCost: number; time: number }>(null);
  const [calculating, setCalculating] = useState(false);

  const handleCalculate = useCallback(() => {
    if (!source || !dest) return;
    setCalculating(true);
    setResult(null);

    setTimeout(() => {
      // Measure only the algorithms — the surrounding spinner delay is UX, not computation
      const startTime = performance.now();
      const dijkstraResult = dijkstra(users, trustData, getRelationshipScore, source, dest);
      const bfsResult = bfs(users, trustData, source, dest);
      const elapsed = +(performance.now() - startTime).toFixed(2);

      const activeResult = algo === 'dijkstra' ? dijkstraResult : bfsResult;

      if (activeResult) {
        setResult({
          path: activeResult.path,
          cost: activeResult.cost,
          bfsCost: bfsResult?.cost || 0,
          dijkstraCost: dijkstraResult?.cost || 0,
          time: elapsed,
        });
      }
      setCalculating(false);
    }, 800);
  }, [source, dest, algo, users, trustData, getRelationshipScore]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-50">Route Analysis</h1>
        <p className="text-slate-400 mt-1">Find optimal routes favoring users with high Admin Relationship Scores</p>
      </div>

      {/* Config Panel */}
      <div className="glass-panel p-6">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end">
          <div>
            <label className="block text-xs text-slate-400 mb-1.5 uppercase tracking-wider">Source Node</label>
            <select value={source} onChange={e => { setSource(e.target.value); setResult(null); }}
              className="w-full bg-slate-800/60 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50">
              <option value="">Select source...</option>
              {users.map(u => <option key={u.id} value={u.id}>{u.name} {u.id === ADMIN_USER_ID ? '(Root)' : `(P${u.priority})`}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1.5 uppercase tracking-wider">Destination Node</label>
            <select value={dest} onChange={e => { setDest(e.target.value); setResult(null); }}
              className="w-full bg-slate-800/60 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50">
              <option value="">Select destination...</option>
              {users.filter(u => u.id !== source).map(u => <option key={u.id} value={u.id}>{u.name} {u.id === ADMIN_USER_ID ? '(Root)' : `(P${u.priority})`}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1.5 uppercase tracking-wider">Algorithm</label>
            <select value={algo} onChange={e => setAlgo(e.target.value as Algorithm)}
              className="w-full bg-slate-800/60 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50">
              <option value="dijkstra">Admin-Weighted Path</option>
              <option value="bfs">Shortest Path (Hops)</option>
            </select>
          </div>
          <button onClick={handleCalculate} disabled={calculating || !source || !dest}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:text-slate-500 text-white font-semibold rounded-lg transition-colors">
            <Play className="w-4 h-4" /> {calculating ? 'Calculating...' : 'Calculate Route'}
          </button>
        </div>
      </div>

      {/* Calculating Spinner */}
      {calculating && (
        <div className="glass-panel p-12 flex flex-col items-center justify-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4" />
          <p className="text-slate-300 font-medium">Running routing algorithm...</p>
          <p className="text-sm text-slate-500 mt-1">Evaluating node traversal costs</p>
        </div>
      )}

      {/* Results */}
      {result && !calculating && (
        <div className="space-y-6">
          {/* Path Visualization */}
          <div className="glass-panel p-6">
            <h2 className="font-bold text-slate-200 flex items-center gap-2 mb-6">
              <RouteIcon className="w-5 h-5 text-blue-400" /> Optimal Route
            </h2>
            <div className="flex items-center justify-center gap-2 flex-wrap py-4">
              {result.path.map((nodeId, idx) => {
                const user = users.find(u => u.id === nodeId);
                const isRoot = user?.id === ADMIN_USER_ID;
                return (
                  <div key={nodeId} className="flex items-center gap-2">
                    <div className="flex flex-col items-center">
                      <div className={`w-16 h-16 rounded-full flex items-center justify-center font-bold text-white text-lg border-2 ${isRoot ? 'animate-pulse' : ''}`}
                        style={{
                          backgroundColor: PRIORITY_COLORS[user?.priority || 1] + '30',
                          borderColor: PRIORITY_COLORS[user?.priority || 1],
                          boxShadow: `0 0 15px ${PRIORITY_COLORS[user?.priority || 1]}40`,
                        }}>
                        {user?.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className={`text-xs mt-2 ${isRoot ? 'text-blue-400 font-bold' : 'text-slate-400'}`}>
                        {user?.name.split(' ')[0]}
                      </span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded mt-1 font-bold"
                        style={{ backgroundColor: PRIORITY_COLORS[user?.priority || 1] + '30', color: PRIORITY_COLORS[user?.priority || 1] }}>
                        {isRoot ? 'ROOT' : `P${user?.priority}`}
                      </span>
                    </div>
                    {idx < result.path.length - 1 && (
                      <div className="flex flex-col items-center mx-2">
                        <div className="w-16 h-0.5 bg-gradient-to-r from-blue-500 to-violet-500" />
                        <span className="text-xs text-slate-500 mt-1">hop</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="glass-card p-5 flex items-center gap-4">
              <div className="p-3 rounded-lg bg-blue-500/10 text-blue-400"><Footprints className="w-6 h-6" /></div>
              <div>
                <p className="text-sm text-slate-400">Path Length</p>
                <p className="text-2xl font-bold text-white">{result.path.length - 1} hops</p>
              </div>
            </div>
            <div className="glass-card p-5 flex items-center gap-4">
              <div className="p-3 rounded-lg bg-violet-500/10 text-violet-400"><Weight className="w-6 h-6" /></div>
              <div>
                <p className="text-sm text-slate-400">Total Route Cost</p>
                <p className="text-2xl font-bold text-white">{result.cost}</p>
              </div>
            </div>
            <div className="glass-card p-5 flex items-center gap-4">
              <div className="p-3 rounded-lg bg-emerald-500/10 text-emerald-400"><Clock className="w-6 h-6" /></div>
              <div>
                <p className="text-sm text-slate-400">Execution Time</p>
                <p className="text-2xl font-bold text-white">{result.time}ms</p>
              </div>
            </div>
          </div>

          {/* Algorithm Comparison */}
          <div className="glass-panel p-6">
            <h2 className="font-bold text-slate-200 mb-4">Algorithm Comparison</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className={`p-5 rounded-lg border transition-all ${algo === 'dijkstra' ? 'bg-blue-500/10 border-blue-500/30' : 'bg-slate-800/30 border-slate-700/30'}`}>
                <h3 className="font-bold text-slate-200 mb-2">Admin-Weighted Path (Dijkstra)</h3>
                <p className="text-sm text-slate-400 mb-3">Prefers nodes with high Admin Relationship</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-slate-400">Cost:</span><span className="text-white font-mono">{result.dijkstraCost}</span></div>
                  <div className="flex justify-between"><span className="text-slate-400">Node Weight:</span><span className="text-white font-mono">100 - Score</span></div>
                </div>
              </div>
              <div className={`p-5 rounded-lg border transition-all ${algo === 'bfs' ? 'bg-violet-500/10 border-violet-500/30' : 'bg-slate-800/30 border-slate-700/30'}`}>
                <h3 className="font-bold text-slate-200 mb-2">Shortest Path (BFS)</h3>
                <p className="text-sm text-slate-400 mb-3">Fewest-hops path (ignores relationship weights)</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-slate-400">Cost:</span><span className="text-white font-mono">{result.bfsCost} hops</span></div>
                  <div className="flex justify-between"><span className="text-slate-400">Node Weight:</span><span className="text-white font-mono">1</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Algorithm Info */}
      <div className="glass-panel p-6">
        <h2 className="font-bold text-slate-200 flex items-center gap-2 mb-3">
          <Info className="w-5 h-5 text-blue-400" /> How Routing Works
        </h2>
        <div className="bg-slate-800/50 rounded-lg p-4 font-mono text-sm text-slate-300 space-y-1">
          <p>Traversal Cost = 100 - RelationshipScore + 1</p>
          <p className="text-xs text-slate-500 mt-2">• The algorithm heavily prefers routing through nodes that are close to Admin</p>
          <p className="text-xs text-slate-500">• Interacting directly with Admin makes a node significantly cheaper to route through</p>
        </div>
      </div>
    </div>
  );
}
