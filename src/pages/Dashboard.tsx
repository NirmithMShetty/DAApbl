import { Users, MessageSquare, Network, ShieldAlert, Activity } from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, trend, color }: any) => (
  <div className="glass-card p-6 flex flex-col relative overflow-hidden group">
    <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full opacity-10 group-hover:scale-110 transition-transform duration-500`} style={{ backgroundColor: color }} />
    <div className="flex justify-between items-start mb-4">
      <div className="p-3 rounded-lg" style={{ backgroundColor: `${color}20`, color: color }}>
        <Icon className="w-6 h-6" />
      </div>
      <span className={`text-sm font-medium ${trend > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
        {trend > 0 ? '+' : ''}{trend}%
      </span>
    </div>
    <h3 className="text-slate-400 text-sm font-medium">{title}</h3>
    <p className="text-3xl font-bold text-slate-50 mt-1">{value}</p>
  </div>
);

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-50">Dashboard Overview</h1>
          <p className="text-slate-400 mt-1">Real-time metrics for the Trust-Based Routing Network</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard title="Total Users (Nodes)" value="1,248" icon={Users} trend={12.5} color="#3B82F6" />
        <StatCard title="Total Messages" value="45.2k" icon={MessageSquare} trend={8.2} color="#8B5CF6" />
        <StatCard title="Active Connections (Edges)" value="8,432" icon={Network} trend={5.1} color="#10B981" />
        <StatCard title="High Priority Inherited" value="342" icon={ShieldAlert} trend={-2.4} color="#EC4899" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[400px]">
        <div className="lg:col-span-2 glass-panel p-6 flex flex-col">
          <h2 className="text-lg font-bold text-slate-200 mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-blue-400" />
            Network Throughput
          </h2>
          <div className="flex-1 flex items-center justify-center border border-dashed border-slate-700 rounded-lg">
            {/* Chart placeholder */}
            <span className="text-slate-500">Message Throughput Line Chart</span>
          </div>
        </div>
        
        <div className="glass-panel p-6 flex flex-col">
          <h2 className="text-lg font-bold text-slate-200 mb-4">Top Trusted Relays</h2>
          <div className="flex-1 flex flex-col gap-4 overflow-y-auto pr-2 custom-scrollbar">
            {/* Relay list placeholder */}
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-slate-800/50 hover:bg-slate-800 transition-colors cursor-pointer border border-transparent hover:border-slate-700">
                <div className="w-10 h-10 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
                  U{i}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-200">User Node {i}</p>
                  <p className="text-xs text-slate-500">Priority 5 • Trust 98%</p>
                </div>
                <div className="text-emerald-400 text-sm font-medium">9.8</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
