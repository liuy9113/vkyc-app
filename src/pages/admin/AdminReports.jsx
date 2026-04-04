import React from 'react';
import { MOCK_SESSIONS } from '../../context/AuthContext';

const s = {
  page: { display:'flex', flexDirection:'column', gap:'20px' },
  title: { fontSize:'20px', fontWeight:'700', color:'#1e293b', marginBottom:'4px' },
  sub: { fontSize:'14px', color:'#64748b' },
  grid: { display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:'16px' },
  statCard: { background:'#fff', borderRadius:'14px', border:'1px solid #e2e8f0', padding:'20px', boxShadow:'0 2px 8px rgba(0,0,0,0.04)' },
  statLabel: { fontSize:'12px', fontWeight:'600', color:'#94a3b8', textTransform:'uppercase', letterSpacing:'0.05em', marginBottom:'8px' },
  statValue: { fontSize:'32px', fontWeight:'700', color:'#1e293b' },
  statSub: { fontSize:'12px', color:'#94a3b8', marginTop:'4px' },
  chart: { background:'#fff', borderRadius:'14px', border:'1px solid #e2e8f0', padding:'24px', boxShadow:'0 2px 8px rgba(0,0,0,0.04)' },
  chartTitle: { fontSize:'15px', fontWeight:'700', color:'#1e293b', marginBottom:'20px' },
  bar: { display:'flex', alignItems:'center', gap:'12px', marginBottom:'12px' },
  barLabel: { width:'80px', fontSize:'13px', color:'#64748b', textAlign:'right', flexShrink:0 },
  barTrack: { flex:1, height:'10px', background:'#f1f5f9', borderRadius:'5px', overflow:'hidden' },
  barFill: { height:'100%', borderRadius:'5px', background:'linear-gradient(90deg,#2176c7,#0e7c7b)' },
  barVal: { width:'40px', fontSize:'13px', fontWeight:'600', color:'#1e293b' },
};

export default function AdminReports() {
  const total = MOCK_SESSIONS.length;
  const success = MOCK_SESSIONS.filter(s=>s.outcome==='SUCCESS').length;
  const failed = MOCK_SESSIONS.filter(s=>s.outcome==='FAILURE').length;
  const pending = MOCK_SESSIONS.filter(s=>s.status==='waiting'||s.status==='in_progress').length;

  const days = [
    { label:'Mon', count:3 },{ label:'Tue', count:5 },{ label:'Wed', count:4 },
    { label:'Thu', count:7 },{ label:'Fri', count:6 },{ label:'Sat', count:2 },{ label:'Sun', count:1 },
  ];
  const maxCount = Math.max(...days.map(d=>d.count));

  return (
    <div style={s.page} className="fade-in">
      <div><h2 style={s.title}>Reports & Analytics</h2><p style={s.sub}>VKYC session performance overview</p></div>

      <div style={s.grid}>
        {[
          { label:'Total Sessions', value: total, sub:'All time', color:'#1a5fa8' },
          { label:'Successful', value: success, sub:`${total>0?Math.round(success/total*100):0}% success rate`, color:'#2d9c5a' },
          { label:'Failed', value: failed, sub:'Needs review', color:'#e53e3e' },
          { label:'Pending', value: pending, sub:'In queue / in progress', color:'#d97706' },
        ].map(item => (
          <div key={item.label} style={s.statCard}>
            <div style={s.statLabel}>{item.label}</div>
            <div style={{ ...s.statValue, color:item.color }}>{item.value}</div>
            <div style={s.statSub}>{item.sub}</div>
          </div>
        ))}
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'16px' }}>
        <div style={s.chart}>
          <div style={s.chartTitle}>Sessions by Day (This Week)</div>
          {days.map(d => (
            <div key={d.label} style={s.bar}>
              <span style={s.barLabel}>{d.label}</span>
              <div style={s.barTrack}><div style={{ ...s.barFill, width:`${(d.count/maxCount)*100}%` }}/></div>
              <span style={s.barVal}>{d.count}</span>
            </div>
          ))}
        </div>
        <div style={s.chart}>
          <div style={s.chartTitle}>Session Outcomes</div>
          {[
            { label:'Success', value: success, max: total, color:'#2d9c5a' },
            { label:'Failure', value: failed, max: total, color:'#e53e3e' },
            { label:'Pending', value: pending, max: total, color:'#d97706' },
          ].map(item => (
            <div key={item.label} style={s.bar}>
              <span style={s.barLabel}>{item.label}</span>
              <div style={s.barTrack}><div style={{ ...s.barFill, width:item.max>0?`${(item.value/item.max)*100}%`:'0%', background:item.color }}/></div>
              <span style={s.barVal}>{item.value}</span>
            </div>
          ))}
          <div style={{ marginTop:'24px', padding:'16px', background:'#f8fafc', borderRadius:'10px' }}>
            <div style={{ fontSize:'13px', color:'#64748b', marginBottom:'8px' }}>Avg Session Duration</div>
            <div style={{ fontSize:'24px', fontWeight:'700', color:'#1e293b' }}>25.6 min</div>
          </div>
        </div>
      </div>
    </div>
  );
}
