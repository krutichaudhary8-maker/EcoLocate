import { useEffect, useState, useCallback } from 'react';
import FacilityCard from '../components/FacilityCard.jsx';
import { fetchAllFacilities, approveFacility, rejectFacility } from '../api/facilities.js';

const TABS = [
  { key: 'PENDING', label: 'Pending review' },
  { key: 'APPROVED', label: 'Approved' },
  { key: 'REJECTED', label: 'Rejected' },
  { key: 'ALL', label: 'All' },
];

export default function FacilitiesSection() {
  const [facilities, setFacilities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('PENDING');
  const [actioningId, setActioningId] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setFacilities((await fetchAllFacilities()) || []);
    } catch (err) {
      setError(err.message || 'Could not load facilities.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function handleApprove(id) {
    setActioningId(id);
    try {
      await approveFacility(id);
      setFacilities((prev) =>
        prev.map((f) => (f._id === id ? { ...f, verificationStatus: 'APPROVED' } : f))
      );
    } catch (err) {
      setError(err.message || 'Could not approve facility.');
    } finally {
      setActioningId(null);
    }
  }

  async function handleReject(id) {
    setActioningId(id);
    try {
      await rejectFacility(id);
      setFacilities((prev) =>
        prev.map((f) => (f._id === id ? { ...f, verificationStatus: 'REJECTED' } : f))
      );
    } catch (err) {
      setError(err.message || 'Could not reject facility.');
    } finally {
      setActioningId(null);
    }
  }

  const visible =
    activeTab === 'ALL' ? facilities : facilities.filter((f) => f.verificationStatus === activeTab);
  const pendingCount = facilities.filter((f) => f.verificationStatus === 'PENDING').length;

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-canopy">Facility requests</h1>
      <p className="text-ink/60 mt-1">
        {pendingCount > 0
          ? `${pendingCount} facilit${pendingCount === 1 ? 'y' : 'ies'} waiting for review.`
          : 'No facilities waiting for review right now.'}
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
        {loading && <p className="text-ink/50 text-sm">Loading facilities…</p>}
        {error && (
          <div className="bg-rust/10 border border-rust/30 text-rust text-sm rounded-md px-4 py-3 mb-4">
            {error}
          </div>
        )}
        {!loading && !error && visible.length === 0 && (
          <p className="text-ink/50 text-sm">Nothing here yet.</p>
        )}
        <div className="grid sm:grid-cols-2 gap-4">
          {visible.map((facility) => (
            <FacilityCard
              key={facility._id}
              facility={facility}
              onApprove={handleApprove}
              onReject={handleReject}
              actionLoading={actioningId === facility._id}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
