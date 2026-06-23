import { useState } from 'react';
import { Route as RouteIcon, Play, Clock, Weight, Footprints } from 'lucide-react';
import { USERS, ROUTES, priorityColors } from '../data/mockData';

type Algorithm = 'dijkstra' | 'bfs';

export default function RouteAnalysis() {
  const [source, setSource] = useState('');
  const [dest, setDest] = useState('');
  const [algo, setAlgo] = useState<Algorithm>('dijkstra');
  const [result, setResult] = useState<null | { path: string[]; cost: number; bfsCost: number; time: number }>(null);
  const [calculating, setCalculating] = useState(false);

  const handleCalculate = () => {
    if (!source || !dest) return;
    setCalculating(true);
    setResult(null);

    // Simulate algorithm execution time
    setTimeout(() => {
      const routeResult = ROUTES[source]?.[dest] || null;
      setResult(routeResult);
      setCalculating(false);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-50">Route Analysis</h1>
        <p className="text-slate-400 mt-1">Find shortest trust-weighted paths using BFS and Dijkstra's algorithm</p>
      </div>

      {/* Config Panel */}
      <div className="glass-panel p-6">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end">
          <div>
            <label className="block text-xs text-slate-400 mb-1.5 uppercase tracking-wider">Source Node</label>
            <select value={source} onChange={e => { setSource(e.target.value); setResult(null); }}
              className="w-full bg-slate-800/60 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50">
              <option value="">Select source...</option>
              {USERS.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1.5 uppercase tracking-wider">Destination Node</label>
            <select value={dest} onChange={e => { setDest(e.target.value); setResult(null); }}
              className="w-full bg-slate-800/60 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50">
              <option value="">Select destination...</option>
              {USERS.filter(u => u.id !== source).map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1.5 uppercase tracking-wider">Algorithm</label>
            <select value={algo} onChange={e => setAlgo(e.target.value as Algorithm)}
              className="w-full bg-slate-800/60 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50">
              <option value="dijkstra">Dijkstra's Algorithm</option>
              <option value="bfs">BFS (Unweighted)</option>
            </select>
          </div>
          <button onClick={handleCalculate} disabled={calculating || !source || !dest}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:text-slate-500 text-white font-semibold rounded-lg transition-colors">
            <Play className="w-4 h-4" /> {calculating ? 'Calculating...' : 'Calculate Route'}
          </button>
        </div>
      </div>

      {/* Results */}
      {calculating && (
        <div className="glass-panel p-12 flex flex-col items-center justify-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4" />
          <p className="text-slate-300 font-medium">Running {algo === 'dijkstra' ? "Dijkstra's" : 'BFS'} algorithm...</p>
          <p className="text-sm text-slate-500 mt-1">Evaluating trust-weighted edge costs</p>
        </div>
      )}

      {result && !calculating && (
        <div className="space-y-6">
          {/* Path Visualization */}
          <div className="glass-panel p-6">
            <h2 className="font-bold text-slate-200 flex items-center gap-2 mb-6">
              <RouteIcon className="w-5 h-5 text-blue-400" /> Optimal Route
            </h2>
            <div className="flex items-center justify-center gap-2 flex-wrap py-4">
              {result.path.map((nodeId, idx) => {
                const user = USERS.find(u => u.id === nodeId);
                return (
                  <div key={nodeId} className="flex items-center gap-2">
                    <div className="flex flex-col items-center">
                      <div className="w-16 h-16 rounded-full flex items-center justify-center font-bold text-white text-lg border-2"
                        style={{
                          backgroundColor: priorityColors[user?.priority || 1] + '30',
                          borderColor: priorityColors[user?.priority || 1],
                          boxShadow: `0 0 15px ${priorityColors[user?.priority || 1]}40`,
                        }}>
                        {user?.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="text-xs text-slate-400 mt-2">{user?.name.split(' ')[0]}</span>
                      <span className="text-xs px-1.5 py-0.5 rounded mt-1"
                        style={{ backgroundColor: priorityColors[user?.priority || 1] + '30', color: priorityColors[user?.priority || 1] }}>
                        P{user?.priority}
                      </span>
                    </div>
                    {idx < result.path.length - 1 && (
                      <div className="flex flex-col items-center mx-2">
                        <div className="w-16 h-0.5 bg-gradient-to-r from-blue-500 to-violet-500" />
                        <span className="text-xs text-slate-500 mt-1">trust edge</span>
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
                <p className="text-sm text-slate-400">{algo === 'dijkstra' ? 'Dijkstra Cost' : 'BFS Cost'}</p>
                <p className="text-2xl font-bold text-white">{algo === 'dijkstra' ? result.cost.toFixed(2) : result.bfsCost}</p>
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

          {/* Algorithm comparison */}
          <div className="glass-panel p-6">
            <h2 className="font-bold text-slate-200 mb-4">Algorithm Comparison</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className={`p-5 rounded-lg border transition-all ${algo === 'dijkstra' ? 'bg-blue-500/10 border-blue-500/30' : 'bg-slate-800/30 border-slate-700/30'}`}>
                <h3 className="font-bold text-slate-200 mb-2">Dijkstra's Algorithm</h3>
                <p className="text-sm text-slate-400 mb-3">Trust-weighted shortest path</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-slate-400">Cost:</span><span className="text-white font-mono">{result.cost.toFixed(2)}</span></div>
                  <div className="flex justify-between"><span className="text-slate-400">Hops:</span><span className="text-white font-mono">{result.path.length - 1}</span></div>
                  <div className="flex justify-between"><span className="text-slate-400">Time Complexity:</span><span className="text-white font-mono">O((V+E) log V)</span></div>
                </div>
              </div>
              <div className={`p-5 rounded-lg border transition-all ${algo === 'bfs' ? 'bg-violet-500/10 border-violet-500/30' : 'bg-slate-800/30 border-slate-700/30'}`}>
                <h3 className="font-bold text-slate-200 mb-2">BFS (Unweighted)</h3>
                <p className="text-sm text-slate-400 mb-3">Fewest-hops path (ignores trust weights)</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-slate-400">Cost:</span><span className="text-white font-mono">{result.bfsCost}</span></div>
                  <div className="flex justify-between"><span className="text-slate-400">Hops:</span><span className="text-white font-mono">{result.path.length - 1}</span></div>
                  <div className="flex justify-between"><span className="text-slate-400">Time Complexity:</span><span className="text-white font-mono">O(V + E)</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {!result && !calculating && source && dest && (
        <div className="glass-panel p-12 text-center">
          <RouteIcon className="w-16 h-16 text-slate-600 mx-auto mb-4" />
          <p className="text-slate-400 text-lg">Click "Calculate Route" to find the optimal path.</p>
          <p className="text-sm text-slate-500 mt-1">Try: Charlie → Alice, or Bob → Hannah</p>
        </div>
      )}
    </div>
  );
}
