import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import AdminLogin from './pages/AdminLogin';
import AgentLogin from './pages/AgentLogin';
import AdminLayout from './pages/admin/AdminLayout';
import AdminLive from './pages/admin/AdminLive';
import AdminSessions from './pages/admin/AdminSessions';
import AdminAgents from './pages/admin/AdminAgents';
import AdminReports from './pages/admin/AdminReports';
import AgentLayout from './pages/agent/AgentLayout';
import AgentHome from './pages/agent/AgentHome';

function ProtectedAdmin({ children }) {
  const { user } = useAuth();
  if (!user || user.portalType !== 'admin') return <Navigate to="/admin/login" />;
  return children;
}

function ProtectedAgent({ children }) {
  const { user } = useAuth();
  if (!user || user.portalType !== 'agent') return <Navigate to="/agent/login" />;
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/admin/login" />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<ProtectedAdmin><AdminLayout /></ProtectedAdmin>}>
            <Route index element={<Navigate to="/admin/live" />} />
            <Route path="live" element={<AdminLive />} />
            <Route path="sessions" element={<AdminSessions />} />
            <Route path="agents" element={<AdminAgents />} />
            <Route path="reports" element={<AdminReports />} />
          </Route>
          <Route path="/agent/login" element={<AgentLogin />} />
          <Route path="/agent" element={<ProtectedAgent><AgentLayout /></ProtectedAgent>}>
            <Route index element={<AgentHome />} />
          </Route>
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
