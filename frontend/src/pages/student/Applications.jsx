import React, { useEffect, useState } from 'react';
import API from '../../services/api';
import { LoadingSpinner, EmptyState, Badge, CompanyLogo } from '../../components/common';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';

export default function StudentApplications() {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  const load = () => {
    setLoading(true);
    API.get('/applications/my').then(({data})=>setApps(data.data)).catch(console.error).finally(()=>setLoading(false));
  };
  useEffect(load,[]);

  const withdraw = async id => {
    if (!confirm('Withdraw this application?')) return;
    try { await API.delete(`/applications/${id}/withdraw`); toast.success('Withdrawn'); load(); }
    catch { toast.error('Failed'); }
  };

  const statuses = ['','applied','shortlisted','interview_scheduled','selected','rejected','withdrawn'];
  const filtered = filter ? apps.filter(a=>a.status===filter) : apps;

  return (
    <div>
      <div style={{marginBottom:24}}>
        <h1 style={{fontSize:'1.65rem',fontWeight:900,color:'#05264e'}}>My Applications</h1>
        <p style={{fontSize:'0.85rem',color:'#a0abb8',marginTop:3}}>{apps.length} total applications</p>
      </div>

      {/* Filter pills */}
      <div style={{display:'flex',gap:6,flexWrap:'wrap',marginBottom:20}}>
        {statuses.map(s=>(
          <button key={s} onClick={()=>setFilter(s)} style={{
            padding:'7px 16px',borderRadius:8,border:'1.5px solid',fontFamily:'inherit',
            borderColor:filter===s?'#3c65f5':'#e0e6f7',
            background:filter===s?'#3c65f5':'#fff',
            color:filter===s?'#fff':'#4f5e64',
            fontSize:'0.8rem',fontWeight:700,cursor:'pointer',transition:'all .15s',
            textTransform:'capitalize',
          }}>{s||'All'}</button>
        ))}
      </div>

      {loading ? <LoadingSpinner/> : filtered.length===0 ? (
        <div className="card">
          <EmptyState title="No applications yet" description="Browse jobs and start applying." action={<Link to="/student/internships" className="btn-primary" style={{padding:'10px 22px'}}>Browse Jobs</Link>}/>
        </div>
      ) : (
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))',gap:14}}>
          {filtered.map(a=>(
            <div key={a.id} className="job-card">
              <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',marginBottom:12}}>
                <div style={{display:'flex',alignItems:'center',gap:10}}>
                  <CompanyLogo name={a.internship?.company?.companyName} size={42} radius={10}/>
                  <div>
                    <div style={{fontWeight:800,fontSize:'0.92rem',color:'#05264e'}}>{a.internship?.title}</div>
                    <div style={{fontSize:'0.72rem',color:'#a0abb8'}}>{a.internship?.company?.companyName}</div>
                  </div>
                </div>
                <Badge status={a.status}/>
              </div>

              <div style={{display:'flex',gap:6,flexWrap:'wrap',marginBottom:12}}>
                <span className="skill-tag">📍 {a.internship?.location}</span>
                <span className="skill-tag">⏱ {a.internship?.duration}</span>
                {a.internship?.stipend && <span className="skill-tag">💰 ₹{Number(a.internship.stipend).toLocaleString()}/mo</span>}
              </div>

              {a.companyRemark && (
                <div style={{background:'#f5f7ff',borderRadius:8,padding:'8px 12px',marginBottom:12,fontSize:'0.78rem',color:'#4f5e64',borderLeft:'3px solid #3c65f5'}}>
                  <span style={{fontWeight:700,color:'#3c65f5'}}>Company: </span>{a.companyRemark}
                </div>
              )}

              {/* Interview info */}
              {a.interviews?.length > 0 && a.interviews[0].status==='scheduled' && (
                <div style={{background:'#e0e9ff',borderRadius:8,padding:'8px 12px',marginBottom:12,fontSize:'0.78rem',color:'#3c65f5',fontWeight:700}}>
                  📅 Interview: {new Date(a.interviews[0].scheduledAt).toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}
                  {a.interviews[0].meetingLink && <a href={a.interviews[0].meetingLink} target="_blank" rel="noreferrer" style={{marginLeft:8,color:'#2a52d4'}}>Join →</a>}
                </div>
              )}

              <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',paddingTop:12,borderTop:'1px solid #f0f5ff'}}>
                <span style={{fontSize:'0.72rem',color:'#a0abb8',fontWeight:600}}>
                  Applied {new Date(a.appliedAt||a.createdAt).toLocaleDateString('en-IN',{day:'numeric',month:'short'})}
                </span>
                {a.status==='applied' && (
                  <button onClick={()=>withdraw(a.id)} style={{background:'none',border:'1.5px solid #fee2e2',borderRadius:7,padding:'5px 12px',fontSize:'0.75rem',fontWeight:700,color:'#ef4444',cursor:'pointer',fontFamily:'inherit'}}>
                    Withdraw
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
