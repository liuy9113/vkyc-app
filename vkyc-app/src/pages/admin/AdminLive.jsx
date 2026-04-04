import React, { useState, useEffect } from 'react';
import { Eye, RefreshCw, Circle } from 'lucide-react';
import { MOCK_AGENTS } from '../../context/AuthContext';

const STATUS_COLOR = {
  logged_in: { bg:'#e8f2fc', color:'#1a5fa8', label:'Logged In' },
  live: { bg:'#eafaf1', color:'#2d9c5a', label:'Go Live' },
  offline: { bg:'#f1f5f9', color:'#94a3b8', label:'Offline' },
};

const s = {
  page: { display:'flex', gap:'20px', height:'calc(100vh - 90px)' },
  queue: { width:'220px', flexShrink:0 },
  queueCard: { background:'#fff', borderRadius:'14px', border:'1px solid #e2e8f0', overflow:'hidden', boxShadow:'0 2px 8px rgba(0,0,0,0.05)' },
  queueHeader: { background:'linear-gradient(135deg,#1a5fa8,#0d3d6e)', padding:'14px 18px', display:'flex', alignItems:'center', justifyContent:'space-between' },
  queueTitle: { color:'#fff', fontSize:'14px', fontWeight:'600' },
  viewBtn: { background:'rgba(255,255,255,0.2)', border:'none', borderRadius:'6px', color:'#fff', padding:'4px 12px', fontSize:'12px', fontWeight:'600', cursor:'pointer' },
  queueBody: { padding:'0' },
  queueRow: { display:'flex', justifyContent:'space-between', padding:'12px 18px', borderBottom:'1px solid #f1f5f9', fontSize:'13px' },
  queueLabel: { color:'#64748b', fontWeight:'500' },
  queueCount: { color:'#1e293b', fontWeight:'600' },
  main: { flex:1, background:'#fff', borderRadius:'14px', border:'1px solid #e2e8f0', overflow:'hidden', boxShadow:'0 2px 8px rgba(0,0,0,0.05)', display:'flex', flexDirection:'column' },
  mainHeader: { padding:'16px 20px', borderBottom:'1px solid #f1f5f9', display:'flex', alignItems:'center', justifyContent:'space-between' },
  mainTitle: { fontSize:'16px', fontWeight:'700', color:'#1e293b' },
  tabs: { display:'flex', gap:'0', background:'#f8fafc', borderRadius:'8px', padding:'3px', border:'1px solid #e2e8f0' },
  tab: { padding:'5px 12px', borderRadius:'6px', fontSize:'12px', fontWeight:'600', cursor:'pointer', border:'none', background:'none', color:'#94a3b8', transition:'all 0.15s', whiteSpace:'nowrap' },
  tabActive: { background:'#fff', color:'#1a5fa8', boxShadow:'0 1px 4px rgba(0,0,0,0.1)' },
  tableWrap: { flex:1, overflow:'auto' },
  table: { width:'100%', borderCollapse:'collapse', fontSize:'13px' },
  th: { padding:'12px 16px', background:'#f8fafc', color:'#64748b', fontWeight:'600', textAlign:'left', fontSize:'12px', letterSpacing:'0.04em', borderBottom:'1px solid #e2e8f0', whiteSpace:'nowrap' },
  td: { padding:'12px 16px', borderBottom:'1px solid #f8fafc', color:'#334155' },
  badge: { display:'inline-flex', alignItems:'center', gap:'5px', padding:'4px 10px', borderRadius:'20px', fontSize:'12px', fontWeight:'600' },
  dot: { width:'6px', height:'6px', borderRadius:'50%', display:'inline-block' },
  empty: { padding:'40px', textAlign:'center', color:'#94a3b8', fontSize:'14px' },
  pagination: { padding:'14px 20px', borderTop:'1px solid #f1f5f9', display:'flex', alignItems:'center', justifyContent:'flex-end', gap:'12px', fontSize:'13px', color:'#64748b' },
  refreshBtn: { background:'none', border:'1px solid #e2e8f0', borderRadius:'8px', padding:'6px 12px', cursor:'pointer', display:'flex', alignItems:'center', gap:'6px', color:'#64748b', fontSize:'13px', fontWeight:'500' },
};

const TABS = ['Registered', 'Logged In', 'Go Live', 'User Allotted', 'Active'];

export default function AdminLive() {
  const [activeTab, setActiveTab] = useState('Logged In');
  const [agents, setAgents] = useState(MOCK_AGENTS);

  const counts = {
    Registered: agents.length,
    'Logged In': agents.filter(a => a.status === 'logged_in' || a.status === 'live').length,
    'Go Live': agents.filter(a => a.status === 'live').length,
    'User Allotted': agents.filter(a => a.userId).length,
    Active: agents.filter(a => a.availability === 'Busy').length,
  };

  const filteredAgents = () => {
    if (activeTab === 'Registered') return agents;
    if (activeTab === 'Logged In') return agents.filter(a => a.status === 'logged_in' || a.status === 'live');
    if (activeTab === 'Go Live') return agents.filter(a => a.status === 'live');
    if (activeTab === 'User Allotted') return agents.filter(a => a.userId);
    if (activeTab === 'Active') return agents.filter(a => a.availability === 'Busy');
    return agents;
  };

  const displayed = filteredAgents();

  return (
    <div style={s.page} className="fade-in">
      {/* Queue Panel */}
      <div style={s.queue}>
        <div style={s.queueCard}>
          <div style={s.queueHeader}>
            <span style={s.queueTitle}>User Queue ({counts['User Allotted']})</span>
            <button style={s.viewBtn}>View</button>
          </div>
          <div style={s.queueBody}>
            {[['FREE', 0], ['PRIORITY', 0], ['SCHEDULE', 0]].map(([label, count]) => (
              <div key={label} style={s.queueRow}>
                <span style={s.queueLabel}>{label}</span>
                <span style={s.queueCount}>{count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Table */}
      <div style={s.main}>
        <div style={s.mainHeader}>
          <span style={s.mainTitle}>Live Agent Data</span>
          <div style={{ display:'flex', alignItems:'center', gap:'12px' }}>
            <div style={s.tabs}>
              {TABS.map(tab => (
                <button key={tab} style={{ ...s.tab, ...(activeTab === tab ? s.tabActive : {}) }}
                  onClick={() => setActiveTab(tab)}>
                  {tab} <span style={{ marginLeft:'3px', opacity:0.7 }}>{counts[tab]}</span>
                </button>
              ))}
            </div>
            <button style={s.refreshBtn}><RefreshCw size={13}/> Refresh</button>
          </div>
        </div>

        <div style={s.tableWrap}>
          <table style={s.table}>
            <thead>
              <tr>
                <th style={s.th}>AGENT ({displayed.length})</th>
                <th style={s.th}>STATUS</th>
                <th style={s.th}>USER ID</th>
                <th style={s.th}>SESSION ID</th>
              </tr>
            </thead>
            <tbody>
              {displayed.length === 0 ? (
                <tr><td colSpan={4} style={s.empty}>No agents in this state</td></tr>
              ) : displayed.map(agent => {
                const sc = STATUS_COLOR[agent.status] || STATUS_COLOR.offline;
                return (
                  <tr key={agent.id} style={{ transition:'background 0.15s' }}
                    onMouseEnter={e=>e.currentTarget.style.background='#f8fafc'}
                    onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
                    <td style={{ ...s.td, fontWeight:'500', color:'#1e293b' }}>{agent.id}</td>
                    <td style={s.td}>
                      <span style={{ ...s.badge, background:sc.bg, color:sc.color }}>
                        <span style={{ ...s.dot, background:sc.color }}/>
                        {sc.label}
                      </span>
                    </td>
                    <td style={{ ...s.td, fontFamily:'var(--font-mono)', fontSize:'12px' }}>{agent.userId || '—'}</td>
                    <td style={{ ...s.td, fontFamily:'var(--font-mono)', fontSize:'11px', color:'#94a3b8' }}>
                      {agent.sessionId ? agent.sessionId.substring(0,24)+'...' : '—'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div style={s.pagination}>
          <span>Rows per page: 25</span>
          <span>1–{displayed.length} of {displayed.length}</span>
        </div>
      </div>
    </div>
  );
}
