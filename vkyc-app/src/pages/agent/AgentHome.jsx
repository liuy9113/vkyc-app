import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  HelpCircle, History, LogOut, Phone, Mail, Send, Video, VideoOff,
  Mic, MicOff, Camera, Monitor, StopCircle, CheckCircle, XCircle,
  ChevronRight, User, FileText, Image, MoreVertical, Clock, Wifi
} from 'lucide-react';
import CameraPermission from '../../components/CameraPermission';
import SystemCheck from '../../components/SystemCheck';

const STAGE = { IDLE:'idle', CAMERA:'camera', SYSCHECK:'syscheck', READY:'ready', LIVE:'live', IN_CALL:'in_call' };

const QNA_QUESTIONS = [
  'What is the nature of your business?',
  'How long have you been operating this business?',
  'What is your average monthly turnover?',
  'What is your GST registration number?',
  'Are you the sole proprietor of this business?',
  'What is your shop/business address?',
  'Do you have any existing loans or credit facilities?',
  'What is the purpose of this loan?',
];

const CAPTURE_TYPES = [
  { key:'aadhaar_front', label:'Aadhaar Front', icon:'🪪' },
  { key:'aadhaar_back', label:'Aadhaar Back', icon:'🪪' },
  { key:'pan_card', label:'PAN Card', icon:'💳' },
  { key:'shop_outside', label:'Shop Outside', icon:'🏪' },
  { key:'shop_inside', label:'Shop Inside', icon:'🏬' },
];

const s = {
  page: { minHeight:'100vh', background:'#f0f4f8', display:'flex', flexDirection:'column' },
  topbar: { background:'#fff', borderBottom:'1px solid #e2e8f0', padding:'0 24px', height:'52px', display:'flex', alignItems:'center', justifyContent:'space-between', flexShrink:0 },
  topLeft: { display:'flex', alignItems:'center', gap:'16px' },
  domainBadge: { display:'flex', alignItems:'center', gap:'6px', background:'#e8f2fc', padding:'5px 12px', borderRadius:'20px', fontSize:'13px', fontWeight:'600', color:'#1a5fa8' },
  agentBadge: { display:'flex', alignItems:'center', gap:'6px', background:'#f1f5f9', padding:'5px 12px', borderRadius:'20px', fontSize:'13px', fontWeight:'500', color:'#475569' },
  topRight: { display:'flex', alignItems:'center', gap:'8px' },
  navBtn: { display:'flex', alignItems:'center', gap:'5px', padding:'6px 12px', borderRadius:'8px', border:'1px solid #e2e8f0', background:'none', cursor:'pointer', fontSize:'12px', fontWeight:'600', color:'#475569', fontFamily:'DM Sans' },
  logoutBtn: { display:'flex', alignItems:'center', gap:'5px', padding:'6px 12px', borderRadius:'8px', border:'1px solid #fecaca', background:'#fff5f5', cursor:'pointer', fontSize:'12px', fontWeight:'600', color:'#e53e3e', fontFamily:'DM Sans' },
  main: { flex:1, padding:'20px 24px', display:'flex', gap:'16px', maxWidth:'1200px', width:'100%', margin:'0 auto' },
  leftCol: { width:'280px', flexShrink:0, display:'flex', flexDirection:'column', gap:'12px' },
  rightCol: { flex:1, display:'flex', flexDirection:'column', gap:'12px' },
  card: { background:'#fff', borderRadius:'14px', border:'1px solid #e2e8f0', padding:'18px', boxShadow:'0 2px 8px rgba(0,0,0,0.04)' },
  cardTitle: { fontSize:'12px', fontWeight:'700', color:'#94a3b8', textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:'14px' },
  inputWrap: { position:'relative', display:'flex', alignItems:'center', marginBottom:'10px' },
  input: { width:'100%', padding:'10px 14px 10px 36px', border:'1.5px solid #e2e8f0', borderRadius:'9px', fontSize:'13px', fontFamily:'DM Sans', outline:'none', transition:'border-color 0.2s', background:'#f8fafc' },
  inputIcon: { position:'absolute', left:'11px', color:'#94a3b8' },
  sendBtn: { width:'100%', padding:'10px', background:'linear-gradient(135deg,#2176c7,#0d3d6e)', color:'#fff', border:'none', borderRadius:'9px', cursor:'pointer', fontSize:'13px', fontWeight:'600', display:'flex', alignItems:'center', justifyContent:'center', gap:'7px', fontFamily:'DM Sans', transition:'opacity 0.2s' },
  goLiveBtn: { width:'80px', height:'80px', borderRadius:'50%', border:'none', cursor:'pointer', fontSize:'13px', fontWeight:'700', fontFamily:'DM Sans', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:'4px', transition:'all 0.3s', boxShadow:'0 4px 20px rgba(0,0,0,0.2)', position:'absolute', bottom:'16px', left:'50%', transform:'translateX(-50%)' },
  videoArea: { flex:1, background:'#1a1a2e', borderRadius:'14px', position:'relative', overflow:'hidden', minHeight:'360px', display:'flex', alignItems:'center', justifyContent:'center' },
  waitingIll: { textAlign:'center', color:'rgba(255,255,255,0.4)' },
  waitingTitle: { color:'rgba(255,255,255,0.6)', fontSize:'14px', fontWeight:'500', marginTop:'12px' },
  statusBar: { position:'absolute', bottom:'0', left:'0', right:'0', background:'rgba(0,0,0,0.5)', backdropFilter:'blur(8px)', padding:'10px 16px', display:'flex', alignItems:'center', gap:'8px' },
  statusDot: { width:'8px', height:'8px', borderRadius:'50%', background:'#2d9c5a', flexShrink:0 },
  statusText: { fontSize:'12px', color:'rgba(255,255,255,0.8)', fontWeight:'500' },
  controls: { position:'absolute', bottom:'44px', left:'50%', transform:'translateX(-50%)', display:'flex', gap:'10px' },
  ctrlBtn: { width:'42px', height:'42px', borderRadius:'50%', border:'none', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', transition:'all 0.2s', background:'rgba(255,255,255,0.15)', backdropFilter:'blur(4px)', color:'#fff' },
  ctrlBtnRed: { background:'#e53e3e' },
  captureGrid: { display:'grid', gridTemplateColumns:'1fr 1fr', gap:'8px' },
  captureBtn: { padding:'10px 8px', border:'1.5px solid #e2e8f0', borderRadius:'9px', cursor:'pointer', fontSize:'12px', fontWeight:'600', color:'#334155', background:'#f8fafc', display:'flex', flexDirection:'column', alignItems:'center', gap:'5px', transition:'all 0.2s', fontFamily:'DM Sans' },
  captureBtnDone: { borderColor:'#2d9c5a', background:'#eafaf1', color:'#2d9c5a' },
  qnaRow: { marginBottom:'10px' },
  qnaQ: { fontSize:'12px', fontWeight:'600', color:'#334155', marginBottom:'5px', lineHeight:1.4 },
  qnaInput: { width:'100%', padding:'8px 12px', border:'1.5px solid #e2e8f0', borderRadius:'8px', fontSize:'13px', fontFamily:'DM Sans', outline:'none', resize:'none', background:'#f8fafc' },
  qnaCheck: { display:'flex', alignItems:'center', gap:'6px', marginTop:'5px' },
  completeBtn: { width:'100%', padding:'11px', background:'linear-gradient(135deg,#2d9c5a,#1a7a45)', color:'#fff', border:'none', borderRadius:'10px', cursor:'pointer', fontSize:'13px', fontWeight:'700', fontFamily:'DM Sans', display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', marginTop:'8px' },
  stopBtn: { position:'absolute', top:'12px', right:'12px', background:'#e53e3e', border:'none', borderRadius:'20px', color:'#fff', padding:'6px 14px', fontSize:'12px', fontWeight:'700', cursor:'pointer', display:'flex', alignItems:'center', gap:'5px', fontFamily:'DM Sans' },
  remoteVideo: { position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'cover' },
  selfVideo: { position:'absolute', bottom:'52px', right:'12px', width:'120px', height:'90px', borderRadius:'8px', objectFit:'cover', border:'2px solid rgba(255,255,255,0.3)', background:'#333' },
  footer: { background:'#fff', borderTop:'1px solid #e2e8f0', padding:'6px 24px', fontSize:'11px', color:'#94a3b8', display:'flex', alignItems:'center', justifyContent:'space-between' },
};

export default function AgentHome() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [stage, setStage] = useState(STAGE.IDLE);
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [linkSent, setLinkSent] = useState(false);
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [captures, setCaptures] = useState({});
  const [qnaAnswers, setQnaAnswers] = useState({});
  const [qnaOk, setQnaOk] = useState({});
  const [callStatus, setCallStatus] = useState('Waiting for user');
  const [callDuration, setCallDuration] = useState(0);
  const selfVideoRef = useRef(null);
  const localStream = useRef(null);
  const timerRef = useRef(null);

  const handleLogout = () => { logout(); navigate('/agent/login'); };

  const startCamera = async (stream) => {
    localStream.current = stream;
    if (selfVideoRef.current) selfVideoRef.current.srcObject = stream;
    setStage(STAGE.SYSCHECK);
  };

  const handleGoLive = () => {
    if (stage === STAGE.IDLE) setStage(STAGE.CAMERA);
    else if (stage === STAGE.READY) {
      setStage(STAGE.LIVE);
      // Simulate user joining after 3s
      setTimeout(() => {
        setCallStatus('User joined — call started');
        setStage(STAGE.IN_CALL);
        timerRef.current = setInterval(() => setCallDuration(d => d + 1), 1000);
      }, 3000);
    } else if (stage === STAGE.IN_CALL || stage === STAGE.LIVE) {
      // Stop
      endCall();
    }
  };

  const endCall = () => {
    clearInterval(timerRef.current);
    if (localStream.current) localStream.current.getTracks().forEach(t => t.stop());
    setStage(STAGE.READY);
    setCallStatus('Call ended');
    setCallDuration(0);
  };

  useEffect(() => () => { clearInterval(timerRef.current); }, []);

  const formatTime = s => `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;

  const handleSendLink = () => {
    if (!mobile && !email) return;
    setLinkSent(true);
    setTimeout(() => setLinkSent(false), 3000);
  };

  const handleCapture = (key) => {
    setCaptures(prev => ({ ...prev, [key]: true }));
  };

  const isLive = stage === STAGE.LIVE || stage === STAGE.IN_CALL;

  const goLiveBtnStyle = {
    ...s.goLiveBtn,
    background: stage === STAGE.READY ? '#e53e3e' :
                isLive ? '#16a34a' : '#e53e3e',
    animation: stage === STAGE.READY ? 'glow 2s ease-in-out infinite' : 'none',
    transform: 'translateX(-50%) scale(1)',
  };

  return (
    <div style={s.page}>
      {/* Topbar */}
      <div style={s.topbar}>
        <div style={s.topLeft}>
          <div style={{ width:'8px', height:'8px', borderRadius:'50%', background: isLive ? '#2d9c5a' : '#94a3b8' }}/>
          <div style={s.domainBadge}><Wifi size={12}/>{user?.domain || 'epaylater_uat'}</div>
          <div style={s.agentBadge}><User size={12}/>{user?.username}</div>
        </div>
        <div style={s.topRight}>
          <button style={s.navBtn}><HelpCircle size={13}/> HELP</button>
          <button style={s.navBtn}><History size={13}/> HISTORY</button>
          <button style={s.logoutBtn} onClick={handleLogout}><LogOut size={13}/> LOGOUT</button>
          <button style={{ ...s.navBtn, border:'none', color:'#94a3b8' }}><MoreVertical size={16}/></button>
        </div>
      </div>

      {/* Main */}
      <div style={s.main}>
        {/* Left Column */}
        <div style={s.leftCol}>
          {/* Send Link */}
          <div style={s.card}>
            <div style={s.cardTitle}>Send VKYC Link</div>
            <div style={s.inputWrap}>
              <Phone size={13} style={s.inputIcon}/>
              <input style={s.input} value={mobile} onChange={e=>setMobile(e.target.value)} placeholder="Mobile no."
                onFocus={e=>e.target.style.borderColor='#2176c7'} onBlur={e=>e.target.style.borderColor='#e2e8f0'}/>
            </div>
            <div style={s.inputWrap}>
              <Mail size={13} style={s.inputIcon}/>
              <input style={s.input} value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email Id"
                onFocus={e=>e.target.style.borderColor='#2176c7'} onBlur={e=>e.target.style.borderColor='#e2e8f0'}/>
            </div>
            <button style={{ ...s.sendBtn, opacity: (!mobile && !email) ? 0.5 : 1 }} onClick={handleSendLink}>
              {linkSent ? <><CheckCircle size={14}/> Link Sent!</> : <><Send size={14}/> Send Link</>}
            </button>
          </div>

          {/* Document Captures */}
          {isLive && (
            <div style={s.card} className="fade-in">
              <div style={s.cardTitle}>Document Captures</div>
              <div style={s.captureGrid}>
                {CAPTURE_TYPES.map(({ key, label, icon }) => (
                  <button key={key} style={{ ...s.captureBtn, ...(captures[key] ? s.captureBtnDone : {}) }}
                    onClick={() => handleCapture(key)}>
                    <span style={{ fontSize:'20px' }}>{icon}</span>
                    <span>{captures[key] ? '✓ ' : ''}{label}</span>
                  </button>
                ))}
              </div>
              <div style={{ marginTop:'10px', fontSize:'12px', color:'#94a3b8', textAlign:'center' }}>
                {Object.keys(captures).length}/{CAPTURE_TYPES.length} captured
              </div>
            </div>
          )}

          {/* Q&A Panel */}
          {isLive && (
            <div style={{ ...s.card, flex:1, overflow:'auto' }} className="fade-in">
              <div style={s.cardTitle}>Q&A Session</div>
              {QNA_QUESTIONS.slice(0,4).map((q, i) => (
                <div key={i} style={s.qnaRow}>
                  <div style={s.qnaQ}>Q{i+1}. {q}</div>
                  <textarea style={{ ...s.qnaInput, height:'50px' }}
                    value={qnaAnswers[i] || ''} onChange={e=>setQnaAnswers(p=>({...p,[i]:e.target.value}))}
                    placeholder="Customer response..."/>
                  <div style={s.qnaCheck}>
                    <input type="checkbox" id={`qna${i}`} checked={!!qnaOk[i]} onChange={e=>setQnaOk(p=>({...p,[i]:e.target.checked}))}/>
                    <label htmlFor={`qna${i}`} style={{ fontSize:'11px', color:'#64748b' }}>Satisfactory</label>
                  </div>
                </div>
              ))}
              <button style={s.completeBtn} onClick={endCall}>
                <CheckCircle size={16}/> Complete Session
              </button>
            </div>
          )}
        </div>

        {/* Right Column - Video */}
        <div style={s.rightCol}>
          <div style={{ position:'relative', flex:1, minHeight:'400px' }}>
            <div style={{ ...s.videoArea, height:'100%' }}>
              {/* Waiting state */}
              {!isLive && (
                <div style={s.waitingIll}>
                  <svg width="120" height="100" viewBox="0 0 120 100" fill="none">
                    <ellipse cx="60" cy="50" rx="50" ry="40" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" strokeWidth="1"/>
                    <circle cx="60" cy="50" r="20" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5"/>
                    <path d="M30 80 Q60 65 90 80" stroke="rgba(255,255,255,0.1)" strokeWidth="1" fill="none"/>
                    <circle cx="60" cy="38" r="8" fill="rgba(255,255,255,0.08)"/>
                    <path d="M48 58 Q60 48 72 58" fill="rgba(255,255,255,0.06)"/>
                  </svg>
                  <p style={s.waitingTitle}>
                    {stage === STAGE.IDLE && 'Go Live to start accepting calls'}
                    {stage === STAGE.LIVE && 'Waiting for customer to join...'}
                    {stage === STAGE.READY && 'Ready — press Go Live to begin'}
                  </p>
                </div>
              )}

              {/* In-call video */}
              {isLive && (
                <>
                  <div style={{ ...s.remoteVideo, background:'#0d1117', display:'flex', alignItems:'center', justifyContent:'center' }}>
                    <div style={{ textAlign:'center', color:'rgba(255,255,255,0.3)' }}>
                      <Video size={48} style={{ marginBottom:'8px' }}/>
                      <div style={{ fontSize:'14px' }}>Customer Feed</div>
                      <div style={{ fontSize:'12px', marginTop:'4px', color:'rgba(255,255,255,0.2)' }}>
                        (Daily.co room will render here)
                      </div>
                    </div>
                  </div>
                  <video ref={selfVideoRef} autoPlay muted playsInline style={s.selfVideo}/>
                  {/* Call timer */}
                  <div style={{ position:'absolute', top:'12px', left:'12px', background:'rgba(0,0,0,0.6)', borderRadius:'20px', padding:'4px 12px', display:'flex', alignItems:'center', gap:'6px' }}>
                    <div style={{ width:'6px', height:'6px', borderRadius:'50%', background:'#e53e3e', animation:'pulse 1.5s ease-in-out infinite' }}/>
                    <span style={{ color:'#fff', fontSize:'12px', fontWeight:'600', fontFamily:'var(--font-mono)' }}>{formatTime(callDuration)}</span>
                  </div>
                  {/* Stop button */}
                  <button style={s.stopBtn} onClick={endCall}><StopCircle size={13}/> Stop</button>
                  {/* Controls */}
                  <div style={s.controls}>
                    <button style={{ ...s.ctrlBtn, ...(micOn ? {} : s.ctrlBtnRed) }} onClick={()=>setMicOn(!micOn)}>
                      {micOn ? <Mic size={18}/> : <MicOff size={18}/>}
                    </button>
                    <button style={{ ...s.ctrlBtn, ...(camOn ? {} : s.ctrlBtnRed) }} onClick={()=>setCamOn(!camOn)}>
                      {camOn ? <Video size={18}/> : <VideoOff size={18}/>}
                    </button>
                    <button style={s.ctrlBtn}><Monitor size={18}/></button>
                    <button style={s.ctrlBtn}><Camera size={18}/></button>
                  </div>
                </>
              )}

              {/* Status bar */}
              <div style={s.statusBar}>
                <div style={{ ...s.statusDot, background: stage === STAGE.IN_CALL ? '#2d9c5a' : stage === STAGE.LIVE ? '#d97706' : '#94a3b8', animation: stage === STAGE.LIVE ? 'pulse 1.5s ease-in-out infinite' : 'none' }}/>
                <span style={s.statusText}>
                  {stage === STAGE.IN_CALL && `User status: ${callStatus}`}
                  {stage === STAGE.LIVE && 'User status: Waiting for user'}
                  {stage === STAGE.READY && 'Status: Ready'}
                  {stage === STAGE.IDLE && 'Status: Offline'}
                </span>
              </div>
            </div>

            {/* Go Live Button */}
            <button style={goLiveBtnStyle} onClick={handleGoLive}>
              <div style={{ width:'10px', height:'10px', borderRadius:'50%', background:'rgba(255,255,255,0.8)' }}/>
              {isLive ? 'Stop' : 'Go Live'}
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={s.footer}>
        <span>@Agent — {new Date().toLocaleDateString('en-IN')}</span>
        <span style={{ display:'flex', alignItems:'center', gap:'4px', cursor:'pointer', color:'#1a5fa8' }}>
          <HelpCircle size={12}/> Help
        </span>
      </div>

      {/* Overlays */}
      {stage === STAGE.CAMERA && (
        <CameraPermission onAllow={startCamera} onDeny={() => setStage(STAGE.IDLE)}/>
      )}
      {stage === STAGE.SYSCHECK && (
        <SystemCheck onDone={() => setStage(STAGE.READY)}/>
      )}
    </div>
  );
}
