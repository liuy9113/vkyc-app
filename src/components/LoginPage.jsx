import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Link2, User, Lock, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const styles = {
  page: { minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', background:'linear-gradient(135deg, #e8f2fc 0%, #f8fafc 60%, #e0f0f0 100%)', padding:'24px' },
  card: { width:'100%', maxWidth:'860px', borderRadius:'20px', overflow:'hidden', boxShadow:'0 24px 80px rgba(13,61,110,0.15)', display:'flex', minHeight:'500px', background:'#fff' },
  left: { flex:'0 0 46%', padding:'52px 44px', display:'flex', flexDirection:'column', justifyContent:'center' },
  right: { flex:'1', background:'linear-gradient(145deg, #1a5fa8 0%, #0d3d6e 100%)', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'40px', position:'relative', overflow:'hidden' },
  rightBg: { position:'absolute', inset:0, background:'radial-gradient(circle at 30% 20%, rgba(255,255,255,0.08) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(14,124,123,0.25) 0%, transparent 50%)' },
  title: { fontSize:'28px', fontWeight:'700', color:'#0d3d6e', marginBottom:'32px', fontFamily:'DM Sans' },
  fieldGroup: { marginBottom:'16px' },
  label: { fontSize:'12px', fontWeight:'600', color:'#64748b', marginBottom:'6px', display:'block', textTransform:'uppercase', letterSpacing:'0.05em' },
  inputWrap: { position:'relative', display:'flex', alignItems:'center' },
  input: { width:'100%', padding:'12px 16px 12px 40px', border:'1.5px solid #e2e8f0', borderRadius:'10px', fontSize:'14px', fontFamily:'DM Sans', color:'#1e293b', background:'#f8fafc', outline:'none', transition:'all 0.2s' },
  inputIcon: { position:'absolute', left:'12px', color:'#94a3b8', pointerEvents:'none' },
  eyeBtn: { position:'absolute', right:'12px', background:'none', border:'none', cursor:'pointer', color:'#94a3b8', padding:'4px', display:'flex' },
  checkRow: { display:'flex', alignItems:'center', gap:'8px', marginBottom:'24px' },
  checkbox: { width:'16px', height:'16px', accentColor:'#1a5fa8', cursor:'pointer' },
  checkLabel: { fontSize:'13px', color:'#475569', fontWeight:'500' },
  btn: { width:'100%', padding:'14px', background:'linear-gradient(135deg, #2176c7, #0d3d6e)', color:'#fff', border:'none', borderRadius:'10px', fontSize:'15px', fontWeight:'600', fontFamily:'DM Sans', cursor:'pointer', letterSpacing:'0.04em', transition:'all 0.2s', boxShadow:'0 4px 16px rgba(26,95,168,0.35)' },
  error: { display:'flex', alignItems:'center', gap:'8px', background:'#fff5f5', border:'1px solid #fed7d7', borderRadius:'8px', padding:'10px 14px', marginBottom:'16px', color:'#c53030', fontSize:'13px' },
  domainBadge: { background:'rgba(255,255,255,0.15)', backdropFilter:'blur(10px)', borderRadius:'12px', padding:'8px 18px', color:'#fff', fontSize:'14px', fontWeight:'600', letterSpacing:'0.04em', marginBottom:'28px', zIndex:1 },
  illustration: { zIndex:1, textAlign:'center' },
  illuTitle: { color:'rgba(255,255,255,0.9)', fontSize:'13px', fontWeight:'500', marginTop:'16px' },
  footer: { marginTop:'24px', fontSize:'12px', color:'#94a3b8' },
  linkSwitch: { marginTop:'20px', textAlign:'center', fontSize:'13px', color:'#64748b' },
  linkA: { color:'#1a5fa8', fontWeight:'600', textDecoration:'none', cursor:'pointer' }
};

export default function LoginPage({ portalType }) {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [domain, setDomain] = useState('epaylater_uat');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [auditor, setAuditor] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const isAgent = portalType === 'agent';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    await new Promise(r => setTimeout(r, 700));
    const result = login(portalType, domain, username, password);
    setLoading(false);
    if (result.success) navigate(isAgent ? '/agent' : '/admin/live');
    else setError('Invalid credentials. Please check your domain, ID and password.');
  };

  const switchPortal = () => navigate(isAgent ? '/admin/login' : '/agent/login');

  return (
    <div style={styles.page}>
      <div style={styles.card} className="fade-in">
        {/* LEFT */}
        <div style={styles.left}>
          <h1 style={styles.title}>Login</h1>
          {error && <div style={styles.error}><AlertCircle size={15}/>{error}</div>}
          <form onSubmit={handleSubmit}>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Domain</label>
              <div style={styles.inputWrap}>
                <Link2 size={15} style={styles.inputIcon}/>
                <input style={styles.input} value={domain} onChange={e=>setDomain(e.target.value)} placeholder="Domain" required
                  onFocus={e=>e.target.style.borderColor='#2176c7'} onBlur={e=>e.target.style.borderColor='#e2e8f0'}/>
              </div>
            </div>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>{isAgent ? 'Agent ID' : 'Username'}</label>
              <div style={styles.inputWrap}>
                <User size={15} style={styles.inputIcon}/>
                <input style={styles.input} value={username} onChange={e=>setUsername(e.target.value)} placeholder={isAgent ? 'Agent ID' : 'Username'} required
                  onFocus={e=>e.target.style.borderColor='#2176c7'} onBlur={e=>e.target.style.borderColor='#e2e8f0'}/>
              </div>
            </div>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Password</label>
              <div style={styles.inputWrap}>
                <Lock size={15} style={styles.inputIcon}/>
                <input style={{...styles.input, paddingRight:'40px'}} type={showPass?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" required
                  onFocus={e=>e.target.style.borderColor='#2176c7'} onBlur={e=>e.target.style.borderColor='#e2e8f0'}/>
                <button type="button" style={styles.eyeBtn} onClick={()=>setShowPass(!showPass)}>
                  {showPass ? <EyeOff size={15}/> : <Eye size={15}/>}
                </button>
              </div>
            </div>
            {isAgent && (
              <div style={styles.checkRow}>
                <input type="checkbox" id="auditor" style={styles.checkbox} checked={auditor} onChange={e=>setAuditor(e.target.checked)}/>
                <label htmlFor="auditor" style={styles.checkLabel}>Concurrent-Auditor</label>
              </div>
            )}
            <button type="submit" style={{...styles.btn, opacity: loading?0.8:1}} disabled={loading}>
              {loading ? 'Authenticating...' : 'SUBMIT'}
            </button>
          </form>
          <div style={styles.linkSwitch}>
            {isAgent ? 'Admin?' : 'Agent?'}{' '}
            <span style={styles.linkA} onClick={switchPortal}>
              Switch to {isAgent ? 'Admin' : 'Agent'} Portal
            </span>
          </div>
          <div style={styles.footer}>
            @{isAgent ? 'Agent' : 'Admin'} — {new Date().toLocaleDateString('en-IN')}
          </div>
        </div>

        {/* RIGHT */}
        <div style={styles.right}>
          <div style={styles.rightBg}/>
          <div style={styles.domainBadge}>{domain || 'ePayLater'}</div>
          <div style={styles.illustration}>
            <svg width="220" height="160" viewBox="0 0 220 160" fill="none">
              <rect x="30" y="20" width="120" height="90" rx="8" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5"/>
              <rect x="40" y="32" width="100" height="65" rx="4" fill="rgba(255,255,255,0.08)"/>
              <line x1="52" y1="50" x2="128" y2="50" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeLinecap="round"/>
              <line x1="52" y1="62" x2="110" y2="62" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeLinecap="round"/>
              <line x1="52" y1="74" x2="118" y2="74" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeLinecap="round"/>
              <circle cx="72" cy="90" r="10" fill="rgba(14,124,123,0.5)" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5"/>
              <rect x="158" y="30" width="42" height="72" rx="6" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5"/>
              <circle cx="179" cy="40" r="3" fill="rgba(255,255,255,0.3)"/>
              <line x1="166" y1="52" x2="192" y2="52" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="166" y1="62" x2="188" y2="62" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="166" y1="72" x2="192" y2="72" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" strokeLinecap="round"/>
              <rect x="60" y="118" width="90" height="6" rx="3" fill="rgba(255,255,255,0.1)"/>
              {/* Person */}
              <circle cx="105" cy="128" r="8" fill="rgba(255,255,255,0.2)"/>
              <path d="M90 155 Q105 138 120 155" stroke="rgba(255,255,255,0.2)" strokeWidth="2" fill="none"/>
              <circle cx="175" cy="50" r="6" fill="rgba(14,124,123,0.7)" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5"/>
              <path d="M172 50 L174 52 L178 47" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <p style={styles.illuTitle}>{isAgent ? 'Agent Portal' : 'Admin Portal'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
