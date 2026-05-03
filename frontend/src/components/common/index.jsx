import React from 'react';

/* ── Company logo with coloured initial ── */
export const CompanyLogo = ({ name = '?', size = 48, radius = 12 }) => {
  const palettes = [
    { bg:'#dbeafe', color:'#1e40af' }, { bg:'#d1fae5', color:'#065f46' },
    { bg:'#fef3c7', color:'#92400e' }, { bg:'#ede9fe', color:'#4c1d95' },
    { bg:'#fce7f3', color:'#9d174d' }, { bg:'#e0f2fe', color:'#0c4a6e' },
  ];
  const p = palettes[(name.charCodeAt(0) || 0) % palettes.length];
  return (
    <div style={{
      width: size, height: size, borderRadius: radius, flexShrink: 0,
      background: p.bg, display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: size * 0.38, fontWeight: 900, color: p.color, border: `1px solid ${p.bg}`,
    }}>
      {name.charAt(0).toUpperCase()}
    </div>
  );
};

/* ── Stats card (JobBox style) ── */
export const StatsCard = ({ title, value, icon, color = 'blue', subtitle }) => {
  const c = {
    blue:  { bg:'#e0e9ff', border:'#c8d4f5' },
    green: { bg:'#d1fae5', border:'#a7f3d0' },
    yellow:{ bg:'#fef3c7', border:'#fde68a' },
    purple:{ bg:'#ede9fe', border:'#ddd6fe' },
    red:   { bg:'#fee2e2', border:'#fca5a5' },
    indigo:{ bg:'#e0e7ff', border:'#c7d2fe' },
  }[color] || { bg:'#e0e9ff', border:'#c8d4f5' };
  return (
    <div className="fade-up" style={{
      background:'#fff', borderRadius:16, padding:'22px 20px',
      border:`1.5px solid ${c.border}`, boxShadow:'0 2px 16px rgba(60,101,245,.05)',
      transition:'all .2s', cursor:'default',
    }}
    onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-2px)';e.currentTarget.style.boxShadow='0 8px 24px rgba(60,101,245,.12)';}}
    onMouseLeave={e=>{e.currentTarget.style.transform='none';e.currentTarget.style.boxShadow='0 2px 16px rgba(60,101,245,.05)';}}>
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:14}}>
        <div style={{width:46,height:46,borderRadius:12,background:c.bg,display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.35rem'}}>{icon}</div>
        {subtitle && <span style={{fontSize:'0.7rem',color:'#a0abb8',fontWeight:600}}>{subtitle}</span>}
      </div>
      <div style={{fontSize:'1.9rem',fontWeight:900,color:'#05264e',lineHeight:1}}>{value}</div>
      <div style={{fontSize:'0.82rem',fontWeight:600,color:'#4f5e64',marginTop:6}}>{title}</div>
    </div>
  );
};

/* ── Status badge ── */
export const Badge = ({ status }) => {
  const s = {
    pending:    {bg:'#fff3cd',color:'#856404'},
    approved:   {bg:'#d1fae5',color:'#065f46'},
    rejected:   {bg:'#fee2e2',color:'#991b1b'},
    applied:    {bg:'#dbeafe',color:'#1e40af'},
    shortlisted:{bg:'#ede9fe',color:'#4c1d95'},
    selected:   {bg:'#d1fae5',color:'#065f46'},
    interview_scheduled:{bg:'#e0e7ff',color:'#3730a3'},
    withdrawn:  {bg:'#f3f4f6',color:'#374151'},
    scheduled:  {bg:'#dbeafe',color:'#1e40af'},
    completed:  {bg:'#d1fae5',color:'#065f46'},
    cancelled:  {bg:'#fee2e2',color:'#991b1b'},
    rescheduled:{bg:'#fef3c7',color:'#92400e'},
  }[status] || {bg:'#f3f4f6',color:'#374151'};
  return (
    <span style={{
      display:'inline-flex',alignItems:'center',gap:5,
      background:s.bg,color:s.color,
      padding:'4px 10px',borderRadius:6,fontSize:'0.72rem',fontWeight:800,whiteSpace:'nowrap',
    }}>
      <span style={{width:6,height:6,borderRadius:'50%',background:s.color,opacity:.7}}/>
      {status?.replace(/_/g,' ')}
    </span>
  );
};

/* ── Pagination ── */
export const Pagination = ({ page, pages, onPageChange }) => {
  if (!pages || pages <= 1) return null;
  return (
    <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:6,marginTop:28}}>
      <button onClick={()=>onPageChange(page-1)} disabled={page===1}
        style={{padding:'7px 16px',borderRadius:8,border:'1.5px solid #e0e6f7',background:'#fff',fontSize:'0.82rem',cursor:'pointer',fontWeight:700,color:'#4f5e64',opacity:page===1?.4:1}}>
        ← Prev
      </button>
      {Array.from({length:Math.min(pages,7)},(_,i)=>i+1).map(p=>(
        <button key={p} onClick={()=>onPageChange(p)} style={{
          width:36,height:36,borderRadius:8,border:'1.5px solid',
          borderColor:p===page?'#3c65f5':'#e0e6f7',
          background:p===page?'#3c65f5':'#fff',
          color:p===page?'#fff':'#4f5e64',fontSize:'0.82rem',fontWeight:800,cursor:'pointer',
        }}>{p}</button>
      ))}
      <button onClick={()=>onPageChange(page+1)} disabled={page===pages}
        style={{padding:'7px 16px',borderRadius:8,border:'1.5px solid #e0e6f7',background:'#fff',fontSize:'0.82rem',cursor:'pointer',fontWeight:700,color:'#4f5e64',opacity:page===pages?.4:1}}>
        Next →
      </button>
    </div>
  );
};

/* ── Spinner ── */
export const LoadingSpinner = () => (
  <div style={{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:'72px 0',gap:14}}>
    <div style={{width:42,height:42,borderRadius:'50%',border:'3px solid #e0e6f7',borderTopColor:'#3c65f5',animation:'spin .7s linear infinite'}}/>
    <span style={{fontSize:'0.85rem',color:'#a0abb8',fontWeight:600}}>Loading...</span>
  </div>
);

/* ── Empty state ── */
export const EmptyState = ({ title, description, action }) => (
  <div style={{textAlign:'center',padding:'56px 24px'}}>
    <div style={{fontSize:'3.5rem',marginBottom:12}}>📭</div>
    <div style={{fontSize:'1.1rem',fontWeight:800,color:'#05264e',marginBottom:6}}>{title}</div>
    {description && <div style={{fontSize:'0.85rem',color:'#a0abb8',marginBottom:action?20:0}}>{description}</div>}
    {action}
  </div>
);

/* ── Section title ── */
export const SectionTitle = ({ title, sub }) => (
  <div style={{textAlign:'center',marginBottom:36}}>
    <h2 style={{fontSize:'1.75rem',fontWeight:900,color:'#05264e'}}>{title}</h2>
    {sub && <p style={{fontSize:'0.88rem',color:'#4f5e64',marginTop:6}}>{sub}</p>}
  </div>
);
