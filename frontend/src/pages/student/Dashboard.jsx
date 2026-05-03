import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { Badge, LoadingSpinner, CompanyLogo } from '../../components/common';

export default function StudentDashboard() {
  const { user, profile } = useAuth();
  const [apps, setApps] = useState([]);
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([API.get('/applications/my'),API.get('/interviews')])
      .then(([a,i])=>{setApps(a.data.data);setInterviews(i.data.data);})
      .catch(console.error).finally(()=>setLoading(false));
  },[]);

  if (loading) return <LoadingSpinner/>;

  const upcoming = interviews.filter(i=>new Date(i.scheduledAt)>new Date()&&i.status==='scheduled');

  const stats = [
    {l:'Applications Sent',v:apps.length,icon:'📋',color:'blue',border:'#c8d4f5'},
    {l:'Shortlisted',v:apps.filter(a=>a.status==='shortlisted').length,icon:'⭐',color:'purple',border:'#ddd6fe'},
    {l:'Upcoming Interviews',v:upcoming.length,icon:'📅',color:'yellow',border:'#fde68a'},
    {l:'Selected',v:apps.filter(a=>a.status==='selected').length,icon:'✅',color:'green',border:'#a7f3d0'},
  ];

  return (
    <div>
      {/* Welcome banner */}
      <div style={{background:'linear-gradient(135deg,#3c65f5,#6b8ef7)',borderRadius:20,padding:'28px 32px',marginBottom:28,color:'#fff',position:'relative',overflow:'hidden'}}>
        <div style={{position:'absolute',right:-30,top:-30,width:200,height:200,borderRadius:'50%',background:'rgba(255,255,255,.07)'}}/>
        <div style={{position:'absolute',right:80,bottom:-50,width:150,height:150,borderRadius:'50%',background:'rgba(255,255,255,.05)'}}/>
        <div style={{position:'relative'}}>
          <h1 style={{fontSize:'1.5rem',fontWeight:900,marginBottom:4}}>Welcome back, {user?.name?.split(' ')[0]}! 👋</h1>
          <p style={{fontSize:'0.88rem',opacity:.85}}>Here's what's happening with your applications today.</p>
          {profile && profile.profileComplete === false && (
            <Link to="/student/profile" style={{display:'inline-flex',alignItems:'center',gap:6,marginTop:14,background:'rgba(255,255,255,.2)',color:'#fff',padding:'8px 18px',borderRadius:8,fontSize:'0.82rem',fontWeight:800,textDecoration:'none',border:'1px solid rgba(255,255,255,.3)'}}>
              ⚡ Complete your profile to apply
            </Link>
          )}
        </div>
      </div>

      {/* Stats */}
      <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:14,marginBottom:28}}>
        {stats.map((s,i)=>(
          <div key={i} style={{background:'#fff',borderRadius:16,padding:'20px',border:`1.5px solid ${s.border}`,boxShadow:'0 2px 12px rgba(60,101,245,.05)',transition:'all .2s'}}
            onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-2px)';e.currentTarget.style.boxShadow='0 8px 24px rgba(60,101,245,.12)';}}
            onMouseLeave={e=>{e.currentTarget.style.transform='none';e.currentTarget.style.boxShadow='0 2px 12px rgba(60,101,245,.05)';}}>
            <div style={{fontSize:'1.5rem',marginBottom:10}}>{s.icon}</div>
            <div style={{fontSize:'1.8rem',fontWeight:900,color:'#05264e',lineHeight:1}}>{s.v}</div>
            <div style={{fontSize:'0.78rem',fontWeight:700,color:'#4f5e64',marginTop:6}}>{s.l}</div>
          </div>
        ))}
      </div>

      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:18}}>
        {/* Recent applications */}
        <div className="card">
          <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:18}}>
            <h2 style={{fontSize:'1rem',fontWeight:800,color:'#05264e'}}>Recent Applications</h2>
            <Link to="/student/applications" style={{fontSize:'0.78rem',color:'#3c65f5',fontWeight:700,textDecoration:'none'}}>View all →</Link>
          </div>
          {apps.length===0
            ? <div style={{textAlign:'center',padding:'24px 0'}}>
                <div style={{fontSize:'2rem',marginBottom:8}}>📭</div>
                <p style={{fontSize:'0.82rem',color:'#a0abb8',marginBottom:12}}>No applications yet</p>
                <Link to="/student/internships" className="btn-primary" style={{padding:'8px 18px',fontSize:'0.82rem'}}>Browse Jobs</Link>
              </div>
            : apps.slice(0,5).map((a,i)=>(
                <div key={a.id} style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'11px 0',borderBottom:'1px solid #f5f7ff'}}>
                  <div style={{display:'flex',alignItems:'center',gap:10}}>
                    <CompanyLogo name={a.internship?.company?.companyName} size={36} radius={9}/>
                    <div>
                      <div style={{fontSize:'0.85rem',fontWeight:700,color:'#05264e'}}>{a.internship?.title}</div>
                      <div style={{fontSize:'0.72rem',color:'#a0abb8'}}>{a.internship?.company?.companyName}</div>
                    </div>
                  </div>
                  <Badge status={a.status}/>
                </div>
              ))
          }
        </div>

        {/* Upcoming interviews */}
        <div className="card">
          <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:18}}>
            <h2 style={{fontSize:'1rem',fontWeight:800,color:'#05264e'}}>Upcoming Interviews</h2>
            <Link to="/student/interviews" style={{fontSize:'0.78rem',color:'#3c65f5',fontWeight:700,textDecoration:'none'}}>View all →</Link>
          </div>
          {upcoming.length===0
            ? <div style={{textAlign:'center',padding:'24px 0'}}>
                <div style={{fontSize:'2rem',marginBottom:8}}>📅</div>
                <p style={{fontSize:'0.82rem',color:'#a0abb8'}}>No upcoming interviews</p>
              </div>
            : upcoming.slice(0,4).map((iv,i)=>(
                <div key={iv.id} style={{background:'#f5f7ff',borderRadius:12,padding:'12px 14px',marginBottom:10,border:'1px solid #e0e6f7'}}>
                  <div style={{fontWeight:800,fontSize:'0.88rem',color:'#05264e',marginBottom:4}}>{iv.application?.internship?.title}</div>
                  <div style={{fontSize:'0.75rem',color:'#4f5e64',fontWeight:600,marginBottom:3}}>
                    📅 {new Date(iv.scheduledAt).toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}
                  </div>
                  <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
                    <span style={{fontSize:'0.72rem',color:'#a0abb8'}}>{iv.mode==='online'?'💻 Online':'🏢 Offline'}</span>
                    {iv.meetingLink && <a href={iv.meetingLink} target="_blank" rel="noreferrer" style={{fontSize:'0.78rem',color:'#3c65f5',fontWeight:800,textDecoration:'none'}}>Join Meeting →</a>}
                  </div>
                </div>
              ))
          }
        </div>
      </div>
    </div>
  );
}
