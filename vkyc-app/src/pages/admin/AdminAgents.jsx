import React, { useState } from 'react';
import { Search, Download, Printer, LayoutGrid, Filter, UserPlus, RefreshCw, Lock, Unlock, X, Check } from 'lucide-react';
import { MOCK_AGENTS } from '../../context/AuthContext';

const STATUS_STYLE = {
  logged_in: { bg:'#e8f2fc', color:'#1a5fa8', label:'Logged In' },
  live: { bg:'#eafaf1', color:'#2d9c5a', label:'Live' },
  offline: { bg:'#f1f5f9', color:'#94a3b8', label:'Offline' },
};

const s = {
  page: { display:'flex', flexDirection:'column', height:'calc(100vh - 90px)' },
  topBar: { background:'linear-gradient(135deg,#1a5fa8,#0d3d6e)', borderRadius:'14px', padding:'16px 20px', marginBottom:'16px', display:'flex', alignItems:'center', justifyContent:'flex-end', gap:'10px' },
  topBtn: { display:'flex', alignItems:'center', gap:'7px', padding:'8px 18px', borderRadius:'8px', border:'none', cursor:'pointer', fontSize:'13px', fontWeight:'600', fontFamily:'DM Sans' },
  card: { flex:1, background:'#fff', borderRadius:'14px', border:'1px solid #e2e8f0', boxShadow:'0 2px 8px rgba(0,0,0,0.05)', overflow:'hidden', display:'flex', flexDirection:'column' },
  cardHeader: { padding:'16px 20px', borderBottom:'1px solid #f1f5f9', display:'flex', alignItems:'center', justifyContent:'space-between' },
  cardTitle: { fontSize:'15px', fontWeight:'700', color:'#1e293b' },
  tools: { display:'flex', alignItems:'center', gap:'10px' },
  iconBtn: { background:'none', border:'1px solid #e2e8f0', borderRadius:'8px', padding:'6px', cursor:'pointer', color:'#64748b', display:'flex', alignItems:'center', justifyContent:'center', transition:'all 0.15s' },
  tableWrap: { flex:1, overflow:'auto' },
  table: { width:'100%', borderCollapse:'collapse', fontSize:'13px' },
  th: { padding:'11px 14px', background:'#f8fafc', color:'#64748b', fontWeight:'600', textAlign:'left', fontSize:'12px', letterSpacing:'0.04em', borderBottom:'1px solid #e2e8f0', whiteSpace:'nowrap' },
  td: { padding:'12px 14px', borderBottom:'1px solid #f8fafc', color:'#334155', verticalAlign:'middle' },
  avatar: { width:'34px', height:'34px', borderRadius:'50%', background:'linear-gradient(135deg,#e8f2fc,#dbeafe)', display:'flex', alignItems:'center', justifyContent:'center', color:'#1a5fa8', fontWeight:'700', fontSize:'12px' },
  badge: { display:'inline-flex', alignItems:'center', gap:'4px', padding:'3px 9px', borderRadius:'20px', fontSize:'11px', fontWeight:'600' },
  dot: { width:'5px', height:'5px', borderRadius:'50%', display:'inline-block' },
  roleTag: { display:'inline-block', padding:'2px 8px', borderRadius:'4px', fontSize:'11px', fontWeight:'500', background:'#f1f5f9', color:'#475569', marginRight:'4px' },
  avail: { display:'inline-block', padding:'3px 10px', borderRadius:'20px', fontSize:'11px', fontWeight:'600' },
  mono: { fontFamily:'var(--font-mono)', fontSize:'11px', color:'#94a3b8' },
  pagination: { padding:'14px 20px', borderTop:'1px solid #f1f5f9', display:'flex', alignItems:'center', justifyContent:'flex-end', gap:'12px', fontSize:'13px', color:'#64748b' },
  modal: { position:'fixed', inset:0, background:'rgba(0,0,0,0.4)', backdropFilter:'blur(4px)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:1000 },
  modalCard: { background:'#fff', borderRadius:'16px', padding:'28px', width:'420px', boxShadow:'0 24px 60px rgba(0,0,0,0.2)' },
  modalTitle: { fontSize:'18px', fontWeight:'700', color:'#1e293b', marginBottom:'20px' },
  formGroup: { marginBottom:'14px' },
  formLabel: { fontSize:'12px', fontWeight:'600', color:'#64748b', marginBottom:'5px', display:'block', textTransform:'uppercase', letterSpacing:'0.05em' },
  formInput: { width:'100%', padding:'10px 14px', border:'1.5px solid #e2e8f0', borderRadius:'8px', fontSize:'14px', fontFamily:'DM Sans', outline:'none' },
  modalFooter: { display:'flex', gap:'10px', marginTop:'20px', justifyContent:'flex-end' },
  cancelBtn: { padding:'9px 20px', border:'1px solid #e2e8f0', borderRadius:'8px', background:'none', cursor:'pointer', fontSize:'14px', fontWeight:'500', color:'#64748b' },
  saveBtn: { padding:'9px 20px', border:'none', borderRadius:'8px', background:'linear-gradient(135deg,#2176c7,#0d3d6e)', color:'#fff', cursor:'pointer', fontSize:'14px', fontWeight:'600' },
};

export default function AdminAgents() {
  const [agents, setAgents] = useState(MOCK_AGENTS);
  const [selected, setSelected] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('agent');
  const [search, setSearch] = useState('');
  const [newAgent, setNewAgent] = useState({ id:'', name:'', password:'', role:'Agent' });

  const filtered = agents.filter(a => a.id.toLowerCase().includes(search.toLowerCase()));

  const toggleSelect = (id) => setSelected(prev => prev.includes(id) ? prev.filter(x=>x!==id) : [...prev, id]);
  const toggleAll = () => setSelected(selected.length === filtered.length ? [] : filtered.map(a=>a.id));

  const handleAdd = () => {
    if (!newAgent.id) return;
    setAgents(prev => [...prev, {
      id: newAgent.id, name: newAgent.name || newAgent.id, role: [newAgent.role],
      status: 'offline', lockStatus:'unlocked', userId:null, sessionId:null, lastActive:'N/A', availability:'Free'
    }]);
    setShowModal(false);
    setNewAgent({ id:'', name:'', password:'', role:'Agent' });
  };

  return (
    <div style={s.page} className="fade-in">
      {/* Top bar */}
      <div style={s.topBar}>
        <button style={{ ...s.topBtn, background:'rgba(255,255,255,0.15)', color:'#fff' }}
          onClick={()=>{ setModalType('admin'); setShowModal(true); }}>
          <UserPlus size={15}/> Add Admin
        </button>
        <button style={{ ...s.topBtn, background:'#fff', color:'#1a5fa8' }}
          onClick={()=>{ setModalType('agent'); setShowModal(true); }}>
          <UserPlus size={15}/> Add Agent
        </button>
        <button style={{ ...s.topBtn, background:'rgba(255,255,255,0.1)', color:'#fff' }}>
          <RefreshCw size={14}/> Refresh
        </button>
      </div>

      {/* Table card */}
      <div style={s.card}>
        <div style={s.cardHeader}>
          <span style={s.cardTitle}>All Agents Table</span>
          <div style={s.tools}>
            <div style={{ position:'relative' }}>
              <Search size={14} style={{ position:'absolute', left:'10px', top:'50%', transform:'translateY(-50%)', color:'#94a3b8' }}/>
              <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search agent..."
                style={{ padding:'7px 12px 7px 32px', border:'1px solid #e2e8f0', borderRadius:'8px', fontSize:'13px', outline:'none', width:'200px' }}/>
            </div>
            <button style={s.iconBtn}><Download size={15}/></button>
            <button style={s.iconBtn}><Printer size={15}/></button>
            <button style={s.iconBtn}><LayoutGrid size={15}/></button>
            <button style={s.iconBtn}><Filter size={15}/></button>
          </div>
        </div>

        <div style={s.tableWrap}>
          <table style={s.table}>
            <thead>
              <tr>
                <th style={s.th}><input type="checkbox" checked={selected.length===filtered.length && filtered.length>0} onChange={toggleAll}/></th>
                <th style={s.th}>Agent Image</th>
                <th style={s.th}>Agent ID</th>
                <th style={s.th}>Lock Status</th>
                <th style={s.th}>Status</th>
                <th style={s.th}>User ID</th>
                <th style={s.th}>Session ID</th>
                <th style={s.th}>Last Active</th>
                <th style={s.th}>Agent Role</th>
                <th style={s.th}>Availability</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(agent => {
                const ss = STATUS_STYLE[agent.status] || STATUS_STYLE.offline;
                const initials = agent.id.split('_').map(w=>w[0]).join('').substring(0,2).toUpperCase();
                return (
                  <tr key={agent.id}
                    onMouseEnter={e=>e.currentTarget.style.background='#f8fafc'}
                    onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
                    <td style={s.td}><input type="checkbox" checked={selected.includes(agent.id)} onChange={()=>toggleSelect(agent.id)}/></td>
                    <td style={s.td}><div style={s.avatar}>{initials}</div></td>
                    <td style={{ ...s.td, fontWeight:'500', color:'#1e293b' }}>{agent.id}</td>
                    <td style={s.td}>
                      {agent.lockStatus === 'unlocked'
                        ? <Unlock size={15} style={{ color:'#2d9c5a' }}/>
                        : <Lock size={15} style={{ color:'#e53e3e' }}/>}
                    </td>
                    <td style={s.td}>
                      <span style={{ ...s.badge, background:ss.bg, color:ss.color }}>
                        <span style={{ ...s.dot, background:ss.color }}/>{ss.label}
                      </span>
                    </td>
                    <td style={{ ...s.td, ...s.mono }}>{agent.userId || '—'}</td>
                    <td style={{ ...s.td, ...s.mono }}>{agent.sessionId ? agent.sessionId.substring(0,20)+'...' : '—'}</td>
                    <td style={s.td}>{agent.lastActive}</td>
                    <td style={s.td}>{agent.role.map(r=><span key={r} style={s.roleTag}>{r}</span>)}</td>
                    <td style={s.td}>
                      <span style={{ ...s.avail, background: agent.availability==='Free'?'#eafaf1':'#fff5f5', color: agent.availability==='Free'?'#2d9c5a':'#e53e3e' }}>
                        {agent.availability}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div style={s.pagination}>
          <span>Rows per page: 25</span>
          <span>1–{filtered.length} of {filtered.length}</span>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div style={s.modal} onClick={e=>{ if(e.target===e.currentTarget) setShowModal(false); }}>
          <div style={s.modalCard} className="fade-in">
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'20px' }}>
              <h3 style={s.modalTitle}>Add {modalType === 'admin' ? 'Admin' : 'Agent'}</h3>
              <button onClick={()=>setShowModal(false)} style={{ background:'none', border:'none', cursor:'pointer', color:'#94a3b8' }}><X size={20}/></button>
            </div>
            <div style={s.formGroup}>
              <label style={s.formLabel}>Agent / User ID</label>
              <input style={s.formInput} value={newAgent.id} onChange={e=>setNewAgent({...newAgent,id:e.target.value})} placeholder="e.g. epaylater_uat_agent_7"/>
            </div>
            <div style={s.formGroup}>
              <label style={s.formLabel}>Display Name</label>
              <input style={s.formInput} value={newAgent.name} onChange={e=>setNewAgent({...newAgent,name:e.target.value})} placeholder="Agent name"/>
            </div>
            <div style={s.formGroup}>
              <label style={s.formLabel}>Password</label>
              <input style={s.formInput} type="password" value={newAgent.password} onChange={e=>setNewAgent({...newAgent,password:e.target.value})} placeholder="Set password"/>
            </div>
            <div style={s.formGroup}>
              <label style={s.formLabel}>Role</label>
              <select style={s.formInput} value={newAgent.role} onChange={e=>setNewAgent({...newAgent,role:e.target.value})}>
                <option>Agent</option>
                <option>Auditor</option>
                <option>Agent, Auditor</option>
              </select>
            </div>
            <div style={s.modalFooter}>
              <button style={s.cancelBtn} onClick={()=>setShowModal(false)}>Cancel</button>
              <button style={s.saveBtn} onClick={handleAdd}><Check size={14} style={{marginRight:6}}/>Add {modalType==='admin'?'Admin':'Agent'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
