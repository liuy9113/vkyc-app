import React, { createContext, useContext, useState } from 'react';

export const AuthContext = createContext(null);

export const MOCK_USERS = {
  admin: [
    { username: 'epaylater_uat_admin', password: 'admin123', role: 'admin', domain: 'epaylater_uat', name: 'EPL Admin' },
  ],
  agent: [
    { username: 'epaylater_uat_agent_1', password: 'agent123', role: 'agent', domain: 'epaylater_uat', name: 'Agent 1' },
    { username: 'epaylater_uat_agent_2', password: 'agent123', role: 'agent', domain: 'epaylater_uat', name: 'Agent 2' },
    { username: 'epaylater_uat_agent_5', password: 'agent123', role: 'agent', domain: 'epaylater_uat', name: 'Agent 5' },
    { username: 'epaylater_uat_agent_6', password: 'agent123', role: 'agent', domain: 'epaylater_uat', name: 'Agent 6' },
  ]
};

export const MOCK_SESSIONS = [
  { id: 'S001', customerId: 'CUST_001', name: 'Rajesh Kumar', mobile: '9876543210', email: 'rajesh@gmail.com', status: 'completed', outcome: 'SUCCESS', agentId: 'epaylater_uat_agent_1', createdAt: '2025-03-26 10:20', completedAt: '2025-03-26 10:45', duration: '25 min' },
  { id: 'S002', customerId: 'CUST_002', name: 'Priya Sharma', mobile: '9845123456', email: 'priya@gmail.com', status: 'in_progress', outcome: null, agentId: 'epaylater_uat_agent_2', createdAt: '2025-03-26 11:00', completedAt: null, duration: '—' },
  { id: 'S003', customerId: 'CUST_003', name: 'Amit Patel', mobile: '9712345678', email: 'amit@gmail.com', status: 'waiting', outcome: null, agentId: null, createdAt: '2025-03-26 11:15', completedAt: null, duration: '—' },
  { id: 'S004', customerId: 'CUST_004', name: 'Sunita Rao', mobile: '9632145789', email: 'sunita@gmail.com', status: 'completed', outcome: 'FAILURE', agentId: 'epaylater_uat_agent_5', createdAt: '2025-03-26 09:00', completedAt: '2025-03-26 09:22', duration: '22 min' },
  { id: 'S005', customerId: 'CUST_005', name: 'Vikram Singh', mobile: '9512345670', email: 'vikram@gmail.com', status: 'completed', outcome: 'SUCCESS', agentId: 'epaylater_uat_agent_6', createdAt: '2025-03-26 08:30', completedAt: '2025-03-26 08:58', duration: '28 min' },
];

export const MOCK_AGENTS = [
  { id: 'agent_shivam', name: 'Shivam', role: ['Agent', 'Auditor'], status: 'offline', lockStatus: 'unlocked', userId: null, sessionId: null, lastActive: 'N/A', availability: 'Free' },
  { id: 'epaylater_uat_admin', name: 'EPL Admin', role: ['Agent', 'Auditor'], status: 'logged_in', lockStatus: 'unlocked', userId: null, sessionId: null, lastActive: 'N/A', availability: 'Free' },
  { id: 'epaylater_uat_agent_1', name: 'Agent 1', role: ['Agent', 'Auditor'], status: 'logged_in', lockStatus: 'unlocked', userId: null, sessionId: 'f7b78ce7-542d-4438-91ae-82407c62b001', lastActive: 'N/A', availability: 'Free' },
  { id: 'epaylater_uat_agent_2', name: 'Agent 2', role: ['Agent'], status: 'live', lockStatus: 'unlocked', userId: null, sessionId: '2763137f-617b-4dcc-8498-7e9ee2b03dba', lastActive: 'N/A', availability: 'Busy' },
  { id: 'epaylater_uat_agent_3', name: 'Agent 3', role: ['Agent'], status: 'logged_in', lockStatus: 'unlocked', userId: null, sessionId: '119ed9e6-6962-4d3d-81ad-2378f3b50ac7', lastActive: 'N/A', availability: 'Free' },
  { id: 'epaylater_uat_agent_4', name: 'Agent 4', role: ['Agent', 'Auditor'], status: 'logged_in', lockStatus: 'unlocked', userId: null, sessionId: 'fa7edf1e-6101-4cce-bc92-309083c59ce8', lastActive: 'N/A', availability: 'Free' },
  { id: 'epaylater_uat_agent_5', name: 'Agent 5', role: ['Agent'], status: 'logged_in', lockStatus: 'unlocked', userId: '7019530849', sessionId: '3dda02bb-7728-453c-a22e-efe20e1e74b1', lastActive: 'N/A', availability: 'Free' },
  { id: 'epaylater_uat_agent_6', name: 'Agent 6', role: ['Agent'], status: 'logged_in', lockStatus: 'unlocked', userId: null, sessionId: null, lastActive: 'N/A', availability: 'Free' },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (portalType, domain, username, password) => {
    const list = portalType === 'admin' ? MOCK_USERS.admin : MOCK_USERS.agent;
    const found = list.find(u => u.username === username && u.password === password && u.domain === domain);
    if (found) { setUser({ ...found, portalType }); return { success: true }; }
    return { success: false, error: 'Invalid credentials' };
  };

  const logout = () => setUser(null);

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
