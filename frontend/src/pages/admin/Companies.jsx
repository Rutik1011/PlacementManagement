import React, { useEffect, useState } from 'react';
import API from '../../services/api';
import { LoadingSpinner, Pagination, EmptyState, CompanyLogo } from '../../components/common';
import toast from 'react-hot-toast';

export default function AdminCompanies() {
  const [data, setData] = useState({ rows: [], pagination: {} });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');
  const [page, setPage] = useState(1);

  const load = () => {
    setLoading(true);
    API.get(`/companies?page=${page}&limit=9&search=${search}${filter !== '' ? `&verified=${filter}` : ''}`)
      .then(({ data: d }) => setData({ rows: d.data, pagination: d.pagination }))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(load, [page, search, filter]);

  const toggle = async (id, cur) => {
    try {
      await API.patch(`/companies/${id}/verify`, { isVerified: !cur });
      toast.success(`Company ${!cur ? 'verified' : 'unverified'}`);
      load();
    } catch {
      toast.error('Action failed');
    }
  };

  return (
    <div style={{ width: '100%' }}>
      
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 'clamp(1.2rem, 2vw, 1.65rem)', fontWeight: 900, color: '#05264e' }}>
          Companies
        </h1>
        <p style={{ fontSize: '0.85rem', color: '#a0abb8', marginTop: 3 }}>
          {data.pagination.total || 0} registered companies
        </p>
      </div>

      {/* Filters */}
      <div
        className="card"
        style={{
          marginBottom: 16,
          padding: 16,
          display: 'flex',
          gap: 12,
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <input
          className="input-field"
          style={{
            flex: '1 1 260px',
            minWidth: 220,
            maxWidth: 350
          }}
          placeholder="🔍  Search companies..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />

        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {[{ v: '', l: 'All' }, { v: 'true', l: 'Verified' }, { v: 'false', l: 'Pending' }].map(o => (
            <button
              key={o.v}
              onClick={() => {
                setFilter(o.v);
                setPage(1);
              }}
              style={{
                padding: '8px 16px',
                borderRadius: 8,
                fontSize: '0.82rem',
                fontWeight: 700,
                cursor: 'pointer',
                border: '1.5px solid',
                borderColor: filter === o.v ? '#3c65f5' : '#e0e6f7',
                background: filter === o.v ? '#3c65f5' : '#fff',
                color: filter === o.v ? '#fff' : '#4f5e64',
                transition: 'all .15s',
                whiteSpace: 'nowrap'
              }}
            >
              {o.l}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : data.rows.length === 0 ? (
        <div className="card">
          <EmptyState title="No companies found" />
        </div>
      ) : (
        <>
          {/* Responsive Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 16
            }}
          >
            {data.rows.map(c => (
              <div key={c.id} className="card" style={{ padding: 20 }}>
                
                {/* Top Section */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: 10,
                    marginBottom: 14,
                    flexWrap: 'wrap'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <CompanyLogo name={c.companyName} size={46} radius={11} />
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '0.92rem', color: '#05264e' }}>
                        {c.companyName}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: '#a0abb8', wordBreak: 'break-all' }}>
                        {c.user?.email}
                      </div>
                    </div>
                  </div>

                  <span
                    style={{
                      background: c.isVerified ? '#d1fae5' : '#fff3cd',
                      color: c.isVerified ? '#065f46' : '#856404',
                      padding: '3px 10px',
                      borderRadius: 6,
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {c.isVerified ? '✓ Verified' : 'Pending'}
                  </span>
                </div>

                {(c.industry || c.city || c.website) && (
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
                    {c.industry && <span className="skill-tag">{c.industry}</span>}
                    {c.city && <span className="skill-tag">📍 {c.city}</span>}
                  </div>
                )}

                <button
                  onClick={() => toggle(c.id, c.isVerified)}
                  style={{
                    width: '100%',
                    padding: '10px',
                    borderRadius: 8,
                    border: 'none',
                    cursor: 'pointer',
                    background: c.isVerified ? '#fee2e2' : '#3c65f5',
                    color: c.isVerified ? '#991b1b' : '#fff',
                    fontSize: '0.82rem',
                    fontWeight: 800,
                    transition: 'all .18s'
                  }}
                >
                  {c.isVerified ? 'Remove Verification' : 'Verify Company'}
                </button>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 20 }}>
            <Pagination page={page} pages={data.pagination.pages} onPageChange={setPage} />
          </div>
        </>
      )}
    </div>
  );
}