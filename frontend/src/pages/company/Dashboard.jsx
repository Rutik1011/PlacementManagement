import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { Badge, LoadingSpinner, CompanyLogo } from '../../components/common';

export default function CompanyDashboard() {
  const { user, profile } = useAuth();
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{ API.get('/internships/my').then(({data})=>setInternships(data.data)).catch(console.error).finally(()=>setLoading(false)); },[]);

  if (loading) return <LoadingSpinner/>;

  const stats = [
    {l:'Total Postings',v:internships.length,icon:'💼',border:'#c8d4f5'},
    {l:'Approved',v:internships.filter(i=>i.status==='approved').length,icon:'✅',border:'#a7f3d0'},
    {l:'Pending Review',v:internships.filter(i=>i.status==='pending').length,icon:'⏳',border:'#fde68a'},
    {l:'Rejected',v:internships.filter(i=>i.status==='rejected').length,icon:'❌',border:'#fca5a5'},
  ];

  return (
    <div>
      {/* Banner */}
      <div style={{background:'linear-gradient(135deg,#3c65f5,#6b8ef7)',borderRadius:20,padding:'28px 32px',marginBottom:28,color:'#fff',position:'relative',overflow:'hidden'}}>
        <div style={{position:'absolute',right:-30,top:-30,width:200,height:200,borderRadius:'50%',background:'rgba(255,255,255,.07)'}}/>
        <div style={{position:'relative'}}>
          <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:6}}>
            <CompanyLogo name={profile?.companyName||user?.name} size={44} radius={11}/>
            <div>
              <h1 style={{fontSize:'1.4rem',fontWeight:900}}>{profile?.companyName||user?.name}</h1>
              <p style={{fontSize:'0.85rem',opacity:.8}}>{profile?.isVerified?'✓ Verified Company':'Pending verification'}</p>
            </div>
          </div>
        </div>
      </div>

      {!profile?.isVerified && (
        <div style={{background:'#fff3cd',border:'1.5px solid #fde68a',borderRadius:14,padding:'14px 20px',marginBottom:24,display:'flex',alignItems:'center',gap:10}}>
          <span style={{fontSize:'1.2rem'}}>⚠</span>
          <div>
            <div style={{fontWeight:800,color:'#856404',fontSize:'0.88rem'}}>Verification Pending</div>
            <div style={{fontSize:'0.78rem',color:'#92400e'}}>Your company needs admin approval before posting internships.</div>
          </div>
        </div>
      )}

      <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:14,marginBottom:28}}>
        {stats.map((s,i)=>(
          <div key={i} style={{background:'#fff',borderRadius:16,padding:'20px',border:`1.5px solid ${s.border}`,boxShadow:'0 2px 12px rgba(60,101,245,.05)',transition:'all .2s'}}
            onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-2px)';}}
            onMouseLeave={e=>{e.currentTarget.style.transform='none';}}>
            <div style={{fontSize:'1.5rem',marginBottom:10}}>{s.icon}</div>
            <div style={{fontSize:'1.8rem',fontWeight:900,color:'#05264e',lineHeight:1}}>{s.v}</div>
            <div style={{fontSize:'0.78rem',fontWeight:700,color:'#4f5e64',marginTop:6}}>{s.l}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:18}}>
          <h2 style={{fontSize:'1rem',fontWeight:800,color:'#05264e'}}>Recent Postings</h2>
          <Link to="/company/internships" className="btn-primary" style={{padding:'8px 18px',fontSize:'0.82rem',textDecoration:'none'}}>+ Post New Job</Link>
        </div>
        {internships.length===0
          ? <div style={{textAlign:'center',padding:'32px 0'}}><div style={{fontSize:'2rem',marginBottom:8}}>💼</div><p style={{color:'#a0abb8',fontSize:'0.85rem'}}>No internships posted yet</p></div>
          : internships.slice(0,6).map((job,i)=>(
            <div key={job.id} style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'12px 0',borderBottom:'1px solid #f5f7ff'}}>
              <div style={{display:'flex',alignItems:'center',gap:10}}>
                <div style={{width:38,height:38,borderRadius:10,background:'#e0e9ff',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1rem'}}>💼</div>
                <div>
                  <div style={{fontWeight:700,fontSize:'0.88rem',color:'#05264e'}}>{job.title}</div>
                  <div style={{fontSize:'0.72rem',color:'#a0abb8'}}>📍 {job.location} · Deadline: {new Date(job.lastDate).toLocaleDateString('en-IN',{day:'numeric',month:'short'})}</div>
                </div>
              </div>
              <Badge status={job.status}/>
            </div>
          ))
        }
      </div>
    </div>
  );
}
