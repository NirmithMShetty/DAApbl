import { useState } from 'react';
import { ShieldCheck, ArrowRightLeft, TrendingUp } from 'lucide-react';
import { USERS, TRUST_DATA } from '../data/mockData';

export default function TrustManagement() {
  const [userA, setUserA] = useState('u1');
  const [userB, setUserB] = useState('u2');

  const trustInfo = TRUST_DATA[userA]?.[userB] || TRUST_DATA[userB]?.[userA] || null;
  const userAData = USERS.find(u => u.id === userA);
  const userBData = USERS.find(u => u.id === userB);

  const TRUST_THRESHOLD = 70;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-50">Trust Management</h1>
        <p className="text-slate-400 mt-1">Explore trust relationships and relay eligibility between nodes</p>
      </div>

      {/* Selector */}
      <div className="glass-panel p-6">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="flex-1 w-full">
            <label className="block text-xs text-slate-400 mb-1.5 uppercase tracking-wider">User A</label>
            <select value={userA} onChange={e => setUserA(e.target.value)}
              className="w-full bg-slate-800/60 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50">
              {USERS.map(u => <option key={u.id} value={u.id}>{u.name} (P{u.priority})</option>)}
            </select>
          </div>
          <ArrowRightLeft className="w-6 h-6 text-slate-500 mt-5 shrink-0" />
          <div className="flex-1 w-full">
            <label className="block text-xs text-slate-400 mb-1.5 uppercase tracking-wider">User B</label>
            <select value={userB} onChange={e => setUserB(e.target.value)}
              className="w-full bg-slate-800/60 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50">
              {USERS.filter(u => u.id !== userA).map(u => <option key={u.id} value={u.id}>{u.name} (P{u.priority})</option>)}
            </select>
          </div>
        </div>
      </div>

      {!trustInfo ? (
        <div className="glass-panel p-12 text-center">
          <ShieldCheck className="w-16 h-16 text-slate-600 mx-auto mb-4" />
          <p className="text-slate-400 text-lg">No direct trust relationship between these users.</p>
          <p className="text-slate-500 text-sm mt-1">Try selecting Alice ↔ Bob or Diana ↔ Hannah.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {/* Trust Score Gauge */}
          <div className="glass-panel p-6 flex flex-col items-center justify-center">
            <p className="text-xs text-slate-400 uppercase tracking-wider mb-4">Trust Score</p>
            <div className="relative w-32 h-32">
              <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke={trustInfo.score >= TRUST_THRESHOLD ? '#10B981' : '#EAB308'}
                  strokeWidth="3"
                  strokeDasharray={`${trustInfo.score}, 100`}
                  strokeLinecap="round"
                  style={{ filter: `drop-shadow(0 0 6px ${trustInfo.score >= TRUST_THRESHOLD ? 'rgba(16,185,129,0.5)' : 'rgba(234,179,8,0.5)'})` }} />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-white">{trustInfo.score}</span>
                <span className="text-xs text-slate-400">/ 100</span>
              </div>
            </div>
          </div>

          {/* Communication Count */}
          <div className="glass-panel p-6 flex flex-col items-center justify-center">
            <p className="text-xs text-slate-400 uppercase tracking-wider mb-3">Communications</p>
            <p className="text-5xl font-bold text-white mb-1">{trustInfo.comms}</p>
            <p className="text-sm text-slate-500">Total messages exchanged</p>
          </div>

          {/* Trust Threshold */}
          <div className="glass-panel p-6 flex flex-col items-center justify-center">
            <p className="text-xs text-slate-400 uppercase tracking-wider mb-3">Threshold Status</p>
            <div className="w-full bg-slate-800 rounded-full h-3 mb-3">
              <div className="h-3 rounded-full transition-all duration-700"
                style={{
                  width: `${trustInfo.score}%`,
                  backgroundColor: trustInfo.score >= TRUST_THRESHOLD ? '#10B981' : '#EAB308',
                  boxShadow: `0 0 10px ${trustInfo.score >= TRUST_THRESHOLD ? 'rgba(16,185,129,0.4)' : 'rgba(234,179,8,0.4)'}`,
                }} />
            </div>
            <p className="text-sm text-slate-400">
              {trustInfo.score >= TRUST_THRESHOLD
                ? <span className="text-emerald-400 font-semibold">Above Threshold ({TRUST_THRESHOLD})</span>
                : <span className="text-yellow-400 font-semibold">{TRUST_THRESHOLD - trustInfo.score} points below threshold</span>}
            </p>
          </div>

          {/* Relay Status */}
          <div className="glass-panel p-6 flex flex-col items-center justify-center">
            <p className="text-xs text-slate-400 uppercase tracking-wider mb-3">Trusted Relay</p>
            {trustInfo.score >= TRUST_THRESHOLD ? (
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-500 flex items-center justify-center mx-auto mb-3"
                  style={{ boxShadow: '0 0 20px rgba(16,185,129,0.3)' }}>
                  <ShieldCheck className="w-8 h-8 text-emerald-400" />
                </div>
                <p className="text-emerald-400 font-bold">ELIGIBLE</p>
                <p className="text-xs text-slate-500 mt-1">Can inherit priority from {userAData?.priority! > userBData?.priority! ? userAData?.name : userBData?.name}</p>
              </div>
            ) : (
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-slate-700/50 border-2 border-slate-600 flex items-center justify-center mx-auto mb-3">
                  <ShieldCheck className="w-8 h-8 text-slate-500" />
                </div>
                <p className="text-slate-400 font-bold">NOT ELIGIBLE</p>
                <p className="text-xs text-slate-500 mt-1">Increase communication to build trust</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Trust Growth Chart */}
      {trustInfo && (
        <div className="glass-panel p-6">
          <h2 className="font-bold text-slate-200 flex items-center gap-2 mb-6">
            <TrendingUp className="w-5 h-5 text-blue-400" /> Trust Growth Over Time
          </h2>
          <div className="h-48 flex items-end gap-2">
            {trustInfo.history.map((val, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <span className="text-xs text-slate-400">{val}</span>
                <div
                  className="w-full rounded-t-md transition-all duration-500"
                  style={{
                    height: `${(val / 100) * 160}px`,
                    background: val >= TRUST_THRESHOLD
                      ? 'linear-gradient(to top, #10B981, #34D399)'
                      : 'linear-gradient(to top, #3B82F6, #60A5FA)',
                    boxShadow: val >= TRUST_THRESHOLD
                      ? '0 0 10px rgba(16,185,129,0.3)'
                      : '0 0 10px rgba(59,130,246,0.3)',
                  }}
                />
                <span className="text-xs text-slate-500">T{i + 1}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 border-t border-slate-700/50 pt-3 flex items-center gap-4 text-xs text-slate-400">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-1.5 rounded bg-blue-500" /> Below Threshold
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-1.5 rounded bg-emerald-500" /> Above Threshold ({TRUST_THRESHOLD})
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
