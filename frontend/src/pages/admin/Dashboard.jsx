import React, { useEffect, useState } from 'react';
import { Bar, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import API from '../../services/api';
import { StatsCard, LoadingSpinner } from '../../components/common';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/analytics/dashboard')
      .then(({data}) => setStats(data.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;
  if (!stats) return (
    <div className="card">
      <p style={{color:'#ef4444',fontWeight:700}}>
        ⚠ Failed to load analytics. Check backend connection.
      </p>
    </div>
  );

  const monthly = Array.isArray(stats.monthlyApps) ? stats.monthlyApps : [];

  return (
    <div style={{width:'100%'}}>
      
      {/* Header */}
      <div style={{marginBottom:28}}>
        <h1 style={{fontSize:'clamp(1.2rem,2vw,1.65rem)',fontWeight:900,color:'#05264e'}}>
          Dashboard Overview
        </h1>
        <p style={{fontSize:'0.88rem',color:'#a0abb8',marginTop:4}}>
          Platform analytics at a glance
        </p>
      </div>

      {/* Stats Grid */}
      <div
        style={{
          display:'grid',
          gridTemplateColumns:'repeat(auto-fit,minmax(170px,1fr))',
          gap:14,
          marginBottom:28
        }}
      >
        <StatsCard title="Total Students" value={stats.totalStudents||0} icon="🎓" color="blue" />
        <StatsCard title="Companies" value={stats.totalCompanies||0} icon="🏢" color="purple" />
        <StatsCard title="Active Internships" value={stats.totalInternships||0} icon="💼" color="green" />
        <StatsCard title="Total Applications" value={stats.totalApplications||0} icon="📋" color="yellow" />
        <StatsCard title="Pending Reviews" value={stats.pendingInternships||0} icon="⏳" color="red" />
        <StatsCard title="Interviews Scheduled" value={stats.upcomingInterviews||0} icon="📅" color="indigo" />
        <StatsCard title="Students Selected" value={stats.selectedCount||0} icon="✅" color="green" />
        <StatsCard title="Placement Rate" value={`${stats.placementRatio||0}%`} icon="📈" color="blue" />
      </div>

      {/* Charts Section */}
      <div
        style={{
          display:'grid',
          gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))',
          gap:18
        }}
      >

        {/* Bar Chart */}
        <div className="card" style={{width:'100%'}}>
          <h2 style={{fontSize:'1rem',fontWeight:800,color:'#05264e',marginBottom:20}}>
            Monthly Applications
          </h2>

          {monthly.length > 0 ? (
            <div style={{width:'100%',overflowX:'auto'}}>
              <Bar
                data={{
                  labels: monthly.map(m=>`${MONTHS[(m.month||1)-1]} '${String(m.year||'').slice(-2)}`),
                  datasets:[{
                    label:'Applications',
                    data:monthly.map(m=>Number(m.count)||0),
                    backgroundColor:'#3c65f5',
                    borderRadius:8,
                    borderSkipped:false,
                    hoverBackgroundColor:'#2a52d4'
                  }],
                }}
                options={{
                  responsive:true,
                  maintainAspectRatio:false,
                  plugins:{ legend:{display:false} },
                  scales:{
                    x:{ grid:{display:false}, ticks:{font:{weight:600}} },
                    y:{ grid:{color:'#f0f5ff'}, ticks:{font:{weight:600}} }
                  }
                }}
                height={300}
              />
            </div>
          ) : (
            <div style={{textAlign:'center',padding:'40px 0',color:'#a0abb8',fontSize:'0.88rem'}}>
              No application data yet
            </div>
          )}
        </div>

        {/* Doughnut Chart */}
        <div
          className="card"
          style={{
            display:'flex',
            flexDirection:'column',
            alignItems:'center',
            width:'100%'
          }}
        >
          <h2 style={{
            fontSize:'1rem',
            fontWeight:800,
            color:'#05264e',
            marginBottom:20,
            alignSelf:'flex-start'
          }}>
            Placement Rate
          </h2>

          <div style={{width:'100%',maxWidth:350}}>
            <Doughnut
              data={{
                labels:['Selected','Not Selected'],
                datasets:[{
                  data:[
                    stats.selectedCount||0,
                    Math.max(0,(stats.totalApplications||0)-(stats.selectedCount||0))
                  ],
                  backgroundColor:['#3c65f5','#e0e9ff'],
                  borderWidth:0,
                  hoverOffset:4
                }],
              }}
              options={{
                responsive:true,
                maintainAspectRatio:false,
                cutout:'72%',
                plugins:{
                  legend:{
                    position:'bottom',
                    labels:{font:{weight:700},padding:16}
                  }
                }
              }}
              height={280}
            />
          </div>

          <div style={{marginTop:16,textAlign:'center'}}>
            <div style={{fontSize:'clamp(1.8rem,4vw,2.2rem)',fontWeight:900,color:'#05264e'}}>
              {stats.placementRatio||0}%
            </div>
            <div style={{fontSize:'0.78rem',color:'#a0abb8'}}>
              placement ratio
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}