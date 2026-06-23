import { MessageSquare, ShieldCheck, ListOrdered, Route as RouteIcon, BarChart3, Construction } from 'lucide-react';

const Placeholder = ({ title, icon: Icon, description }: any) => (
  <div className="h-[80vh] flex flex-col items-center justify-center text-center space-y-6 animate-fade-in">
    <div className="relative">
      <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full" />
      <div className="w-24 h-24 rounded-full glass-card flex items-center justify-center relative z-10 border border-blue-500/30">
        <Icon className="w-12 h-12 text-blue-400" />
      </div>
    </div>
    
    <div>
      <h1 className="text-3xl font-bold text-slate-50 mb-2">{title}</h1>
      <p className="text-slate-400 max-w-md mx-auto">{description}</p>
    </div>

    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-sm font-medium">
      <Construction className="w-4 h-4" />
      Under Construction
    </div>
  </div>
);

export const Messaging = () => <Placeholder title="Messaging System" icon={MessageSquare} description="Send and receive messages across the network. Priority inheritance logic executes here." />
export const Trust = () => <Placeholder title="Trust Management" icon={ShieldCheck} description="Monitor trust scores between nodes and configure threshold parameters for inheritance." />
export const Queue = () => <Placeholder title="Priority Queue" icon={ListOrdered} description="Live visualization of the message processing queue and dynamic priority reordering." />
export const Routing = () => <Placeholder title="Route Analysis" icon={RouteIcon} description="Calculate shortest paths using Dijkstra's algorithm modified with trust weights." />
export const Analytics = () => <Placeholder title="Network Analytics" icon={BarChart3} description="Performance metrics, delivery statistics, and highly trusted node leaderboards." />
