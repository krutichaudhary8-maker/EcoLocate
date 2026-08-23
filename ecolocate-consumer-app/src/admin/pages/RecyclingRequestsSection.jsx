import { useEffect, useState, useCallback } from 'react';
import RecyclingRequestCard from '../components/RecyclingRequestCard.jsx';
import { fetchAllRequests, approveRequest, rejectRequest } from '../api/recyclingRequests.js';

const TABS = [
  { key: 'PENDING', label: 'Pending review' },
  { key: 'APPROVED', label: 'Approved' },
  { key: 'REJECTED', label: 'Rejected' },
  { key: 'ALL', label: 'All' },
];

export default function RecyclingRequestsSection() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('PENDING');
  const [actioningId, setActioningId] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setRequests((await fetchAllRequests()) || []);
    } catch (err) {
      setError(err.message || 'Could not load recycling requests.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function handleApprove(id, actualReward) {
    setActioningId(id);
    try {
      const updated = await approveRequest(id, actualReward);
      setRequests((prev) => prev.map((r) => (r._id === id ? updated : r)));
    } catch (err) {
      setError(err.message || 'Could not approve request.');
    } finally {
      setActioningId(null);
    }
  }

  async function handleReject(id) {
    setActioningId(id);
    try {
      await rejectRequest(id);
      setRequests((prev) => prev.map((r) => (r._id === id ? { ...r, status: 'REJECTED' } : r)));
    } catch (err) {
      setError(err.message || 'Could not reject request.');
    } finally {
      setActioningId(null);
    }
  }

  const visible =
    activeTab === 'ALL' ? requests : requests.filter((r) => r.status === activeTab);
  const pendingCount = requests.filter((r) => r.status === 'PENDING').length;

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-canopy">Recycling requests</h1>
      <p className="text-ink/60 mt-1">
        {pendingCount > 0
          ? `${pendingCount} device${pendingCount === 1 ? '' : 's'} waiting for verification.`
          : 'No devices waiting for verification right now.'}
      </p>

      <div className="flex gap-1 mt-6 border-b border-canopy/15">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors ${
              activeTab === tab.key
                ? 'border-copper text-canopy'
                : 'border-transparent text-ink/50 hover:text-ink/80'
            }`}
          >
            {tab.label}
            {tab.key === 'PENDING' && pendingCount > 0 && (
              <span className="ml-1.5 text-xs bg-copper text-white rounded-full px-1.5 py-0.5">
                {pendingCount}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {loading && <p className="text-ink/50 text-sm">Loading requests…</p>}
        {error && (
          <div className="bg-rust/10 border border-rust/30 text-rust text-sm rounded-md px-4 py-3 mb-4">
            {error}
          </div>
        )}
        {!loading && !error && visible.length === 0 && (
          <p className="text-ink/50 text-sm">Nothing here yet.</p>
        )}
        <div className="grid sm:grid-cols-2 gap-4">
          {visible.map((request) => (
            <RecyclingRequestCard
              key={request._id}
              request={request}
              onApprove={handleApprove}
              onReject={handleReject}
              actionLoading={actioningId === request._id}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
