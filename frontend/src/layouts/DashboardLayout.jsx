import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import NotificationBell from '../components/common/NotificationBell';

const NAV = {
  admin:   [{to:'/admin/dashboard',l:'Dashboard'},{to:'/admin/students',l:'Students'},{to:'/admin/companies',l:'Companies'},{to:'/admin/internships',l:'Internships'},{to:'/admin/interviews',l:'Interviews'}],
  student: [{to:'/student/dashboard',l:'Home'},{to:'/student/internships',l:'Find a Job'},{to:'/student/applications',l:'Applications'},{to:'/student/interviews',l:'Interviews'},{to:'/student/profile',l:'Profile'}],
  company: [{to:'/company/dashboard',l:'Home'},{to:'/company/internships',l:'Post Jobs'},{to:'/company/applications',l:'Candidates'},{to:'/company/interviews',l:'Interviews'},{to:'/company/profile',l:'Profile'}],
};

export default function DashboardLayout({ children }) {
  const { user, logout } = useAuth();
  const loc = useLocation();
  const nav = useNavigate();
  const links = NAV[user?.role] || [];
  const initials = (user?.name || 'U')
    .split(' ')
    .map(w => w[0])
    .join('')
    .toUpperCase()
    .slice(0,2);

  const [mobile, setMobile] = useState(window.innerWidth < 900);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const resize = () => setMobile(window.innerWidth < 900);
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  return (
    <div style={{minHeight:'100vh',background:'#f1f5fb'}}>

      {/* ───────── NAVBAR ───────── */}
      <header style={{
        background:'#fff',
        borderBottom:'1px solid #e0e6f7',
        padding:'0 20px',
        height:68,
        display:'flex',
        alignItems:'center',
        justifyContent:'space-between',
        position:'sticky',
        top:0,
        zIndex:200,
        boxShadow:'0 1px 12px rgba(60,101,245,.07)',
      }}>

        {/* Logo */}
        <Link to={`/${user?.role}/dashboard`}
          style={{display:'flex',alignItems:'center',gap:9,textDecoration:'none'}}>
          <div style={{
            width:36,height:36,borderRadius:9,
            background:'linear-gradient(135deg,#3c65f5,#6b8ef7)',
            display:'flex',alignItems:'center',justifyContent:'center',
            fontWeight:900,fontSize:15,color:'#fff'
          }}>SI</div>
          <span style={{
            fontWeight:900,
            fontSize:'1.05rem',
            color:'#05264e'
          }}>SIPMS</span>
        </Link>

        {/* Desktop Nav */}
        {!mobile && (
          <nav style={{display:'flex',alignItems:'center',gap:6}}>
            {links.map(lk => {
              const active = loc.pathname === lk.to;
              return (
                <Link key={lk.to} to={lk.to} style={{
                  padding:'6px 14px',
                  borderRadius:8,
                  textDecoration:'none',
                  fontSize:'0.85rem',
                  fontWeight: active ? 800 : 600,
                  color: active ? '#3c65f5' : '#4f5e64',
                  position:'relative'
                }}>
                  {lk.l}
                  {active && (
                    <span style={{
                      position:'absolute',
                      bottom:-2,
                      left:'50%',
                      transform:'translateX(-50%)',
                      width:18,
                      height:2.5,
                      background:'#3c65f5',
                      borderRadius:2
                    }}/>
                  )}
                </Link>
              );
            })}
          </nav>
        )}

        {/* Right Section */}
        <div style={{display:'flex',alignItems:'center',gap:10}}>
          {!mobile && <NotificationBell />}

          {!mobile && <div style={{width:1,height:28,background:'#e0e6f7'}}/>}

          {!mobile && (
            <>
              <div style={{display:'flex',alignItems:'center',gap:9}}>
                <div style={{
                  width:36,height:36,borderRadius:9,
                  background:'linear-gradient(135deg,#3c65f5,#6b8ef7)',
                  display:'flex',alignItems:'center',justifyContent:'center',
                  fontSize:'0.78rem',fontWeight:900,color:'#fff'
                }}>{initials}</div>
                <div>
                  <div style={{fontSize:'0.8rem',fontWeight:800,color:'#05264e'}}>
                    {user?.name}
                  </div>
                  <div style={{fontSize:'0.68rem',color:'#a0abb8'}}>
                    {user?.role}
                  </div>
                </div>
              </div>

              <button
                onClick={async()=>{await logout();nav('/login');}}
                style={{
                  background:'none',
                  border:'1.5px solid #e0e6f7',
                  borderRadius:8,
                  padding:'6px 12px',
                  fontSize:'0.8rem',
                  cursor:'pointer'
                }}>
                Logout
              </button>
            </>
          )}

          {/* Mobile Menu Button */}
          {mobile && (
            <button onClick={()=>setOpen(!open)}
              style={{
                background:'none',
                border:'none',
                fontSize:'1.4rem',
                cursor:'pointer'
              }}>
              ☰
            </button>
          )}
        </div>
      </header>

      {/* Mobile Dropdown */}
{/* Mobile Right Slide Drawer */}
{mobile && (
  <>
    {/* Overlay */}
    <div
      onClick={() => setOpen(false)}
      style={{
        position: 'fixed',
        inset: 0,
        background: open ? 'rgba(0,0,0,0.35)' : 'transparent',
        backdropFilter: open ? 'blur(2px)' : 'none',
        transition: 'all .3s ease',
        opacity: open ? 1 : 0,
        pointerEvents: open ? 'auto' : 'none',
        zIndex: 300
      }}
    />

    {/* Drawer */}
    <div
      style={{
        position: 'fixed',
        top: 0,
        right: 0,
        height: '100vh',
        width: '50vw',
        minWidth: 260,
        maxWidth: 380,
        background: '#fff',
        boxShadow: '-10px 0 40px rgba(0,0,0,.12)',
        padding: '28px 24px',
        transform: open ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform .35s cubic-bezier(.4,0,.2,1)',
        zIndex: 400,
        display: 'flex',
        flexDirection: 'column'
      }}
    >

      {/* Top User Section */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        marginBottom: 28
      }}>
        <div style={{
          width: 44,
          height: 44,
          borderRadius: 12,
          background: 'linear-gradient(135deg,#3c65f5,#6b8ef7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 900,
          color: '#fff'
        }}>
          {initials}
        </div>
        <div>
          <div style={{fontWeight: 800, color:'#05264e'}}>
            {user?.name}
          </div>
          <div style={{fontSize:'0.75rem',color:'#a0abb8'}}>
            {user?.role}
          </div>
        </div>
      </div>

      {/* Links */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 8
      }}>
        {links.map(lk => (
          <Link
            key={lk.to}
            to={lk.to}
            onClick={() => setOpen(false)}
            style={{
              padding: '10px 14px',
              borderRadius: 10,
              textDecoration: 'none',
              fontWeight: 600,
              color: loc.pathname === lk.to ? '#3c65f5' : '#4f5e64',
              background: loc.pathname === lk.to ? '#f0f5ff' : 'transparent',
              transition: 'all .2s'
            }}
          >
            {lk.l}
          </Link>
        ))}
      </div>

      <div style={{flex:1}} />

      {/* Logout */}
      <button
        onClick={async()=>{await logout();nav('/login');}}
        style={{
          marginTop: 20,
          padding: '10px',
          borderRadius: 10,
          border: 'none',
          background: '#fee2e2',
          color: '#991b1b',
          fontWeight: 700,
          cursor: 'pointer'
        }}
      >
        Logout
      </button>

    </div>
  </>
)}

      {/* Content */}
      <main style={{
        maxWidth:1280,
        margin:'0 auto',
        padding: mobile ? '20px 16px' : '32px 32px'
      }}>
        {children}
      </main>
    </div>
  );
}