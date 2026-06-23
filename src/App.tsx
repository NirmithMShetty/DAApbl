import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Shell from './components/layout/Shell';
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';
import NetworkGraph from './pages/NetworkGraph';
import Landing from './pages/Landing';
import { Messaging, Trust, Queue, Routing, Analytics } from './pages/Placeholders';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/app" element={<Shell />}>
          <Route index element={<Dashboard />} />
          <Route path="users" element={<Users />} />
          <Route path="network" element={<NetworkGraph />} />
          <Route path="messaging" element={<Messaging />} />
          <Route path="trust" element={<Trust />} />
          <Route path="queue" element={<Queue />} />
          <Route path="routing" element={<Routing />} />
          <Route path="analytics" element={<Analytics />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  )
}

export default App;
