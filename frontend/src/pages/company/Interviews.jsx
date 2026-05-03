// Company Interviews
import React, { useEffect, useState } from 'react';
import API from '../../services/api';
import { LoadingSpinner, Badge, EmptyState } from '../../components/common';

export const CompanyInterviews = () => {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/interviews').then(({ data }) => setInterviews(data.data)).catch(console.error).finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Scheduled Interviews</h1>
      {interviews.length === 0 ? (
        <div className="card"><EmptyState title="No interviews scheduled" description="Schedule interviews from the Applications page." /></div>
      ) : (
        <div className="card space-y-3">
          {interviews.map((i) => (
            <div key={i.id} className="border border-gray-100 rounded-xl p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold">{i.application?.student?.user?.name}</p>
                  <p className="text-sm text-gray-500">{i.application?.internship?.title}</p>
                  <p className="text-sm mt-1">📅 {new Date(i.scheduledAt).toLocaleString()}</p>
                  <p className="text-sm text-gray-500">{i.mode === 'online' ? '💻 Online' : `🏢 ${i.venue}`}</p>
                  {i.meetingLink && <a href={i.meetingLink} target="_blank" rel="noreferrer" className="text-xs text-blue-500">Meeting Link</a>}
                </div>
                <Badge status={i.status} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CompanyInterviews;
