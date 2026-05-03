import React, { useEffect, useState } from 'react';
import API from '../../services/api';
import { LoadingSpinner, Badge, EmptyState } from '../../components/common';
import toast from 'react-hot-toast';

const CompanyApplications = () => {
  const [internships, setInternships] = useState([]);
  const [selectedInternship, setSelectedInternship] = useState('');
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [scheduling, setScheduling] = useState(null);
  const [interviewForm, setInterviewForm] = useState({
    scheduledAt: '', mode: 'online', meetingLink: '', venue: '', duration: 60, notes: '',
  });

  useEffect(() => {
    API.get('/internships/my').then(({ data }) => {
      setInternships(data.data.filter((i) => i.status === 'approved'));
    });
  }, []);

  const fetchApplications = async (id) => {
    setLoading(true);
    setSelectedInternship(id);
    try {
      const { data } = await API.get(`/applications/internship/${id}?limit=50`);
      setApplications(data.data);
    } catch {
      toast.error('Failed to load applications');
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (appId, status) => {
    const remark = status === 'rejected' ? prompt('Rejection reason (optional):') : '';
    try {
      await API.patch(`/applications/${appId}/status`, { status, companyRemark: remark });
      toast.success(`Status updated to: ${status}`);
      fetchApplications(selectedInternship);
    } catch {
      toast.error('Failed');
    }
  };

  const scheduleInterview = async () => {
    try {
      await API.post('/interviews', { ...interviewForm, applicationId: scheduling });
      toast.success('Interview scheduled!');
      setScheduling(null);
      fetchApplications(selectedInternship);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to schedule');
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Applications</h1>

      <div className="card mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">Select Internship</label>
        <select className="input-field max-w-md" value={selectedInternship}
          onChange={(e) => fetchApplications(e.target.value)}>
          <option value="">Choose internship...</option>
          {internships.map((i) => <option key={i.id} value={i.id}>{i.title}</option>)}
        </select>
      </div>

      {loading ? <LoadingSpinner /> : selectedInternship && (
        <div className="card">
          {applications.length === 0 ? (
            <EmptyState title="No applications yet" description="Students haven't applied to this internship yet." />
          ) : (
            <div className="space-y-4">
              <p className="text-sm text-gray-500">{applications.length} application(s)</p>
              {applications.map((a) => (
                <div key={a.id} className="border border-gray-100 rounded-xl p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold">{a.student?.user?.name}</p>
                        <Badge status={a.status} />
                      </div>
                      <p className="text-sm text-gray-500">{a.student?.user?.email}</p>
                      <div className="flex gap-4 mt-1 text-xs text-gray-400">
                        <span>{a.student?.college || '—'}</span>
                        <span>{a.student?.branch || '—'}</span>
                        <span>CGPA: {a.student?.cgpa || '—'}</span>
                      </div>
                      {a.student?.skills && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {a.student.skills.split(',').map((s, i) => (
                            <span key={i} className="text-xs px-2 py-0.5 bg-gray-100 rounded-full">{s.trim()}</span>
                          ))}
                        </div>
                      )}
                      {a.coverLetter && (
                        <p className="text-sm text-gray-600 mt-2 bg-gray-50 p-2 rounded">"{a.coverLetter}"</p>
                      )}
                      {a.student?.resumePath && (
                        <a href={`/${a.student.resumePath}`} target="_blank" rel="noreferrer" className="text-xs text-blue-500 mt-1 inline-block">
                          📄 View Resume
                        </a>
                      )}
                    </div>
                    <div className="flex flex-col gap-2">
                      {a.status === 'applied' && (
                        <button onClick={() => updateStatus(a.id, 'shortlisted')} className="text-xs btn-primary">
                          Shortlist
                        </button>
                      )}
                      {['applied', 'shortlisted'].includes(a.status) && (
                        <>
                          <button onClick={() => setScheduling(a.id)} className="text-xs bg-purple-100 text-purple-700 px-3 py-1 rounded-lg">
                            Schedule Interview
                          </button>
                          <button onClick={() => updateStatus(a.id, 'rejected')} className="text-xs text-red-500 hover:text-red-700">
                            Reject
                          </button>
                        </>
                      )}
                      {a.status === 'interview_scheduled' && (
                        <>
                          <button onClick={() => updateStatus(a.id, 'selected')} className="text-xs btn-success">Select</button>
                          <button onClick={() => updateStatus(a.id, 'rejected')} className="text-xs text-red-500">Reject</button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Schedule Interview Modal */}
      {scheduling && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl">
            <h3 className="text-lg font-semibold mb-4">Schedule Interview</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date & Time</label>
                <input type="datetime-local" className="input-field" value={interviewForm.scheduledAt}
                  min={new Date().toISOString().slice(0, 16)}
                  onChange={(e) => setInterviewForm({ ...interviewForm, scheduledAt: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Mode</label>
                <select className="input-field" value={interviewForm.mode}
                  onChange={(e) => setInterviewForm({ ...interviewForm, mode: e.target.value })}>
                  <option value="online">Online</option>
                  <option value="offline">Offline</option>
                </select>
              </div>
              {interviewForm.mode === 'online' ? (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Meeting Link</label>
                  <input type="url" className="input-field" value={interviewForm.meetingLink}
                    onChange={(e) => setInterviewForm({ ...interviewForm, meetingLink: e.target.value })} placeholder="https://meet.google.com/..." />
                </div>
              ) : (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Venue</label>
                  <input type="text" className="input-field" value={interviewForm.venue}
                    onChange={(e) => setInterviewForm({ ...interviewForm, venue: e.target.value })} placeholder="Office address" />
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Duration (minutes)</label>
                <input type="number" className="input-field" value={interviewForm.duration}
                  onChange={(e) => setInterviewForm({ ...interviewForm, duration: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
                <textarea className="input-field" rows={2} value={interviewForm.notes}
                  onChange={(e) => setInterviewForm({ ...interviewForm, notes: e.target.value })} placeholder="Any instructions..." />
              </div>
            </div>
            <div className="flex gap-3 mt-4">
              <button onClick={scheduleInterview} className="btn-primary flex-1">Schedule</button>
              <button onClick={() => setScheduling(null)} className="btn-secondary">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompanyApplications;
