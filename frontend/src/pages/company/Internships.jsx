import React, { useEffect, useState } from 'react';
import API from '../../services/api';
import { LoadingSpinner, Badge, EmptyState } from '../../components/common';
import toast from 'react-hot-toast';

const defaultForm = {
  title: '', description: '', location: '', type: 'onsite', stipend: '', duration: '',
  requiredSkills: '', openings: 1, lastDate: '',
};

const CompanyInternships = () => {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(defaultForm);
  const [saving, setSaving] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const fetch = () => {
    setLoading(true);
    API.get('/internships/my')
      .then(({ data }) => setInternships(data.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(fetch, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (selectedId) {
        await API.put(`/internships/${selectedId}`, form);
        toast.success('Internship updated');
      } else {
        await API.post('/internships', form);
        toast.success('Internship posted! Awaiting approval.');
      }
      setShowForm(false);
      setForm(defaultForm);
      setSelectedId(null);
      fetch();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    } finally {
      setSaving(false);
    }
  };

  const editInternship = (i) => {
    setForm({
      title: i.title, description: i.description, location: i.location, type: i.type,
      stipend: i.stipend || '', duration: i.duration, requiredSkills: i.requiredSkills || '',
      openings: i.openings, lastDate: i.lastDate,
    });
    setSelectedId(i.id);
    setShowForm(true);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Internship Postings</h1>
        <button onClick={() => { setShowForm(true); setForm(defaultForm); setSelectedId(null); }} className="btn-primary">
          + Post Internship
        </button>
      </div>

      {showForm && (
        <div className="card mb-6">
          <h2 className="text-lg font-semibold mb-4">{selectedId ? 'Edit Internship' : 'Post New Internship'}</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Job Title *</label>
                <input type="text" className="input-field" value={form.title} required
                  onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Full Stack Developer Intern" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                <textarea className="input-field" rows={4} value={form.description} required minLength={20}
                  onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Describe the role..." />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Location *</label>
                <input type="text" className="input-field" value={form.location} required
                  onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="Mumbai / Remote" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Type *</label>
                <select className="input-field" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                  <option value="onsite">Onsite</option>
                  <option value="remote">Remote</option>
                  <option value="hybrid">Hybrid</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Stipend (₹/month)</label>
                <input type="number" className="input-field" value={form.stipend}
                  onChange={(e) => setForm({ ...form, stipend: e.target.value })} placeholder="0 for unpaid" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Duration *</label>
                <input type="text" className="input-field" value={form.duration} required
                  onChange={(e) => setForm({ ...form, duration: e.target.value })} placeholder="3 months" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Openings</label>
                <input type="number" min="1" className="input-field" value={form.openings}
                  onChange={(e) => setForm({ ...form, openings: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Last Date to Apply *</label>
                <input type="date" className="input-field" value={form.lastDate} required
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setForm({ ...form, lastDate: e.target.value })} />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Required Skills (comma separated)</label>
                <input type="text" className="input-field" value={form.requiredSkills}
                  onChange={(e) => setForm({ ...form, requiredSkills: e.target.value })} placeholder="React, Node.js, MySQL" />
              </div>
            </div>
            <div className="flex gap-3">
              <button type="submit" disabled={saving} className="btn-primary">
                {saving ? 'Saving...' : selectedId ? 'Update' : 'Post Internship'}
              </button>
              <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
            </div>
          </form>
        </div>
      )}

      {loading ? <LoadingSpinner /> : (
        <div className="card">
          {internships.length === 0 ? (
            <EmptyState title="No internships posted" description="Post your first internship to find candidates." />
          ) : (
            <div className="space-y-3">
              {internships.map((i) => (
                <div key={i.id} className="border border-gray-100 rounded-xl p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold">{i.title}</h3>
                        <Badge status={i.status} />
                      </div>
                      <div className="flex gap-4 mt-1 text-xs text-gray-400">
                        <span>📍 {i.location}</span>
                        <span>⏱ {i.duration}</span>
                        <span>📅 Deadline: {new Date(i.lastDate).toLocaleDateString()}</span>
                      </div>
                      {i.adminRemark && <p className="text-xs text-red-500 mt-1">Remark: {i.adminRemark}</p>}
                    </div>
                    <div className="flex gap-2">
                      {i.status !== 'approved' && (
                        <button onClick={() => editInternship(i)} className="text-xs btn-secondary">Edit</button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CompanyInternships;
