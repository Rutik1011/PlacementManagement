import React, { useEffect, useState } from 'react';
import API from '../../services/api';
import { LoadingSpinner, EmptyState, Badge, CompanyLogo } from '../../components/common';

export default function StudentInterviews() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{ API.get('/interviews').then(({data})=>setItems(data.data)).catch(console.error).finally(()=>setLoading(false)); },[]);

  const upcoming = items.filter(i=>new Date(i.scheduledAt)>new Date());
  const past = items.filter(i=>new Date(i.scheduledAt)<=new Date());

  const Card = ({iv}) => (
    <div className="job-card" style={{padding:20}}>
      <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:12}}>
        <CompanyLogo name={iv.application?.internship?.company?.companyName||'?'} size={42} radius={10}/>
        <div style={{flex:1}}>
          <div style={{fontWeight:800,fontSize:'0.92rem',color:'#05264e'}}>{iv.application?.internship?.title}</div>
          <div style={{fontSize:'0.72rem',color:'#a0abb8'}}>{iv.application?.internship?.company?.companyName}</div>
        </div>
        <Badge status={iv.status}/>
      </div>
      <div style={{display:'flex',gap:6,flexWrap:'wrap',marginBottom:10}}>
        <span className="skill-tag">📅 {new Date(iv.scheduledAt).toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}</span>
        <span className="skill-tag">{iv.mode==='online'?'💻 Online':'🏢 In-person'}</span>
        {iv.duration && <span className="skill-tag">⏱ {iv.duration} min</span>}
      </div>
      {iv.venue && <div style={{fontSize:'0.78rem',color:'#4f5e64',marginBottom:8,fontWeight:600}}>📍 {iv.venue}</div>}
      {iv.notes && <div style={{fontSize:'0.78rem',color:'#4f5e64',background:'#f5f7ff',borderRadius:8,padding:'8px 12px',marginBottom:8}}>{iv.notes}</div>}
      {iv.meetingLink && (
        <a href={iv.meetingLink} target="_blank" rel="noreferrer" className="btn-primary" style={{display:'inline-flex',padding:'8px 18px',fontSize:'0.82rem',textDecoration:'none'}}>
          Join Meeting →
        </a>
      )}
    </div>
  );

  if (loading) return <LoadingSpinner/>;

  return (
    <div>
      <div style={{marginBottom:24}}>
        <h1 style={{fontSize:'1.65rem',fontWeight:900,color:'#05264e'}}>My Interviews</h1>
        <p style={{fontSize:'0.85rem',color:'#a0abb8',marginTop:3}}>{items.length} total interviews</p>
      </div>

      {items.length===0 ? (
        <div className="card"><EmptyState title="No interviews scheduled" description="Interviews will appear here once a company schedules them."/></div>
      ) : (
        <>
          {upcoming.length>0 && (
            <div style={{marginBottom:28}}>
              <h2 style={{fontSize:'1rem',fontWeight:800,color:'#05264e',marginBottom:14}}>🗓 Upcoming ({upcoming.length})</h2>
              <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))',gap:14}}>
                {upcoming.map(iv=><Card key={iv.id} iv={iv}/>)}
              </div>
            </div>
          )}
          {past.length>0 && (
            <div>
              <h2 style={{fontSize:'1rem',fontWeight:800,color:'#05264e',marginBottom:14}}>📁 Past ({past.length})</h2>
              <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))',gap:14}}>
                {past.map(iv=><Card key={iv.id} iv={iv}/>)}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
