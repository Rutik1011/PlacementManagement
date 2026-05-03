import React, { useState, useEffect, useRef } from 'react';
import API from '../../services/api';

export default function NotificationBell() {
  const [count, setCount] = useState(0);
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => { poll(); const t = setInterval(poll, 30000); return () => clearInterval(t); }, []);
  useEffect(() => {
    const h = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  const poll = async () => { try { const {data} = await API.get('/notifications/unread-count'); setCount(data.data.count); } catch {} };
  const toggle = () => {
    if (!open) API.get('/notifications?limit=8').then(({data}) => setItems(data.data)).catch(() => {});
    setOpen(v => !v);
  };
  const markAll = async () => {
    try { await API.patch('/notifications/mark-all-read'); setCount(0); setItems(n => n.map(x => ({...x, isRead:true}))); } catch {}
  };

  return (
    <div ref={ref} style={{position:'relative'}}>
      <button onClick={toggle} style={{
        width:38,height:38,borderRadius:8,border:'1.5px solid #e0e6f7',
        background:'#fff',display:'flex',alignItems:'center',justifyContent:'center',
        cursor:'pointer',color:'#4f5e64',position:'relative',
      }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
          <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
        </svg>
        {count > 0 && (
          <span style={{
            position:'absolute',top:-5,right:-5,
            background:'#ef4444',color:'#fff',
            width:18,height:18,borderRadius:'50%',fontSize:'0.62rem',fontWeight:800,
            display:'flex',alignItems:'center',justifyContent:'center',border:'2px solid #fff',
          }}>{count > 9 ? '9+' : count}</span>
        )}
      </button>

      {open && (
        <div style={{
          position:'fixed',right:28,top:74,width:340,background:'#fff',
          borderRadius:16,boxShadow:'0 8px 40px rgba(60,101,245,.18)',
          border:'1px solid #e0e6f7',zIndex:9999,overflow:'hidden',
        }}>
          <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'14px 18px',borderBottom:'1px solid #e0e6f7'}}>
            <span style={{fontWeight:800,fontSize:'0.95rem',color:'#05264e'}}>Notifications</span>
            {count > 0 && <button onClick={markAll} style={{background:'none',border:'none',cursor:'pointer',fontSize:'0.75rem',color:'#3c65f5',fontWeight:700}}>Mark all read</button>}
          </div>
          <div style={{maxHeight:340,overflowY:'auto'}}>
            {items.length === 0
              ? <div style={{textAlign:'center',padding:32,color:'#a0abb8',fontSize:'0.85rem'}}><div style={{fontSize:'2rem',marginBottom:8}}>🔔</div>No notifications</div>
              : items.map(n => (
                <div key={n.id} style={{padding:'12px 18px',borderBottom:'1px solid #f5f7ff',background:n.isRead?'#fff':'#f0f5ff'}}>
                  {!n.isRead && <div style={{width:7,height:7,borderRadius:'50%',background:'#3c65f5',marginBottom:5}}/>}
                  <div style={{fontSize:'0.83rem',fontWeight:700,color:'#05264e',marginBottom:3}}>{n.title}</div>
                  <div style={{fontSize:'0.75rem',color:'#4f5e64',lineHeight:1.5}}>{n.message}</div>
                  <div style={{fontSize:'0.68rem',color:'#a0abb8',marginTop:4}}>
                    {new Date(n.createdAt).toLocaleDateString('en-IN',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}
                  </div>
                </div>
              ))
            }
          </div>
          <div style={{padding:'10px 18px',background:'#f5f7ff',textAlign:'center'}}>
            <span style={{fontSize:'0.75rem',color:'#a0abb8'}}>{count > 0 ? `${count} unread` : '✓ All caught up'}</span>
          </div>
        </div>
      )}
    </div>
  );
}
