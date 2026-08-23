import { useEffect, useState } from 'react';
import { fetchMyProfile } from '../api/auth.js';
import { fetchMyRecyclingRequests } from '../api/recyclingRequests.js';

const STATUS_LABEL = {
  PENDING: 'Pending approval',
  APPROVED: 'Recycling verified',
  REJECTED: 'Rejected',
};

export default function ProfilePage({ onLogout }) {
  const [profile, setProfile] = useState(null);
  const [requests, setRequests] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    Promise.all([fetchMyProfile(), fetchMyRecyclingRequests()])
      .then(([profileData, requestsData]) => {
        setProfile(profileData);
        setRequests(requestsData);
        setStatus('ready');
      })
      .catch(() => setStatus('error'));
  }, []);

  if (status === 'loading') return <p className="state-msg">Loading your profile…</p>;
  if (status === 'error') {
    return <p className="state-msg state-msg--error">Could not load your profile.</p>;
  }

  const pendingCount = requests.filter((r) => r.status === 'PENDING').length;

  return (
    <div className="profile-page">
      <div className="profile-hero">
        <h1>{profile.username}</h1>
        <p>{profile.email}</p>
        <button className="profile-hero__logout" onClick={onLogout}>
          Log out
        </button>
      </div>

      <div className="profile-stats">
        <div>
          <strong>{profile.ecoPoints}</strong>
          <span>Eco points</span>
        </div>
        <div>
          <strong>{profile.devicesRecycled}</strong>
          <span>Devices recycled</span>
        </div>
        <div>
          <strong>{pendingCount}</strong>
          <span>Pending requests</span>
        </div>
      </div>

      <h2 className="profile-section-title">My recycling requests</h2>
      {requests.length === 0 ? (
        <p className="state-msg">
          No requests yet — find a facility and submit a device to start earning points.
        </p>
      ) : (
        <ul className="request-list">
          {requests.map((r) => (
            <li key={r._id} className="request-card">
              <div>
                <strong>{r.deviceType}</strong>
                {r.brand && <span className="request-card__meta"> · {r.brand} {r.model}</span>}
                <p className="request-card__facility">{r.facility?.name}</p>
              </div>
              <div className="request-card__right">
                <span className={`request-card__status request-card__status--${r.status.toLowerCase()}`}>
                  {STATUS_LABEL[r.status]}
                </span>
                <span className="request-card__reward">
                  {r.status === 'APPROVED' ? `+${r.actualReward}` : `~${r.estimatedReward}`} points
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
