import React, { useEffect, useState } from 'react';
import API from '../../services/api';
import { LoadingSpinner, Badge, Pagination, EmptyState, CompanyLogo } from '../../components/common';
import toast from 'react-hot-toast';

export default function AdminInternships() {
  const [data, setData] = useState({ rows: [], pagination: {} });
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState('pending');
  const [page, setPage] = useState(1);
  const [modal, setModal] = useState(null);
  const [remark, setRemark] = useState('');

  const load = () => {
    setLoading(true);
    API.get(`/internships?status=${status}&page=${page}&limit=9`)
      .then(({ data: d }) => setData({ rows: d.data, pagination: d.pagination }))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(load, [status, page]);

  const decide = async (verdict) => {
    try {
      await API.patch(`/internships/${modal.id}/review`, {
        status: verdict,
        adminRemark: remark
      });
      toast.success(`Internship ${verdict}`);
      setModal(null);
      setRemark('');
      load();
    } catch {
      toast.error('Action failed');
    }
  };

  return (
    <div style={{ width: '100%' }}>

      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 'clamp(1.2rem,2vw,1.65rem)', fontWeight: 900, color: '#05264e' }}>
          Internship Review
        </h1>
        <p style={{ fontSize: '0.85rem', color: '#a0abb8', marginTop: 3 }}>
          Review and approve internship postings from companies
        </p>
      </div>

      {/* Tabs (Responsive) */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 6,
          background: '#fff',
          borderRadius: 12,
          padding: 6,
          border: '1px solid #e0e6f7',
          boxShadow: '0 2px 12px rgba(60,101,245,.05)',
          marginBottom: 20,
          width: 'fit-content',
          maxWidth: '100%'
        }}
      >
        {['pending', 'approved', 'rejected'].map((s) => (
          <button
            key={s}
            onClick={() => { setStatus(s); setPage(1); }}
            style={{
              padding: '9px 18px',
              borderRadius: 8,
              border: 'none',
              background: status === s ? '#3c65f5' : 'transparent',
              color: status === s ? '#fff' : '#a0abb8',
              fontSize: '0.85rem',
              fontWeight: 800,
              cursor: 'pointer',
              transition: 'all .15s',
              textTransform: 'capitalize',
              whiteSpace: 'nowrap'
            }}
          >
            {s}
          </button>
        ))}
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : data.rows.length === 0 ? (
        <div className="card">
          <EmptyState
            title={`No ${status} internships`}
            description="Internships will appear here when companies post them."
          />
        </div>
      ) : (
        <>
          {/* Responsive Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))',
              gap: 16
            }}
          >
            {data.rows.map((job) => (
              <div key={job.id} className="job-card">

                {/* Company Row */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 10,
                    marginBottom: 14,
                    flexWrap: 'wrap'
                  }}
                >
                  <CompanyLogo name={job.company?.companyName} size={40} radius={10} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 800, fontSize: '0.9rem', color: '#05264e' }}>
                      {job.company?.companyName}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: '#a0abb8' }}>
                      {new Date(job.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric'
                      })}
                    </div>
                  </div>
                  <Badge status={job.status} />
                </div>

                {/* Title */}
                <h3
                  style={{
                    fontSize: '1rem',
                    fontWeight: 900,
                    color: '#05264e',
                    marginBottom: 10,
                    lineHeight: 1.3
                  }}
                >
                  {job.title}
                </h3>

                {/* Meta */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
                  <span className="skill-tag">📍 {job.location}</span>
                  <span className="skill-tag">⏱ {job.duration}</span>
                  {job.stipend && (
                    <span className="skill-tag">
                      💰 ₹{Number(job.stipend).toLocaleString()}/mo
                    </span>
                  )}
                  <span
                    style={{
                      background: '#e0e9ff',
                      color: '#3c65f5',
                      padding: '3px 10px',
                      borderRadius: 6,
                      fontSize: '0.7rem',
                      fontWeight: 700
                    }}
                  >
                    {job.type}
                  </span>
                </div>

                {/* Footer */}
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    paddingTop: 12,
                    borderTop: '1px solid #f0f5ff'
                  }}
                >
                  <div style={{ fontSize: '0.75rem', color: '#a0abb8', fontWeight: 600 }}>
                    Deadline: {new Date(job.lastDate).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric'
                    })}
                  </div>

                  {job.status === 'pending' && (
                    <button
                      onClick={() => { setModal(job); setRemark(''); }}
                      className="btn-outline"
                      style={{ padding: '7px 16px', fontSize: '0.8rem' }}
                    >
                      Review →
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 20 }}>
            <Pagination page={page} pages={data.pagination.pages} onPageChange={setPage} />
          </div>
        </>
      )}

      {/* Responsive Modal */}
      {modal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(5,38,78,.45)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 16
          }}
        >
          <div
            style={{
              background: '#fff',
              borderRadius: 20,
              padding: 24,
              width: '100%',
              maxWidth: 460,
              boxShadow: '0 20px 60px rgba(60,101,245,.2)'
            }}
          >
            <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
              <CompanyLogo name={modal.company?.companyName} size={46} />
              <div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 900, color: '#05264e' }}>
                  {modal.title}
                </h3>
                <p style={{ fontSize: '0.78rem', color: '#a0abb8' }}>
                  {modal.company?.companyName} · {modal.location}
                </p>
              </div>
            </div>

            <label
              style={{
                display: 'block',
                fontSize: '0.82rem',
                fontWeight: 700,
                color: '#05264e',
                marginBottom: 7
              }}
            >
              Admin Remark (optional)
            </label>

            <textarea
              className="input-field"
              rows={3}
              placeholder="Add a note for the company..."
              style={{ resize: 'none', borderRadius: 10 }}
              value={remark}
              onChange={(e) => setRemark(e.target.value)}
            />

            <div style={{ display: 'flex', gap: 10, marginTop: 18, flexWrap: 'wrap' }}>
              <button
                onClick={() => decide('approved')}
                className="btn-success"
                style={{ flex: 1, padding: 12, fontSize: '0.875rem' }}
              >
                ✓ Approve
              </button>
              <button
                onClick={() => decide('rejected')}
                className="btn-danger"
                style={{ flex: 1, padding: 12, fontSize: '0.875rem' }}
              >
                ✗ Reject
              </button>
              <button
                onClick={() => setModal(null)}
                className="btn-secondary"
                style={{ padding: '12px 16px' }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}