import { useState, useEffect } from 'react';
import { ListOrdered, ArrowUp, Clock, CheckCircle, Zap } from 'lucide-react';
import { USERS, MESSAGES, priorityColors, statusColors } from '../data/mockData';

export default function PriorityQueue() {
  const [queue, setQueue] = useState(() => {
    return [...MESSAGES]
      .filter(m => m.status !== 'DELIVERED')
      .sort((a, b) => {
        const pA = a.inheritedPriority || a.origPriority;
        const pB = b.inheritedPriority || b.origPriority;
        return pB - pA; // Higher priority first
      });
  });

  const delivered = MESSAGES.filter(m => m.status === 'DELIVERED');

  // Simulate queue processing
  const [processing, setProcessing] = useState(false);

  const processNext = () => {
    if (queue.length === 0) return;
    setProcessing(true);
    setTimeout(() => {
      setQueue(prev => prev.slice(1));
      setProcessing(false);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-50">Priority Queue Monitor</h1>
          <p className="text-slate-400 mt-1">Real-time message processing queue with priority ordering</p>
        </div>
        <button onClick={processNext} disabled={processing || queue.length === 0}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:text-slate-500 text-white font-semibold rounded-lg transition-colors">
          <Zap className="w-4 h-4" /> {processing ? 'Processing...' : 'Process Next'}
        </button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card p-5 flex items-center gap-4">
          <div className="p-3 rounded-lg bg-blue-500/10 text-blue-400"><ListOrdered className="w-6 h-6" /></div>
          <div>
            <p className="text-sm text-slate-400">Pending</p>
            <p className="text-2xl font-bold text-white">{queue.length}</p>
          </div>
        </div>
        <div className="glass-card p-5 flex items-center gap-4">
          <div className="p-3 rounded-lg bg-emerald-500/10 text-emerald-400"><CheckCircle className="w-6 h-6" /></div>
          <div>
            <p className="text-sm text-slate-400">Delivered</p>
            <p className="text-2xl font-bold text-white">{delivered.length + (MESSAGES.length - queue.length - delivered.length)}</p>
          </div>
        </div>
        <div className="glass-card p-5 flex items-center gap-4">
          <div className="p-3 rounded-lg bg-pink-500/10 text-pink-400"><ArrowUp className="w-6 h-6" /></div>
          <div>
            <p className="text-sm text-slate-400">Inherited Priority</p>
            <p className="text-2xl font-bold text-white">{queue.filter(m => m.inheritedPriority).length}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Queue Visualization */}
        <div className="lg:col-span-2 glass-panel p-6">
          <h2 className="font-bold text-slate-200 flex items-center gap-2 mb-5">
            <ListOrdered className="w-5 h-5 text-blue-400" /> Queue Order (Highest Priority First)
          </h2>

          {queue.length === 0 ? (
            <div className="h-48 flex flex-col items-center justify-center text-slate-500">
              <CheckCircle className="w-12 h-12 mb-3 text-emerald-500" />
              <p className="text-lg font-semibold text-emerald-400">Queue Empty!</p>
              <p className="text-sm">All messages have been processed.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {queue.map((msg, idx) => {
                const effectivePriority = msg.inheritedPriority || msg.origPriority;
                const sUser = USERS.find(u => u.id === msg.sender);
                const rUser = USERS.find(u => u.id === msg.receiver);
                return (
                  <div key={msg.id}
                    className={`flex items-center gap-4 p-4 rounded-lg border transition-all duration-500 ${
                      idx === 0 && processing
                        ? 'bg-blue-500/10 border-blue-500/30 scale-[1.02]'
                        : 'bg-slate-800/40 border-slate-700/30 hover:bg-slate-800/60'
                    }`}
                    style={idx === 0 && processing ? { boxShadow: '0 0 20px rgba(59,130,246,0.2)' } : {}}>
                    {/* Position */}
                    <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-sm font-bold text-slate-300 shrink-0">
                      {idx + 1}
                    </div>

                    {/* Priority Bar */}
                    <div className="w-2 h-12 rounded-full shrink-0"
                      style={{
                        backgroundColor: msg.inheritedPriority ? '#EC4899' : priorityColors[effectivePriority],
                        boxShadow: msg.inheritedPriority ? '0 0 10px rgba(236,72,153,0.4)' : 'none',
                      }} />

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-slate-200 font-medium truncate">{msg.content}</p>
                      <p className="text-xs text-slate-500">{sUser?.name} → {rUser?.name}</p>
                    </div>

                    {/* Priority Badge */}
                    <div className="text-right shrink-0">
                      {msg.inheritedPriority ? (
                        <div className="flex items-center gap-1">
                          <span className="text-xs text-slate-500 line-through">P{msg.origPriority}</span>
                          <span className="text-xs px-2 py-1 rounded bg-pink-500/20 text-pink-400 border border-pink-500/30 font-bold"
                            style={{ boxShadow: '0 0 8px rgba(236,72,153,0.3)' }}>
                            P{msg.inheritedPriority} ✦
                          </span>
                        </div>
                      ) : (
                        <span className="text-xs px-2 py-1 rounded font-bold text-slate-300"
                          style={{ backgroundColor: priorityColors[effectivePriority] + '30', color: priorityColors[effectivePriority] }}>
                          P{effectivePriority}
                        </span>
                      )}
                    </div>

                    {/* Status */}
                    <span className={`text-xs px-2 py-1 rounded-full border font-medium shrink-0 ${statusColors[msg.status]}`}>
                      {msg.status}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Delivered Log */}
        <div className="glass-panel p-6">
          <h2 className="font-bold text-slate-200 flex items-center gap-2 mb-5">
            <CheckCircle className="w-5 h-5 text-emerald-400" /> Delivered Log
          </h2>
          <div className="space-y-3">
            {delivered.map(msg => {
              const sUser = USERS.find(u => u.id === msg.sender);
              return (
                <div key={msg.id} className="p-3 rounded-lg bg-slate-800/30 border border-slate-700/20">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm text-slate-300 font-medium">{sUser?.name}</p>
                    <span className="text-xs text-emerald-400 flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" /> {msg.time}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 truncate">{msg.content}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
