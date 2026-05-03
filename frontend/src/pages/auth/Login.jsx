import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

export default function Login() {
  const [form, setForm] = useState({email:'',password:''});
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const go = async e => {
    e.preventDefault(); setLoading(true);
    try { const u = await login(form.email, form.password); toast.success('Welcome back!'); navigate(`/${u.role}/dashboard`); }
    catch (err) { toast.error(err.response?.data?.message || 'Login failed'); }
    finally { setLoading(false); }
  };

  const fill = r => ({ admin:{email:'admin@sipms.com',password:'Admin@123'}, student:{email:'rahul@student.com',password:'Student@123'}, company:{email:'hr@techcorp.com',password:'Company@123'} }[r]);

  return (
    <div style={{minHeight:'100vh',background:'#f1f5fb',display:'flex',flexDirection:'column'}}>
      {/* Topbar */}
      <div style={{background:'#fff',borderBottom:'1px solid #e0e6f7',padding:'0 48px',height:68,display:'flex',alignItems:'center',justifyContent:'space-between',boxShadow:'0 1px 12px rgba(60,101,245,.07)'}}>
        <div style={{display:'flex',alignItems:'center',gap:9}}>
          <div style={{width:36,height:36,borderRadius:9,background:'linear-gradient(135deg,#3c65f5,#6b8ef7)',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:900,fontSize:13,color:'#fff'}}>SI</div>
          <span style={{fontWeight:900,fontSize:'1.1rem',color:'#05264e'}}>SIPMS</span>
        </div>
        <div style={{display:'flex',gap:10}}>
          <Link to="/register" style={{padding:'8px 20px',borderRadius:8,border:'1.5px solid #e0e6f7',color:'#05264e',fontWeight:700,fontSize:'0.875rem',textDecoration:'none',background:'#fff',transition:'all .15s'}}>Register</Link>
          <Link to="/login"    style={{padding:'8px 20px',borderRadius:8,background:'#3c65f5',color:'#fff',fontWeight:700,fontSize:'0.875rem',textDecoration:'none'}}>Sign In</Link>
        </div>
      </div>

      <div style={{flex:1,display:'flex',alignItems:'center',justifyContent:'center',padding:40}}>
        <div style={{width:'100%',maxWidth:440}}>
          <div style={{textAlign:'center',marginBottom:28}}>
            <h1 style={{fontSize:'2rem',fontWeight:900,color:'#05264e',lineHeight:1.2,marginBottom:8}}>
              The Easiest Way to <span style={{color:'#3c65f5'}}>Get Started</span>
            </h1>
            <p style={{fontSize:'0.88rem',color:'#4f5e64'}}>Smart Internship & Placement Management System</p>
          </div>

          <div style={{background:'#fff',borderRadius:20,padding:32,border:'1px solid #e0e6f7',boxShadow:'0 4px 24px rgba(60,101,245,.08)'}}>
            {/* Quick demo */}
            <div style={{marginBottom:22}}>
              <p style={{fontSize:'0.72rem',fontWeight:700,color:'#a0abb8',textTransform:'uppercase',letterSpacing:'0.06em',marginBottom:8}}>Quick Demo Access</p>
              <div style={{display:'flex',gap:8}}>
                {['admin','student','company'].map(r=>(
                  <button key={r} onClick={()=>setForm(fill(r))} style={{
                    flex:1,padding:'8px 0',borderRadius:8,border:'1.5px solid #e0e6f7',
                    background:'#f5f7ff',color:'#3c65f5',fontSize:'0.8rem',fontWeight:700,
                    cursor:'pointer',textTransform:'capitalize',transition:'all .15s',fontFamily:'inherit',
                  }}
                  onMouseEnter={e=>{e.currentTarget.style.background='#3c65f5';e.currentTarget.style.color='#fff';e.currentTarget.style.borderColor='#3c65f5';}}
                  onMouseLeave={e=>{e.currentTarget.style.background='#f5f7ff';e.currentTarget.style.color='#3c65f5';e.currentTarget.style.borderColor='#e0e6f7';}}
                  >{r}</button>
                ))}
              </div>
            </div>

            <form onSubmit={go} style={{display:'flex',flexDirection:'column',gap:14}}>
              <div>
                <label style={{display:'block',fontSize:'0.82rem',fontWeight:700,color:'#05264e',marginBottom:6}}>Email Address</label>
                <input type="email" className="input-field" placeholder="you@example.com"
                  value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required/>
              </div>
              <div>
                <label style={{display:'block',fontSize:'0.82rem',fontWeight:700,color:'#05264e',marginBottom:6}}>Password</label>
                <input type="password" className="input-field" placeholder="Enter password"
                  value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required/>
              </div>
              <button type="submit" className="btn-primary" disabled={loading} style={{width:'100%',padding:13,fontSize:'0.92rem',marginTop:4}}>
                {loading ? 'Signing in...' : 'Sign In →'}
              </button>
            </form>
            <p style={{textAlign:'center',fontSize:'0.85rem',color:'#4f5e64',marginTop:18}}>
              New user? <Link to="/register" style={{color:'#3c65f5',fontWeight:800,textDecoration:'none'}}>Create account</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
