import React, { useState } from 'react';
import { Search, Filter, Download, Eye } from 'lucide-react';
import { MOCK_SESSIONS } from '../../context/AuthContext';

const STATUS = {
  completed: { bg:'#eafaf1', color:'#2d9c5a', label:'Completed' },
  in_progress: { bg:'#e8f2fc', color:'#1a5fa8', label:'In Progress' },
  waiting: { bg:'#fffbeb', color:'#d97706', label:'Waiting' },
};

const OUTCOME = {
  SUCCESS: { bg:'#eafaf1', color:'#2d9c5a' },
  FAILURE: { bg:'#fff5f5', color:'#e53e3e' },
  REFER: { bg:'#fffbeb', color:'#d97706' },
};

const s = {
  page: { display:'flex', flexDirection:'column', height:'calc(100vh - 90px)' },
  toolbar: { display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'16px' },
  title: { fontSize:'20px', fontWeight:'700', color:'#1e293b' },
  tools: { display:'flex', gap:'10px', alignItems:'center' },
  searchWrap: { position:'relative' },
  searchInput: { padding:'8px 14px 8px 36px', border:'1px solid #e2e8f0', borderRadius:'9px', fontSize:'13px', outline:'none', width:'220px', background:'#fff' },
  card: { flex:1, background:'#fff', borderRadius:'14px', border:'1px solid #e2e8f0', boxShadow:'0 2px 8px rgba(0,0,0,0.05)', overflow:'hidden', display:'flex', flexDirection:'column' },
  table: { width:'100%', borderCollapse:'collapse', fontSize:'13px' },
  th: { padding:'12px 16px', background:'#f8fafc', color:'#64748b', fontWeight:'600', textAlign:'left', fontSize:'12px', letterSpacing:'0.04em', borderBottom:'1px solid #e2e8f0' },
  td: { padding:'12px 16px', borderBottom:'1px solid #f8fafc', color:'#334155' },
  badge: { display:'inline-flex', alignItems:'center', padding:'3px 10px', borderRadius:'20px', fontSize:'11px', fontWeight:'600' },
  iconBtn: { background:'none', border:'1px solid #e2e8f0', borderRadius:'8px', padding:'7px 12px', cursor:'pointer', display:'flex', alignItems:'center', gap:'6px', color:'#64748b', fontSize:'13px' },
  pagination: { padding:'14px 20px', borderTop:'1px solid #f1f5f9', display:'flex', alignItems:'center', justifyContent:'flex-end', gap:'12px', fontSize:'13px', color:'#64748b' },
};

export default function AdminSessions() {
  const [search, setSearch] = useState('');
  const sessions = MOCK_SESSIONS.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={s.page} className="fade-in">
      <div style={s.toolbar}>
        <h2 style={s.title}>Sessions</h2>
        <div style={s.tools}>
          <div style={s.searchWrap}>
            <Search size={14} style={{ position:'absolute', left:'10px', top:'50%', transform:'translateY(-50%)', color:'#94a3b8' }}/>
            <input style={s.searchInput} value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search sessions..."/>
          </div>
          <button style={s.iconBtn}><Filter size={14}/> Filter</button>
          <button style={s.iconBtn}><Download size={14}/> Export</button>
        </div>
      </div>

      <div style={s.card}>
        <div style={{ overflow:'auto', flex:1 }}>
          <table style={s.table}>
            <thead>
              <tr>
                <th style={s.th}>Session ID</th>
                <th style={s.th}>Customer</th>
                <th style={s.th}>Mobile</th>
                <th style={s.th}>Agent</th>
                <th style={s.th}>Status</th>
                <th style={s.th}>Outcome</th>
                <th style={s.th}>Created</th>
                <th style={s.th}>Duration</th>
                <th style={s.th}>Action</th>
              </tr>
            </thead>
            <tbody>
              {sessions.map(session => {
                const st = STATUS[session.status] || STATUS.waiting;
                const oc = session.outcome ? OUTCOME[session.outcome] : null;
                return (
                  <tr key={session.id}
                    onMouseEnter={e=>e.currentTarget.style.background='#f8fafc'}
                    onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
                    <td style={{ ...s.td, fontFamily:'var(--font-mono)', fontSize:'12px', fontWeight:'600', color:'#1a5fa8' }}>{session.id}</td>
                    <td style={{ ...s.td, fontWeight:'500', color:'#1e293b' }}>{session.name}</td>
                    <td style={{ ...s.td, fontFamily:'var(--font-mono)', fontSize:'12px' }}>{session.mobile}</td>
                    <td style={{ ...s.td, fontSize:'12px' }}>{session.agentId || '—'}</td>
                    <td style={s.td}><span style={{ ...s.badge, background:st.bg, color:st.color }}>{st.label}</span></td>
                    <td style={s.td}>{oc ? <span style={{ ...s.badge, background:oc.bg, color:oc.color }}>{session.outcome}</span> : '—'}</td>
                    <td style={{ ...s.td, fontSize:'12px', color:'#94a3b8' }}>{session.createdAt}</td>
                    <td style={{ ...s.td, fontSize:'12px' }}>{session.duration}</td>
                    <td style={s.td}>
                      <button style={{ ...s.iconBtn, padding:'5px 10px', fontSize:'12px' }}><Eye size={13}/> View</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div style={s.pagination}>
          <span>1–{sessions.length} of {sessions.length}</span>
        </div>
      </div>
    </div>
  );
}
