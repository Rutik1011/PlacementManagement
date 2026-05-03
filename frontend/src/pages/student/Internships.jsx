import React, { useEffect, useState } from 'react';
import API from '../../services/api';
import { LoadingSpinner, Pagination, EmptyState, CompanyLogo } from '../../components/common';
import toast from 'react-hot-toast';

export default function StudentInternships() {
  const [data, setData] = useState({rows:[],pagination:{}});
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [type, setType] = useState('');
  const [page, setPage] = useState(1);
  const [modal, setModal] = useState(null);
  const [letter, setLetter] = useState('');
  const [applying, setApplying] = useState(false);

  const load = () => {
    setLoading(true);
    API.get(`/internships?page=${page}&limit=8&search=${search}&type=${type}`)
      .then(({data:d})=>setData({rows:d.data,pagination:d.pagination}))
      .catch(console.error).finally(()=>setLoading(false));
  };
  useEffect(load,[page,search,type]);

  const apply = async () => {
    setApplying(true);
    try { await API.post('/applications',{internshipId:modal.id,coverLetter:letter}); toast.success('Application submitted!'); setModal(null);setLetter(''); }
    catch(e){ toast.error(e.response?.data?.message||'Failed'); }
    finally { setApplying(false); }
  };

  const daysLeft = d => Math.max(0, Math.ceil((new Date(d)-new Date())/(86400000)));

  return (
    <div>
      <div style={{marginBottom:24}}>
        <h1 style={{fontSize:'1.65rem',fontWeight:900,color:'#05264e'}}>Find a Job</h1>
        <p style={{fontSize:'0.85rem',color:'#a0abb8',marginTop:3}}>{data.pagination.total||0} internships available</p>
      </div>

      {/* Search bar - JobBox style */}
      <div style={{background:'#fff',borderRadius:14,padding:'14px 18px',border:'1px solid #e0e6f7',boxShadow:'0 4px 20px rgba(60,101,245,.07)',marginBottom:18,display:'flex',gap:0,alignItems:'center'}}>
        <div style={{display:'flex',alignItems:'center',gap:8,flex:1,borderRight:'1.5px solid #e0e6f7',paddingRight:16,marginRight:16}}>
          <svg width="16" height="16" fill="none" stroke="#a0abb8" strokeWidth="2.5" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          <input style={{border:'none',outline:'none',fontSize:'0.9rem',color:'#05264e',width:'100%',fontFamily:'inherit',fontWeight:600}} placeholder="Job title, skills, keyword..." value={search} onChange={e=>{setSearch(e.target.value);setPage(1);}}/>
        </div>
        <div style={{display:'flex',alignItems:'center',gap:8,paddingRight:16,borderRight:'1.5px solid #e0e6f7',marginRight:16}}>
          <svg width="13" height="13" fill="none" stroke="#a0abb8" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          <select style={{border:'none',outline:'none',fontSize:'0.875rem',color:type?'#05264e':'#a0abb8',background:'transparent',fontFamily:'inherit',fontWeight:700,cursor:'pointer'}} value={type} onChange={e=>{setType(e.target.value);setPage(1);}}>
            <option value="">Work Type</option>
            <option value="onsite">Onsite</option>
            <option value="remote">Remote</option>
            <option value="hybrid">Hybrid</option>
          </select>
        </div>
        <button onClick={load} className="btn-primary" style={{padding:'10px 24px',fontSize:'0.88rem',gap:6}}>
          <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          Search
        </button>
      </div>

      {/* Popular searches */}
      <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:24,flexWrap:'wrap'}}>
        <span style={{fontSize:'0.8rem',fontWeight:800,color:'#05264e'}}>Popular:</span>
        {['React','Python','Marketing','Data Science','UI/UX','Finance'].map(s=>(
          <button key={s} onClick={()=>{setSearch(s);setPage(1);}} style={{background:'none',border:'none',cursor:'pointer',fontSize:'0.8rem',color:'#3c65f5',fontWeight:700,textDecoration:'underline',textDecorationStyle:'dotted',fontFamily:'inherit'}}>
            {s}
          </button>
        ))}
      </div>

      {/* Grid */}
      {loading ? <LoadingSpinner/> : data.rows.length===0 ? (
        <div className="card"><EmptyState title="No jobs found" description="Try different keywords or clear filters."/></div>
      ) : (
        <>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(290px,1fr))',gap:14}}>
            {data.rows.map((job,i)=>(
              <div key={job.id} className="job-card fade-up">
                {/* Top */}
                <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',marginBottom:14}}>
                  <div style={{display:'flex',alignItems:'center',gap:11}}>
                    <CompanyLogo name={job.company?.companyName} size={44} radius={11}/>
                    <div>
                      <div style={{fontWeight:800,fontSize:'0.92rem',color:'#05264e'}}>{job.company?.companyName}</div>
                      <div style={{fontSize:'0.7rem',color:'#a0abb8',display:'flex',alignItems:'center',gap:3,marginTop:1}}>
                        <svg width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                        {job.location}
                      </div>
                    </div>
                  </div>
                  <span style={{background:'#e0e9ff',color:'#3c65f5',padding:'3px 9px',borderRadius:6,fontSize:'0.68rem',fontWeight:800,whiteSpace:'nowrap'}}>
                    {daysLeft(job.lastDate)}d left
                  </span>
                </div>

                {/* Title */}
                <h3 style={{fontSize:'1rem',fontWeight:900,color:'#05264e',marginBottom:8,lineHeight:1.3}}>{job.title}</h3>

                {/* Type tags */}
                <div style={{display:'flex',gap:6,flexWrap:'wrap',marginBottom:10}}>
                  <span className={`type-${job.type||'onsite'}`}>{job.type||'onsite'}</span>
                  <span className="skill-tag">⏱ {job.duration}</span>
                </div>

                {/* Description */}
                <p style={{fontSize:'0.78rem',color:'#4f5e64',lineHeight:1.65,marginBottom:10,display:'-webkit-box',WebkitLineClamp:2,WebkitBoxOrient:'vertical',overflow:'hidden'}}>
                  {job.description}
                </p>

                {/* Skill tags */}
                {job.requiredSkills && (
                  <div style={{display:'flex',gap:5,flexWrap:'wrap',marginBottom:12}}>
                    {job.requiredSkills.split(',').slice(0,3).map((sk,j)=>(
                      <span key={j} className="skill-tag">{sk.trim()}</span>
                    ))}
                  </div>
                )}

                {/* Bottom */}
                <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',paddingTop:12,borderTop:'1px solid #f0f5ff'}}>
                  <div>
                    <div style={{fontSize:'1rem',fontWeight:900,color:'#05264e'}}>{job.stipend?`₹${Number(job.stipend).toLocaleString()}/mo`:'Unpaid'}</div>
                    <div style={{fontSize:'0.68rem',color:'#a0abb8'}}>{job.openings} opening{job.openings>1?'s':''}</div>
                  </div>
                  <button onClick={()=>{setModal(job);setLetter('');}} className="btn-primary" style={{padding:'8px 18px',fontSize:'0.82rem'}}>
                    Apply Now
                  </button>
                </div>
              </div>
            ))}
          </div>
          <Pagination page={page} pages={data.pagination.pages} onPageChange={setPage}/>
        </>
      )}

      {/* Apply modal */}
      {modal && (
        <div style={{position:'fixed',inset:0,background:'rgba(5,38,78,.45)',zIndex:9999,display:'flex',alignItems:'center',justifyContent:'center',padding:16}}>
          <div style={{background:'#fff',borderRadius:20,padding:28,width:'100%',maxWidth:440,boxShadow:'0 20px 60px rgba(60,101,245,.2)'}}>
            <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:20}}>
              <CompanyLogo name={modal.company?.companyName} size={48}/>
              <div>
                <h3 style={{fontSize:'1.05rem',fontWeight:900,color:'#05264e'}}>{modal.title}</h3>
                <p style={{fontSize:'0.8rem',color:'#a0abb8'}}>{modal.company?.companyName} · {modal.location}</p>
              </div>
            </div>
            <label style={{display:'block',fontSize:'0.82rem',fontWeight:700,color:'#05264e',marginBottom:7}}>Cover Letter <span style={{color:'#a0abb8',fontWeight:400}}>(optional)</span></label>
            <textarea className="input-field" rows={4} placeholder="Tell them why you're a great fit..." style={{resize:'none',borderRadius:10}} value={letter} onChange={e=>setLetter(e.target.value)}/>
            <div style={{display:'flex',gap:10,marginTop:18}}>
              <button onClick={apply} disabled={applying} className="btn-primary" style={{flex:1,padding:12,fontSize:'0.9rem',opacity:applying?.7:1}}>
                {applying?'Submitting...':'Submit Application'}
              </button>
              <button onClick={()=>setModal(null)} className="btn-secondary" style={{padding:'12px 18px'}}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
