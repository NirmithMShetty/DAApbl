import { UserPlus, Search, Filter, Edit2, Trash2, History } from 'lucide-react';
import { useState } from 'react';

const DUMMY_USERS = [
  { id: '1', name: 'Alice Smith', priority: 5, connections: 12, status: 'Active' },
  { id: '2', name: 'Bob Johnson', priority: 2, connections: 5, status: 'Active' },
  { id: '3', name: 'Charlie Davis', priority: 1, connections: 2, status: 'Inactive' },
  { id: '4', name: 'Diana Prince', priority: 4, connections: 18, status: 'Active' },
  { id: '5', name: 'Evan Wright', priority: 3, connections: 8, status: 'Active' },
  { id: '6', name: 'Fiona Gallagher', priority: 5, connections: 24, status: 'Active' },
];

const priorityColors: Record<number, string> = {
  1: 'bg-slate-500 text-slate-100',
  2: 'bg-emerald-500 text-emerald-100',
  3: 'bg-yellow-500 text-yellow-100',
  4: 'bg-orange-500 text-orange-100',
  5: 'bg-red-500 text-red-100',
};

export default function Users() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-50">User Management</h1>
          <p className="text-slate-400 mt-1">Manage nodes and their base priority levels</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors font-medium shadow-lg shadow-blue-500/20">
          <UserPlus className="w-4 h-4" />
          Add User
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search users by name or ID..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-800/50 border border-glass-border rounded-lg pl-10 pr-4 py-2.5 text-sm text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 glass-panel hover:bg-slate-800 transition-colors text-slate-300 rounded-lg text-sm font-medium">
          <Filter className="w-4 h-4" />
          Filter by Priority
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {DUMMY_USERS.map((user) => (
          <div key={user.id} className="glass-card p-5 group relative">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-slate-700 flex items-center justify-center text-lg font-bold border border-slate-600">
                  {user.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h3 className="font-bold text-slate-200">{user.name}</h3>
                  <span className="text-xs text-slate-400">ID: {user.id.padStart(4, '0')}</span>
                </div>
              </div>
              <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${priorityColors[user.priority]}`}>
                P{user.priority}
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-5 pb-5 border-b border-glass-border">
              <div>
                <p className="text-xs text-slate-400 mb-1">Connections</p>
                <p className="font-semibold text-slate-200">{user.connections}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 mb-1">Status</p>
                <p className="font-semibold text-emerald-400">{user.status}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium rounded-md transition-colors">
                <Edit2 className="w-4 h-4" /> Edit
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium rounded-md transition-colors">
                <History className="w-4 h-4" /> History
              </button>
              <button className="w-10 h-10 flex items-center justify-center bg-slate-800 hover:bg-red-500/20 text-slate-400 hover:text-red-400 rounded-md transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
