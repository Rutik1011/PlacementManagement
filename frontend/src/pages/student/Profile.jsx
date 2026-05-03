import React, { useState, useEffect } from 'react';
import API from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import { LoadingSpinner } from '../../components/common';

export default function StudentProfile() {
  const { user, refreshProfile } = useAuth();
  const [form, setForm] = useState({phone:'',college:'',branch:'',year:'',cgpa:'',skills:'',bio:''});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [profile, setProfile] = useState(null);

  useEffect(()=>{
    API.get('/students/profile').then(({data})=>{
      const p = data.data;
      setProfile(p);
      setForm({phone:p.phone||'',college:p.college||'',branch:p.branch||'',year:p.year||'',cgpa:p.cgpa||'',skills:p.skills||'',bio:p.bio||''});
    }).catch(console.error).finally(()=>setLoading(false));
  },[]);

  const save = async e => {
    e.preventDefault(); setSaving(true);
    try { await API.put('/students/profile',form); toast.success('Profile saved!'); refreshProfile(); }
    catch { toast.error('Save failed'); }
    finally { setSaving(false); }
  };

  const uploadResume = async e => {
    const file = e.target.files[0]; if (!file) return;
    if (file.type!=='application/pdf') { toast.error('Only PDF files'); return; }
    setUploading(true);
    const fd = new FormData(); fd.append('resume', file);
    try { 
      await API.post('/students/resume', fd, {headers:{'Content-Type':'multipart/form-data'}}); 
      toast.success('Resume uploaded!'); 
      // Re-fetch profile to get the new resume path
      const {data} = await API.get('/students/profile');
      setProfile(data.data);
      refreshProfile(); 
    }
    catch { toast.error('Upload failed'); }
    finally { setUploading(false); }
  };

  // --- NEW: Function to View Resume ---
const viewResume = () => {
  if (!profile?.resumePath) {
    toast.error("No resume found");
    return;
  }

  console.log("Resume path:", profile.resumePath);

  window.open(
    `http://localhost:5000/${profile.resumePath}`,
    "_blank"
  );
};

  if (loading) return <LoadingSpinner/>;

  const fields = [
    {f:'phone',l:'Phone Number',t:'text',p:'+91 98765 43210',half:true},
    {f:'college',l:'College / University',t:'text',p:'IIT Mumbai',half:true},
    {f:'branch',l:'Branch / Major',t:'text',p:'Computer Science',half:true},
    {f:'year',l:'Year of Study',t:'number',p:'3',half:true},
    {f:'cgpa',l:'CGPA / Percentage',t:'number',p:'8.5',half:true},
    {f:'skills',l:'Skills (comma separated)',t:'text',p:'React, Node.js, Python...',half:false},
    {f:'bio',l:'Bio / About',t:'textarea',p:'Tell recruiters about yourself...',half:false},
  ];

  return (
    <div>
      <div style={{marginBottom:24}}>
        <h1 style={{fontSize:'1.65rem',fontWeight:900,color:'#05264e'}}>My Profile</h1>
        <p style={{fontSize:'0.85rem',color:'#a0abb8',marginTop:3}}>Complete your profile to improve your chances</p>
      </div>

      <div style={{display:'grid',gridTemplateColumns:'1fr 280px',gap:18,alignItems:'start'}}>
        {/* Form Content */}
        <div className="card">
          <h2 style={{fontSize:'1rem',fontWeight:800,color:'#05264e',marginBottom:20}}>Personal Information</h2>
          <form onSubmit={save}>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:14,marginBottom:14}}>
              {fields.filter(f=>f.half).map(({f,l,t,p})=>(
                <div key={f}>
                  <label style={{display:'block',fontSize:'0.8rem',fontWeight:700,color:'#05264e',marginBottom:6}}>{l}</label>
                  <input type={t} className="input-field" placeholder={p} value={form[f]} onChange={e=>setForm({...form,[f]:e.target.value})}/>
                </div>
              ))}
            </div>
            {fields.filter(f=>!f.half).map(({f,l,t,p})=>(
              <div key={f} style={{marginBottom:14}}>
                <label style={{display:'block',fontSize:'0.8rem',fontWeight:700,color:'#05264e',marginBottom:6}}>{l}</label>
                {t==='textarea'
                  ? <textarea className="input-field" rows={3} placeholder={p} style={{resize:'none',borderRadius:8}} value={form[f]} onChange={e=>setForm({...form,[f]:e.target.value})}/>
                  : <input type={t} className="input-field" placeholder={p} value={form[f]} onChange={e=>setForm({...form,[f]:e.target.value})}/>
                }
              </div>
            ))}
            <button type="submit" className="btn-primary" disabled={saving} style={{width:'100%',padding:12,fontSize:'0.9rem',marginTop:6, borderRadius: 12}}>
              {saving?'Saving...':'Save Profile'}
            </button>
          </form>
        </div>

        {/* Sidebar */}
        <div style={{display:'flex',flexDirection:'column',gap:14}}>
          {/* Resume section */}
          <div className="card">
            <h2 style={{fontSize:'0.92rem',fontWeight:800,color:'#05264e',marginBottom:14}}>Resume / CV</h2>
            {profile?.resumePath
              ? <>
                  <div style={{background:'#f0f5ff',borderRadius:10,padding:'12px 14px',marginBottom:12,display:'flex',alignItems:'center',gap:8}}>
                    <span style={{fontSize:'1.2rem'}}>📄</span>
                    <div style={{flex: 1}}>
                      <div style={{fontSize:'0.8rem',fontWeight:700,color:'#3c65f5'}}>Resume uploaded</div>
                      <div style={{fontSize:'0.68rem',color:'#a0abb8'}}>PDF file</div>
                    </div>
                  </div>
                  
                  {/* --- NEW: View Button --- */}
                  <button 
                  
                    onClick={viewResume}
                    className="btn-primary" 
                    style={{width:'100%', padding:'9px', fontSize:'0.82rem', marginBottom: 8, background: '#05264e', borderRadius: 10}}
                  >
                    👁 View Current Resume
                  </button>
                </>
              : <div style={{background:'#fff8e1',borderRadius:10,padding:'10px 14px',marginBottom:12,fontSize:'0.78rem',color:'#856404',fontWeight:600}}>
                  ⚠ No resume uploaded yet
                </div>
            }
            
            <label style={{display:'block',cursor:'pointer'}}>
              <input type="file" accept=".pdf" onChange={uploadResume} style={{display:'none'}}/>
              <div className="btn-outline" style={{width:'100%',justifyContent:'center',padding:'9px',fontSize:'0.82rem', borderRadius: 10}}>
                {uploading?'Uploading...': profile?.resumePath ? '🔄 Update Resume' : '📎 Upload PDF Resume'}
              </div>
            </label>
          </div>

          {/* Profile completion */}
          <div className="card">
            <h2 style={{fontSize:'0.92rem',fontWeight:800,color:'#05264e',marginBottom:14}}>Profile Completion</h2>
            {[{l:'Basic info',d:!!(form.phone&&form.college&&form.branch)},{l:'Resume uploaded',d:!!profile?.resumePath},{l:'Skills added',d:!!form.skills},{l:'Bio written',d:!!form.bio}].map(({l,d})=>(
              <div key={l} style={{display:'flex',alignItems:'center',gap:8,marginBottom:8}}>
                <div style={{width:18,height:18,borderRadius:'50%',background:d?'#3c65f5':'#e0e6f7',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                  {d && <svg width="10" height="10" viewBox="0 0 10 10"><path d="M1.5 5l2.5 2.5 4.5-4.5" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                </div>
                <span style={{fontSize:'0.78rem',fontWeight:600,color:d?'#05264e':'#a0abb8'}}>{l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}