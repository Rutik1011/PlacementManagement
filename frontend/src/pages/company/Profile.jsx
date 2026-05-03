import React, { useState, useEffect } from 'react';
import API from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import { LoadingSpinner } from '../../components/common';

const CompanyProfile = () => {
  const { refreshProfile } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    companyName: '', description: '', industry: '', website: '', phone: '', address: '', city: '', state: '',
  });
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    API.get('/companies/profile').then(({ data }) => {
      const p = data.data;
      setProfile(p);
      setForm({
        companyName: p.companyName || '', description: p.description || '', industry: p.industry || '',
        website: p.website || '', phone: p.phone || '', address: p.address || '', city: p.city || '', state: p.state || '',
      });
    }).catch(console.error).finally(() => setLoading(false));
  }, []);

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await API.put('/companies/profile', form);
      toast.success('Profile updated!');
      refreshProfile();
    } catch {
      toast.error('Failed to update');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Company Profile</h1>

      {profile && (
        <div className={`rounded-xl p-4 mb-6 ${profile.isVerified ? 'bg-green-50 border border-green-200' : 'bg-yellow-50 border border-yellow-200'}`}>
          <p className={`font-medium ${profile.isVerified ? 'text-green-800' : 'text-yellow-800'}`}>
            {profile.isVerified ? '✅ Company Verified' : '⏳ Verification Pending'}
          </p>
          {profile.isVerified && profile.verifiedAt && (
            <p className="text-sm text-green-600">Verified on {new Date(profile.verifiedAt).toLocaleDateString()}</p>
          )}
        </div>
      )}

      <form onSubmit={save} className="card space-y-4">
        <h2 className="text-lg font-semibold">Company Information</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Company Name *</label>
            <input type="text" className="input-field" value={form.companyName} required
              onChange={(e) => setForm({ ...form, companyName: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Industry</label>
            <input type="text" className="input-field" value={form.industry}
              onChange={(e) => setForm({ ...form, industry: e.target.value })} placeholder="Information Technology" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
            <input type="tel" className="input-field" value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Website</label>
            <input type="url" className="input-field" value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })} placeholder="https://company.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
            <input type="text" className="input-field" value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
            <input type="text" className="input-field" value={form.state}
              onChange={(e) => setForm({ ...form, state: e.target.value })} />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
            <input type="text" className="input-field" value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })} />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Company Description</label>
            <textarea className="input-field" rows={4} value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Tell students about your company..." />
          </div>
        </div>
        <button type="submit" disabled={saving} className="btn-primary">
          {saving ? 'Saving...' : 'Save Profile'}
        </button>
      </form>
    </div>
  );
};

export default CompanyProfile;
