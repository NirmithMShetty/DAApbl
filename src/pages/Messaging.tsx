import { useState } from 'react';
import { Send, MessageSquare, ArrowUpRight } from 'lucide-react';
import { USERS, MESSAGES, priorityColors, statusColors } from '../data/mockData';

export default function Messaging() {
  const [sender, setSender] = useState('');
  const [receiver, setReceiver] = useState('');
  const [content, setContent] = useState('');
  const [msgType, setMsgType] = useState('NORMAL');
  const [messages, setMessages] = useState(MESSAGES);

  const handleSend = () => {
    if (!sender || !receiver || !content) return;
    const senderUser = USERS.find(u => u.id === sender)!;
    const newMsg = {
      id: `m${messages.length + 1}`,
      sender, receiver, content,
      type: msgType,
      origPriority: senderUser.priority,
      inheritedPriority: null,
      status: 'PENDING',
      time: new Date().toLocaleTimeString('en-IN', { hour12: false }),
      relay: null,
    };
    setMessages([newMsg, ...messages]);
    setContent('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-50">Messaging System</h1>
        <p className="text-slate-400 mt-1">Route messages through the trust network with priority inheritance</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Compose Panel */}
        <div className="glass-panel p-6 space-y-5">
          <h2 className="font-bold text-slate-200 flex items-center gap-2">
            <Send className="w-5 h-5 text-blue-400" /> Compose Message
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-xs text-slate-400 mb-1.5 uppercase tracking-wider">Sender</label>
              <select value={sender} onChange={e => setSender(e.target.value)}
                className="w-full bg-slate-800/60 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50">
                <option value="">Select sender...</option>
                {USERS.map(u => <option key={u.id} value={u.id}>{u.name} (P{u.priority})</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1.5 uppercase tracking-wider">Receiver</label>
              <select value={receiver} onChange={e => setReceiver(e.target.value)}
                className="w-full bg-slate-800/60 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50">
                <option value="">Select receiver...</option>
                {USERS.filter(u => u.id !== sender).map(u => <option key={u.id} value={u.id}>{u.name} (P{u.priority})</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1.5 uppercase tracking-wider">Message Type</label>
              <select value={msgType} onChange={e => setMsgType(e.target.value)}
                className="w-full bg-slate-800/60 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50">
                <option value="NORMAL">Normal</option>
                <option value="URGENT">Urgent</option>
                <option value="ALERT">Alert</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1.5 uppercase tracking-wider">Content</label>
              <textarea value={content} onChange={e => setContent(e.target.value)}
                rows={3} placeholder="Type your message..."
                className="w-full bg-slate-800/60 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none" />
            </div>

            <button onClick={handleSend}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg transition-colors shadow-lg shadow-blue-500/20">
              <Send className="w-4 h-4" /> Send Message
            </button>
          </div>
        </div>

        {/* Message History */}
        <div className="lg:col-span-2 glass-panel p-6 overflow-hidden flex flex-col">
          <h2 className="font-bold text-slate-200 flex items-center gap-2 mb-4">
            <MessageSquare className="w-5 h-5 text-blue-400" /> Message History
          </h2>

          <div className="overflow-x-auto flex-1">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="text-xs text-slate-400 uppercase tracking-wider border-b border-slate-700/50">
                  <th className="py-3 px-2">Time</th>
                  <th className="py-3 px-2">Sender → Receiver</th>
                  <th className="py-3 px-2">Content</th>
                  <th className="py-3 px-2">Priority</th>
                  <th className="py-3 px-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {messages.map(msg => {
                  const sUser = USERS.find(u => u.id === msg.sender);
                  const rUser = USERS.find(u => u.id === msg.receiver);
                  return (
                    <tr key={msg.id} className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors">
                      <td className="py-3 px-2 text-slate-400 font-mono text-xs">{msg.time}</td>
                      <td className="py-3 px-2">
                        <div className="flex items-center gap-1 text-slate-200">
                          {sUser?.name?.split(' ')[0]}
                          <ArrowUpRight className="w-3 h-3 text-slate-500" />
                          {rUser?.name?.split(' ')[0]}
                        </div>
                      </td>
                      <td className="py-3 px-2 text-slate-300 max-w-[200px] truncate">{msg.content}</td>
                      <td className="py-3 px-2">
                        <div className="flex items-center gap-1.5">
                          <span className="inline-block w-2.5 h-2.5 rounded-full" style={{ backgroundColor: priorityColors[msg.origPriority] }} />
                          <span className="text-slate-300">P{msg.origPriority}</span>
                          {msg.inheritedPriority && (
                            <span className="text-xs px-1.5 py-0.5 rounded bg-pink-500/20 text-pink-400 border border-pink-500/30 ml-1"
                              style={{ boxShadow: '0 0 8px rgba(236,72,153,0.3)' }}>
                              →P{msg.inheritedPriority}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-2">
                        <span className={`text-xs px-2 py-1 rounded-full border font-medium ${statusColors[msg.status]}`}>
                          {msg.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
