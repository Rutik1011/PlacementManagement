import React, { useEffect, useState } from 'react';
import API from '../../services/api';
import { LoadingSpinner, EmptyState, Badge, CompanyLogo } from '../../components/common';

export default function AdminInterviews() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/interviews')
      .then(({ data }) => setItems(data.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const upcoming = items.filter(i => new Date(i.scheduledAt) > new Date());
  const past = items.filter(i => new Date(i.scheduledAt) <= new Date());

  return (
    <div style={{ width: '100%' }}>

      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{
          fontSize: 'clamp(1.2rem,2vw,1.65rem)',
          fontWeight: 900,
          color: '#05264e'
        }}>
          All Interviews
        </h1>
        <p style={{ fontSize: '0.85rem', color: '#a0abb8', marginTop: 3 }}>
          {items.length} total interviews scheduled
        </p>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : items.length === 0 ? (
        <div className="card">
          <EmptyState
            title="No interviews yet"
            description="Interviews will appear here once companies schedule them."
          />
        </div>
      ) : (
        <div>

          {[{ label: 'Upcoming', list: upcoming }, { label: 'Past', list: past }]
            .map(({ label, list }) => list.length > 0 && (

              <div key={label} style={{ marginBottom: 32 }}>

                {/* Section Title */}
                <h2 style={{
                  fontSize: '1rem',
                  fontWeight: 800,
                  color: '#05264e',
                  marginBottom: 16,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  flexWrap: 'wrap'
                }}>
                  {label === 'Upcoming' ? '🗓' : '📁'} {label} ({list.length})
                </h2>

                {/* Responsive Grid */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))',
                  gap: 16
                }}>
                  {list.map(iv => (
                    <div key={iv.id} className="job-card" style={{ padding: 18 }}>

                      {/* Top Row */}
                      <div style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 10,
                        marginBottom: 12,
                        flexWrap: 'wrap'
                      }}>
                        <CompanyLogo
                          name={iv.application?.internship?.company?.companyName || '?'}
                          size={38}
                          radius={9}
                        />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{
                            fontWeight: 800,
                            fontSize: '0.88rem',
                            color: '#05264e',
                            wordBreak: 'break-word'
                          }}>
                            {iv.application?.internship?.title}
                          </div>
                          <div style={{
                            fontSize: '0.72rem',
                            color: '#a0abb8',
                            wordBreak: 'break-word'
                          }}>
                            {iv.application?.internship?.company?.companyName}
                          </div>
                        </div>
                        <Badge status={iv.status} />
                      </div>

                      {/* Student */}
                      <div style={{
                        fontSize: '0.78rem',
                        color: '#4f5e64',
                        fontWeight: 600,
                        marginBottom: 6,
                        wordBreak: 'break-word'
                      }}>
                        👤 {iv.application?.student?.user?.name}
                      </div>

                      {/* Date */}
                      <div style={{
                        fontSize: '0.78rem',
                        color: '#4f5e64',
                        fontWeight: 600,
                        marginBottom: 6
                      }}>
                        📅 {new Date(iv.scheduledAt).toLocaleDateString('en-IN', {
                          weekday: 'short',
                          day: 'numeric',
                          month: 'short',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </div>

                      {/* Mode + Link */}
                      <div style={{
                        fontSize: '0.78rem',
                        color: '#4f5e64',
                        fontWeight: 600,
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 6,
                        alignItems: 'center'
                      }}>
                        <span>
                          {iv.mode === 'online' ? '💻 Online' : '🏢 Offline'}
                        </span>

                        {iv.meetingLink && (
                          <a
                            href={iv.meetingLink}
                            target="_blank"
                            rel="noreferrer"
                            style={{
                              color: '#3c65f5',
                              fontWeight: 700,
                              textDecoration: 'none'
                            }}
                          >
                            Join →
                          </a>
                        )}

                        {iv.venue && (
                          <span style={{ color: '#a0abb8' }}>
                            · {iv.venue}
                          </span>
                        )}
                      </div>

                    </div>
                  ))}
                </div>

              </div>
            ))
          }

        </div>
      )}
    </div>
  );
}