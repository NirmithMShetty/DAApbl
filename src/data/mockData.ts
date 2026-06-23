// Shared mock data used across all pages
export const USERS = [
  { id: 'u1', name: 'Alice Smith',    priority: 5, color: '#EF4444' },
  { id: 'u2', name: 'Bob Johnson',    priority: 2, color: '#10B981' },
  { id: 'u3', name: 'Charlie Davis',  priority: 1, color: '#64748B' },
  { id: 'u4', name: 'Diana Prince',   priority: 4, color: '#F97316' },
  { id: 'u5', name: 'Evan Wright',    priority: 3, color: '#EAB308' },
  { id: 'u6', name: 'Fiona Gallagher',priority: 5, color: '#EF4444' },
  { id: 'u7', name: 'George Miller',  priority: 2, color: '#10B981' },
  { id: 'u8', name: 'Hannah Lee',     priority: 4, color: '#F97316' },
];

export const TRUST_DATA: Record<string, Record<string, { score: number; comms: number; history: number[] }>> = {
  u1: { u2: { score: 87, comms: 142, history: [20,35,50,60,70,80,85,87] },
        u4: { score: 62, comms: 89,  history: [10,20,30,40,50,55,60,62] },
        u6: { score: 95, comms: 210, history: [30,50,65,75,82,88,92,95] } },
  u2: { u3: { score: 44, comms: 55,  history: [5,10,20,28,35,38,41,44] },
        u5: { score: 71, comms: 113, history: [15,25,40,52,60,65,68,71] } },
  u4: { u5: { score: 58, comms: 76,  history: [8,18,30,40,48,52,55,58] },
        u8: { score: 79, comms: 128, history: [20,30,45,56,65,70,75,79] } },
};

export const MESSAGES = [
  { id: 'm1', sender: 'u3', receiver: 'u1', content: 'Can you review my proposal?', type: 'NORMAL',  origPriority: 1, inheritedPriority: 5, status: 'DELIVERED',  time: '19:28:11', relay: 'u1' },
  { id: 'm2', sender: 'u2', receiver: 'u8', content: 'Meeting at 3PM confirmed.',   type: 'URGENT',  origPriority: 2, inheritedPriority: null, status: 'ROUTING',  time: '19:29:45', relay: null },
  { id: 'm3', sender: 'u5', receiver: 'u4', content: 'System alert: CPU at 90%.',   type: 'ALERT',   origPriority: 3, inheritedPriority: null, status: 'PENDING',  time: '19:31:02', relay: null },
  { id: 'm4', sender: 'u3', receiver: 'u6', content: 'Project update attached.',    type: 'NORMAL',  origPriority: 1, inheritedPriority: 5, status: 'IN_QUEUE', time: '19:31:40', relay: 'u6' },
  { id: 'm5', sender: 'u7', receiver: 'u1', content: 'Urgent: Server down!',        type: 'ALERT',   origPriority: 2, inheritedPriority: null, status: 'DELIVERED', time: '19:27:10', relay: null },
];

export const ROUTES: Record<string, Record<string, { path: string[]; cost: number; bfsCost: number; time: number }>> = {
  u3: {
    u1: { path: ['u3','u2','u1'],    cost: 1.8, bfsCost: 2, time: 4  },
    u6: { path: ['u3','u2','u1','u6'], cost: 2.1, bfsCost: 3, time: 6 },
    u8: { path: ['u3','u5','u4','u8'], cost: 2.6, bfsCost: 3, time: 7 },
  },
  u2: {
    u4: { path: ['u2','u5','u4'],    cost: 1.5, bfsCost: 2, time: 3  },
    u8: { path: ['u2','u5','u4','u8'], cost: 2.2, bfsCost: 3, time: 5 },
  },
  u7: {
    u1: { path: ['u7','u2','u1'],    cost: 1.9, bfsCost: 2, time: 4  },
    u6: { path: ['u7','u2','u1','u6'], cost: 2.4, bfsCost: 3, time: 6 },
  },
};

export const priorityColors: Record<number, string> = {
  1: '#64748B', 2: '#10B981', 3: '#EAB308', 4: '#F97316', 5: '#EF4444',
};

export const statusColors: Record<string, string> = {
  PENDING:   'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
  IN_QUEUE:  'text-blue-400   bg-blue-400/10   border-blue-400/20',
  ROUTING:   'text-orange-400 bg-orange-400/10 border-orange-400/20',
  DELIVERED: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
};
