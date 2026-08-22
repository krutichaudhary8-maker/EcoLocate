export default function FacilityCard({ facility, isLoggedIn, onRecycleHere }) {
  const {
    name,
    address,
    city,
    phone,
    openingHours,
    acceptedDevices = [],
    latitude,
    longitude,
    distanceKm,
  } = facility;

  const mapsUrl =
    typeof latitude === 'number' && typeof longitude === 'number'
      ? `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          `${address}, ${city}`
        )}`;

  return (
    <li className="facility-card">
      <div className="facility-card__main">
        <h2 className="facility-card__name">{name}</h2>
        {typeof distanceKm === 'number' && (
  <p className="facility-card__distance">{distanceKm.toFixed(1)} km away</p>
)}
        <p className="facility-card__address">
          {address}, {city}
        </p>
        <dl className="facility-card__meta">
          <div>
            <dt>Hours</dt>
            <dd>{openingHours}</dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd>
              <a href={`tel:${phone}`}>{phone}</a>
            </dd>
          </div>
        </dl>
        {acceptedDevices.length > 0 && (
          <ul className="facility-card__tags">
            {acceptedDevices.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        )}
      </div>
      <div className="facility-card__actions">
        <a
          className="facility-card__directions"
          href={mapsUrl}
          target="_blank"
          rel="noreferrer"
        >
          Get directions
        </a>
        <button
          className="facility-card__recycle"
          onClick={() => onRecycleHere(facility)}
          title={isLoggedIn ? undefined : 'Log in to submit a device'}
        >
          Recycle here
        </button>
      </div>
    </li>
  );
}
