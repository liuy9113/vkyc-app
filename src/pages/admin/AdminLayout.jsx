import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { Radio, List, Users, BarChart2, FileText, LogOut, KeyRound, ChevronRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const navItems = [
  { to: '/admin/live', icon: Radio, label: 'Live' },
  { to: '/admin/sessions', icon: List, label: 'Sessions' },
  { to: '/admin/agents', icon: Users, label: 'Agents' },
  { to: '/admin/reports', icon: BarChart2, label: 'Reports' },
  { to: '/admin/analytics', icon: FileText, label: 'Analytics' },
];

const s = {
  shell: { display:'flex', height:'100vh', overflow:'hidden', background:'#f8fafc' },
  sidebar: { width:'240px', flexShrink:0, background:'#fff', borderRight:'1px solid #e2e8f0', display:'flex', flexDirection:'column', height:'100vh' },
  logo: { padding:'20px 20px 16px', borderBottom:'1px solid #f1f5f9' },
  logoInner: { display:'flex', alignItems:'center', gap:'10px' },
  logoIcon: { width:'36px', height:'36px', background:'linear-gradient(135deg,#2176c7,#0d3d6e)', borderRadius:'10px', display:'flex', alignItems:'center', justifyContent:'center' },
  logoText: { fontSize:'16px', fontWeight:'700', color:'#0d3d6e' },
  profile: { margin:'12px', background:'linear-gradient(135deg,#e8f2fc,#f0f8ff)', borderRadius:'12px', padding:'14px' },
  profileLabel: { fontSize:'10px', fontWeight:'700', color:'#94a3b8', textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:'4px' },
  profileName: { fontSize:'13px', fontWeight:'600', color:'#1e293b', wordBreak:'break-all' },
  profileEmail: { fontSize:'12px', color:'#94a3b8', marginTop:'2px' },
  nav: { flex:1, padding:'8px', overflowY:'auto' },
  navLink: { display:'flex', alignItems:'center', gap:'12px', padding:'10px 14px', borderRadius:'10px', textDecoration:'none', color:'#64748b', fontSize:'14px', fontWeight:'500', marginBottom:'2px', transition:'all 0.15s' },
  navLinkActive: { background:'linear-gradient(135deg,#e8f2fc,#dbeafe)', color:'#1a5fa8', fontWeight:'600' },
  bottom: { padding:'12px', borderTop:'1px solid #f1f5f9' },
  bottomBtn: { display:'flex', alignItems:'center', gap:'10px', padding:'10px 14px', borderRadius:'10px', width:'100%', background:'none', border:'none', cursor:'pointer', color:'#64748b', fontSize:'14px', fontWeight:'500', transition:'all 0.15s', marginBottom:'2px' },
  main: { flex:1, overflow:'auto', display:'flex', flexDirection:'column' },
  header: { background:'#fff', borderBottom:'1px solid #e2e8f0', padding:'0 24px', height:'56px', display:'flex', alignItems:'center', justifyContent:'space-between', flexShrink:0 },
  breadcrumb: { display:'flex', alignItems:'center', gap:'8px', fontSize:'13px', color:'#94a3b8' },
  content: { flex:1, padding:'24px', overflow:'auto' },
};

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/admin/login'); };

  return (
    <div style={s.shell}>
      <aside style={s.sidebar}>
        <div style={s.logo}>
          <div style={s.logoInner}>
            <div style={s.logoIcon}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L4 7v10l8 5 8-5V7L12 2z" stroke="white" strokeWidth="1.8" strokeLinejoin="round"/>
                <path d="M12 12m-3 0a3 3 0 1 0 6 0 3 3 0 0 0-6 0" fill="rgba(255,255,255,0.7)"/>
              </svg>
            </div>
            <span style={s.logoText}>ePayLater</span>
          </div>
        </div>

        <div style={s.profile}>
          <div style={s.profileLabel}>Name</div>
          <div style={s.profileName}>{user?.username}</div>
          <div style={s.profileLabel} hidden>Email</div>
          <div style={s.profileEmail}>NA</div>
        </div>

        <nav style={s.nav}>
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink key={to} to={to} style={({ isActive }) => ({ ...s.navLink, ...(isActive ? s.navLinkActive : {}) })}>
              <Icon size={17}/>
              {label}
              {({ isActive }) => isActive && <ChevronRight size={14} style={{ marginLeft:'auto' }}/>}
            </NavLink>
          ))}
        </nav>

        <div style={s.bottom}>
          <button style={s.bottomBtn} onClick={handleLogout}
            onMouseEnter={e=>{ e.currentTarget.style.background='#fff5f5'; e.currentTarget.style.color='#e53e3e'; }}
            onMouseLeave={e=>{ e.currentTarget.style.background='none'; e.currentTarget.style.color='#64748b'; }}>
            <LogOut size={16}/> Logout
          </button>
          <button style={s.bottomBtn}
            onMouseEnter={e=>{ e.currentTarget.style.background='#f8fafc'; }}
            onMouseLeave={e=>{ e.currentTarget.style.background='none'; }}>
            <KeyRound size={16}/> Change Password
          </button>
          <div style={{ fontSize:'11px', color:'#cbd5e1', padding:'4px 14px' }}>
            @Admin · {new Date().toLocaleDateString('en-IN')}
          </div>
        </div>
      </aside>

      <main style={s.main}>
        <div style={s.content}>
          <Outlet />
        </div>
      </main>
    </div>
  );
}
