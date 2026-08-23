import FacilityCard from './FacilityCard.jsx';

export default function FacilityList({ facilities, activeDevice, isLoggedIn, onRecycleHere }) {
  if (facilities.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-state__title">No facilities match yet.</p>
        <p className="empty-state__body">
          {activeDevice === 'All'
            ? 'Try a different city, or check back soon — new facilities are verified regularly.'
            : `No verified facility currently lists "${activeDevice}" for your search. Try "All" or a nearby city.`}
        </p>
      </div>
    );
  }

  return (
    <ul className="facility-list">
      {facilities.map((f) => (
        <FacilityCard
          key={f._id}
          facility={f}
          isLoggedIn={isLoggedIn}
          onRecycleHere={onRecycleHere}
        />
      ))}
    </ul>
  );
}
