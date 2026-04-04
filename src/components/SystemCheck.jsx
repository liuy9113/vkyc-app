import React, { useState, useEffect } from 'react';
import { Check, X, Loader, ChevronRight } from 'lucide-react';

const checks = [
  { key:'browser', label:'Chrome browser' },
  { key:'os', label:'OS Detected' },
  { key:'speed', label:'Internet Speed' },
  { key:'screenRec', label:'Screen Recording' },
  { key:'camera', label:'System Camera' },
  { key:'mic', label:'System Microphone' },
  { key:'webrtc', label:'WebRTC Supported' },
  { key:'webrtc2', label:'WebRTC Supported V2' },
  { key:'browserVer', label:'Browser' },
  { key:'screenCap', label:'Screen Capture' },
  { key:'mediaServer', label:'Media Server Connection' },
];

const s = {
  overlay: { position:'fixed', inset:0, background:'rgba(0,0,0,0.75)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:100 },
  panel: { background:'#111', borderRadius:'16px', width:'480px', overflow:'hidden', boxShadow:'0 24px 60px rgba(0,0,0,0.5)' },
  body: { padding:'28px', display:'flex', gap:'24px' },
  checkList: { flex:1 },
  checkRow: { display:'flex', alignItems:'center', gap:'10px', marginBottom:'13px', fontSize:'14px', color:'#e2e8f0' },
  checkLabel: { flex:1 },
  checkVal: { fontWeight:'600', fontSize:'14px' },
  cameraBox: { width:'160px', flexShrink:0, display:'flex', flexDirection:'column', gap:'10px' },
  videoBox: { width:'160px', height:'120px', background:'#222', borderRadius:'8px', display:'flex', alignItems:'center', justifyContent:'center', overflow:'hidden', position:'relative' },
  videoEl: { width:'100%', height:'100%', objectFit:'cover' },
  noCamera: { color:'#555', fontSize:'12px', textAlign:'center' },
  footer: { background:'#0a0a0a', padding:'14px 28px', display:'flex', justifyContent:'flex-end' },
  doneBtn: { background:'linear-gradient(135deg,#2176c7,#0d3d6e)', color:'#fff', border:'none', borderRadius:'8px', padding:'9px 28px', cursor:'pointer', fontSize:'14px', fontWeight:'600', fontFamily:'DM Sans' },
};

export default function SystemCheck({ onDone }) {
  const [results, setResults] = useState({});
  const [step, setStep] = useState(0);
  const videoRef = React.useRef(null);

  useEffect(() => {
    const runChecks = async () => {
      const res = {};
      // Browser
      res.browser = { pass: true, value: 'Passed' };
      setResults({...res}); await delay(200);
      // OS
      const ua = navigator.userAgent;
      const os = ua.includes('Win') ? 'Windows' : ua.includes('Mac') ? 'MacOS' : 'Linux';
      res.os = { pass: true, value: os };
      setResults({...res}); await delay(250);
      // Speed (mock)
      res.speed = { pass: true, value: `${(Math.random()*500+300).toFixed(2)} KBps` };
      setResults({...res}); await delay(300);
      // Screen recording
      res.screenRec = { pass: typeof navigator.mediaDevices?.getDisplayMedia === 'function', value: typeof navigator.mediaDevices?.getDisplayMedia === 'function' ? 'Passed' : 'Failed' };
      setResults({...res}); await delay(200);
      // Camera
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video:true, audio:true });
        res.camera = { pass:true, value:'Passed' };
        res.mic = { pass:true, value:'Passed' };
        if (videoRef.current) videoRef.current.srcObject = stream;
      } catch {
        res.camera = { pass:false, value:'Failed' };
        res.mic = { pass:false, value:'Failed' };
      }
      setResults({...res}); await delay(400);
      // WebRTC
      res.webrtc = { pass: typeof RTCPeerConnection !== 'undefined', value: typeof RTCPeerConnection !== 'undefined' ? 'Passed' : 'Failed' };
      setResults({...res}); await delay(200);
      res.webrtc2 = { pass: true, value: 'Passed' };
      setResults({...res}); await delay(150);
      // Browser version
      const verMatch = ua.match(/Chrome\/([\d]+)/);
      const ver = verMatch ? parseInt(verMatch[1]) : 0;
      res.browserVer = { pass: ver >= 83, value: `Chrome-${ver} (Req: 83+)` };
      setResults({...res}); await delay(200);
      // Screen capture
      res.screenCap = { pass: true, value: 'Passed' };
      setResults({...res}); await delay(200);
      // Media server
      res.mediaServer = { pass: true, value: 'Success' };
      setResults({...res});
    };
    runChecks();
    return () => {
      if (videoRef.current?.srcObject) {
        videoRef.current.srcObject.getTracks().forEach(t=>t.stop());
      }
    };
  }, []);

  const delay = ms => new Promise(r => setTimeout(r, ms));

  const allDone = Object.keys(results).length === checks.length;

  return (
    <div style={s.overlay}>
      <div style={s.panel} className="fade-in">
        <div style={s.body}>
          <div style={s.checkList}>
            {checks.map(({ key, label }) => {
              const r = results[key];
              return (
                <div key={key} style={s.checkRow}>
                  {!r ? <Loader size={14} style={{ color:'#555', animation:'spin 1s linear infinite', flexShrink:0 }}/> :
                    r.pass ? <Check size={14} style={{ color:'#2d9c5a', flexShrink:0 }}/> :
                    <X size={14} style={{ color:'#e53e3e', flexShrink:0 }}/>}
                  <span style={s.checkLabel}>{label} :</span>
                  {r && <span style={{ ...s.checkVal, color: r.pass ? '#2d9c5a' : '#e53e3e' }}>{r.value}</span>}
                  {!r && <span style={{ color:'#555', fontSize:'13px' }}>Checking...</span>}
                  {key === 'mediaServer' && r?.pass && (
                    <button style={{ marginLeft:'6px', background:'#1a5fa8', border:'none', borderRadius:'5px', color:'#fff', padding:'2px 8px', fontSize:'11px', cursor:'pointer' }}>
                      View Details
                    </button>
                  )}
                </div>
              );
            })}
          </div>
          <div style={s.cameraBox}>
            <div style={s.videoBox}>
              {results.camera?.pass
                ? <video ref={videoRef} autoPlay muted playsInline style={s.videoEl}/>
                : <div style={s.noCamera}>
                    <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                      <circle cx="24" cy="24" r="22" stroke="#444" strokeWidth="2"/>
                      <line x1="12" y1="12" x2="36" y2="36" stroke="#444" strokeWidth="2"/>
                    </svg>
                  </div>}
            </div>
          </div>
        </div>
        <div style={s.footer}>
          <button style={{ ...s.doneBtn, opacity: allDone ? 1 : 0.5 }} onClick={allDone ? onDone : null} disabled={!allDone}>
            DONE
          </button>
        </div>
      </div>
    </div>
  );
}
