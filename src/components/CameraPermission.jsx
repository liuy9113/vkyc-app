import React, { useRef, useEffect, useState } from 'react';
import { X } from 'lucide-react';

const s = {
  overlay: { position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', display:'flex', alignItems:'flex-start', justifyContent:'flex-start', paddingTop:'60px', paddingLeft:'80px', zIndex:200 },
  modal: { background:'#2a2a2a', borderRadius:'12px', width:'340px', overflow:'hidden', boxShadow:'0 24px 60px rgba(0,0,0,0.5)', color:'#fff' },
  header: { padding:'16px 18px 0', fontSize:'14px', fontWeight:'600', lineHeight:1.4 },
  subHeader: { padding:'4px 18px 12px', fontSize:'13px', color:'#aaa' },
  body: { padding:'0 18px 16px' },
  previewBox: { background:'#111', borderRadius:'8px', height:'130px', position:'relative', marginBottom:'12px', overflow:'hidden', display:'flex', alignItems:'center', justifyContent:'center' },
  video: { width:'100%', height:'100%', objectFit:'cover' },
  previewBadge: { position:'absolute', top:'8px', right:'8px', background:'#2d9c5a', borderRadius:'4px', padding:'2px 8px', fontSize:'11px', fontWeight:'600' },
  select: { width:'100%', padding:'8px 12px', background:'#333', border:'1px solid #444', borderRadius:'6px', color:'#fff', fontSize:'13px', marginBottom:'12px', outline:'none' },
  btn: { display:'block', width:'100%', padding:'10px', borderRadius:'8px', border:'none', cursor:'pointer', fontSize:'13px', fontWeight:'600', fontFamily:'DM Sans', marginBottom:'8px', background:'#1a5fa8', color:'#fff' },
  btn2: { background:'#444', color:'#fff' },
  btn3: { background:'none', color:'#aaa', border:'1px solid #444', marginBottom:0 },
};

export default function CameraPermission({ onAllow, onDeny }) {
  const videoRef = useRef(null);
  const [stream, setStream] = useState(null);

  useEffect(() => {
    navigator.mediaDevices.getUserMedia({ video:true })
      .then(s => { setStream(s); if(videoRef.current) videoRef.current.srcObject = s; })
      .catch(() => {});
    return () => { if(stream) stream.getTracks().forEach(t=>t.stop()); };
  }, []);

  const handleAllow = () => { onAllow(stream); };
  const handleDeny = () => { if(stream) stream.getTracks().forEach(t=>t.stop()); onDeny(); };

  return (
    <div style={s.overlay}>
      <div style={s.modal} className="fade-in">
        <div style={s.header}>vkyc.yourdomain.com<br/>wants to</div>
        <div style={s.subHeader}>☐ Use available cameras (2)</div>
        <div style={s.body}>
          <div style={s.previewBox}>
            {stream
              ? <><video ref={videoRef} autoPlay muted playsInline style={s.video}/><div style={s.previewBadge}>Preview</div></>
              : <svg width="52" height="52" viewBox="0 0 52 52" fill="none"><circle cx="26" cy="26" r="24" stroke="#444" strokeWidth="2"/><line x1="14" y1="14" x2="38" y2="38" stroke="#444" strokeWidth="2"/></svg>}
          </div>
          <select style={s.select}><option>System Camera (Default)</option></select>
          <button style={s.btn} onClick={handleAllow}>Allow while visiting the site</button>
          <button style={{...s.btn,...s.btn2}} onClick={handleAllow}>Allow this time</button>
          <button style={{...s.btn,...s.btn3}} onClick={handleDeny}>Never allow</button>
        </div>
      </div>
    </div>
  );
}
