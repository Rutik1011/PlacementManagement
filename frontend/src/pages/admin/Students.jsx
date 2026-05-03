import React, { useEffect, useState } from 'react';
import API from '../../services/api';
import { LoadingSpinner, Pagination, EmptyState, CompanyLogo } from '../../components/common';

export default function AdminStudents() {
  const [data, setData] = useState({ rows: [], pagination: {} });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const resize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  useEffect(() => {
    setLoading(true);
    API.get(`/students?page=${page}&limit=10&search=${search}`)
      .then(({ data: d }) =>
        setData({ rows: d.data, pagination: d.pagination })
      )
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [page, search]);

  return (
    <div>

      {/* Header */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: 24
      }}>
        <div>
          <h1 style={{
            fontSize: 'clamp(1.2rem,2vw,1.65rem)',
            fontWeight: 900,
            color: '#05264e'
          }}>
            Students
          </h1>
          <p style={{
            fontSize: '0.85rem',
            color: '#a0abb8',
            marginTop: 3
          }}>
            {data.pagination.total || 0} registered students
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="card" style={{ marginBottom: 16, padding: 16 }}>
        <input
          className="input-field"
          style={{ maxWidth: 320, width: '100%' }}
          placeholder="🔍  Search by name or email..."
          value={search}
          onChange={e => { setSearch(e.target.value); setPage(1); }}
        />
      </div>

      {loading ? <LoadingSpinner /> : (
        <div className="card" style={{ padding: isMobile ? 16 : 0 }}>

          {data.rows.length === 0 ? (
            <EmptyState
              title="No students found"
              description="Students appear here after registering."
            />
          ) : isMobile ? (

            /* ---------------- MOBILE CARD VIEW ---------------- */

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {data.rows.map(s => (
                <div key={s.id}
                  style={{
                    border: '1px solid #f0f5ff',
                    borderRadius: 14,
                    padding: 16
                  }}
                >

                  {/* Top */}
                  <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
                    <CompanyLogo name={s.user?.name} size={40} radius={10} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 800, color: '#05264e' }}>
                        {s.user?.name}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: '#a0abb8' }}>
                        {s.user?.email}
                      </div>
                    </div>
                  </div>

                  {/* Info */}
                  <div style={{ fontSize: '0.82rem', marginBottom: 6 }}>
                    🎓 {s.college || '—'} {s.branch && `· ${s.branch}`}
                  </div>

                  <div style={{ marginBottom: 8 }}>
                    {s.cgpa
                      ? <span style={{
                          background: '#d1fae5',
                          color: '#065f46',
                          padding: '3px 10px',
                          borderRadius: 6,
                          fontSize: '0.75rem',
                          fontWeight: 800
                        }}>{s.cgpa}</span>
                      : <span style={{ color: '#a0abb8' }}>CGPA —</span>}
                  </div>

                  <div style={{ marginBottom: 8 }}>
                    <span style={{
                      background: s.profileComplete ? '#d1fae5' : '#f3f4f6',
                      color: s.profileComplete ? '#065f46' : '#6b7280',
                      padding: '3px 10px',
                      borderRadius: 6,
                      fontSize: '0.75rem',
                      fontWeight: 800
                    }}>
                      {s.profileComplete ? '✓ Complete' : 'Incomplete'}
                    </span>
                  </div>

                  {/* Skills */}
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 8 }}>
                    {(s.skills || '').split(',').slice(0, 3).map((sk, j) => (
                      <span key={j} className="skill-tag">{sk.trim()}</span>
                    ))}
                  </div>

                  <div style={{
                    fontSize: '0.75rem',
                    color: '#a0abb8',
                    fontWeight: 600
                  }}>
                    Joined: {new Date(s.user?.createdAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric'
                    })}
                  </div>

                </div>
              ))}
            </div>

          ) : (

            /* ---------------- DESKTOP TABLE VIEW ---------------- */

            <div style={{ overflowX: 'auto' }}>
              <table style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontSize: '0.875rem',
                minWidth: 900
              }}>
                <thead>
                  <tr style={{
                    borderBottom: '1.5px solid #f0f5ff',
                    background: '#f8faff'
                  }}>
                    {['Student','College / Branch','CGPA','Profile','Skills','Joined']
                      .map(h => (
                        <th key={h}
                          style={{
                            padding: '13px 20px',
                            textAlign: 'left',
                            color: '#a0abb8',
                            fontWeight: 700,
                            fontSize: '0.72rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em'
                          }}>
                          {h}
                        </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {data.rows.map(s => (
                    <tr key={s.id}
                      style={{ borderBottom: '1px solid #f5f7ff' }}>

                      <td style={{ padding: '14px 20px' }}>
                        <div style={{ display: 'flex', gap: 10 }}>
                          <CompanyLogo name={s.user?.name} size={36} radius={9}/>
                          <div>
                            <div style={{ fontWeight: 700, color: '#05264e' }}>
                              {s.user?.name}
                            </div>
                            <div style={{ fontSize: '0.72rem', color: '#a0abb8' }}>
                              {s.user?.email}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td style={{ padding: '14px 20px' }}>
                        <div style={{ fontWeight: 600 }}>
                          {s.college || '—'}
                        </div>
                        <div style={{ fontSize: '0.72rem', color: '#a0abb8' }}>
                          {s.branch}
                        </div>
                      </td>

                      <td style={{ padding: '14px 20px' }}>
                        {s.cgpa || '—'}
                      </td>

                      <td style={{ padding: '14px 20px' }}>
                        {s.profileComplete ? '✓ Complete' : 'Incomplete'}
                      </td>

                      <td style={{ padding: '14px 20px', maxWidth: 200 }}>
                        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                          {(s.skills || '').split(',').slice(0,3).map((sk,j)=>(
                            <span key={j} className="skill-tag">{sk.trim()}</span>
                          ))}
                        </div>
                      </td>

                      <td style={{ padding: '14px 20px', color: '#a0abb8' }}>
                        {new Date(s.user?.createdAt).toLocaleDateString('en-IN',{
                          day:'numeric',month:'short',year:'numeric'
                        })}
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination */}
          <div style={{ marginTop: 20 }}>
            <Pagination
              page={page}
              pages={data.pagination.pages}
              onPageChange={setPage}
            />
          </div>

        </div>
      )}
    </div>
  );
}