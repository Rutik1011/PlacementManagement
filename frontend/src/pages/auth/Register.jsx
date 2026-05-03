import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

export default function Register() {
  const [form, setForm] = useState({name:'',email:'',password:'',role:'student',companyName:''});
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const go = async e => {
    e.preventDefault(); setLoading(true);
    try { const u = await register(form); toast.success('Account created!'); navigate(`/${u.role}/dashboard`); }
    catch (err) { toast.error(err.response?.data?.message || 'Registration failed'); }
    finally { setLoading(false); }
  };

  return (
    <div style={{minHeight:'100vh',background:'#f1f5fb',display:'flex',flexDirection:'column'}}>
      <div style={{background:'#fff',borderBottom:'1px solid #e0e6f7',padding:'0 48px',height:68,display:'flex',alignItems:'center',justifyContent:'space-between',boxShadow:'0 1px 12px rgba(60,101,245,.07)'}}>
        <div style={{display:'flex',alignItems:'center',gap:9}}>
          <div style={{width:36,height:36,borderRadius:9,background:'linear-gradient(135deg,#3c65f5,#6b8ef7)',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:900,fontSize:13,color:'#fff'}}>SI</div>
          <span style={{fontWeight:900,fontSize:'1.1rem',color:'#05264e'}}>SIPMS</span>
        </div>
        <div style={{display:'flex',gap:10}}>
          <Link to="/register" style={{padding:'8px 20px',borderRadius:8,background:'#3c65f5',color:'#fff',fontWeight:700,fontSize:'0.875rem',textDecoration:'none'}}>Register</Link>
          <Link to="/login"    style={{padding:'8px 20px',borderRadius:8,border:'1.5px solid #e0e6f7',color:'#05264e',fontWeight:700,fontSize:'0.875rem',textDecoration:'none',background:'#fff'}}>Sign In</Link>
        </div>
      </div>

      <div style={{flex:1,display:'flex',alignItems:'center',justifyContent:'center',padding:40}}>
        <div style={{width:'100%',maxWidth:440}}>
          <div style={{textAlign:'center',marginBottom:28}}>
            <h1 style={{fontSize:'2rem',fontWeight:900,color:'#05264e',marginBottom:8}}>Create Your Account</h1>
            <p style={{fontSize:'0.88rem',color:'#4f5e64'}}>Join thousands of students and companies on SIPMS</p>
          </div>

          <div style={{background:'#fff',borderRadius:20,padding:32,border:'1px solid #e0e6f7',boxShadow:'0 4px 24px rgba(60,101,245,.08)'}}>
            <div style={{display:'flex',background:'#f1f5fb',borderRadius:10,padding:4,marginBottom:22}}>
              {[{v:'student',l:'🎓 Student'},{v:'company',l:'🏢 Company'}].map(r=>(
                <button key={r.v} onClick={()=>setForm({...form,role:r.v})} style={{
                  flex:1,padding:'9px',borderRadius:7,border:'none',fontFamily:'inherit',
                  background:form.role===r.v?'#3c65f5':'transparent',
                  color:form.role===r.v?'#fff':'#4f5e64',
                  fontSize:'0.875rem',fontWeight:800,cursor:'pointer',transition:'all .15s',
                }}>{r.l}</button>
              ))}
            </div>

            <form onSubmit={go} style={{display:'flex',flexDirection:'column',gap:14}}>
              {[{f:'name',l:'Full Name',t:'text',p:'John Doe'},{f:'email',l:'Email',t:'email',p:'you@example.com'},{f:'password',l:'Password',t:'password',p:'Min 6 characters',min:6}].map(({f,l,t,p,min})=>(
                <div key={f}>
                  <label style={{display:'block',fontSize:'0.82rem',fontWeight:700,color:'#05264e',marginBottom:6}}>{l}</label>
                  <input type={t} className="input-field" placeholder={p} minLength={min}
                    value={form[f]} onChange={e=>setForm({...form,[f]:e.target.value})} required/>
                </div>
              ))}
              {form.role==='company' && (
                <div>
                  <label style={{display:'block',fontSize:'0.82rem',fontWeight:700,color:'#05264e',marginBottom:6}}>Company Name</label>
                  <input type="text" className="input-field" placeholder="Your company name"
                    value={form.companyName} onChange={e=>setForm({...form,companyName:e.target.value})} required/>
                </div>
              )}
              <button type="submit" className="btn-primary" disabled={loading} style={{width:'100%',padding:13,fontSize:'0.92rem',marginTop:4}}>
                {loading?'Creating...':'Create Account →'}
              </button>
            </form>
            <p style={{textAlign:'center',fontSize:'0.85rem',color:'#4f5e64',marginTop:18}}>
              Already have an account? <Link to="/login" style={{color:'#3c65f5',fontWeight:800,textDecoration:'none'}}>Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
