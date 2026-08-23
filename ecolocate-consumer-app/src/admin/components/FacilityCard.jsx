import StatusBadge from './StatusBadge.jsx';

export default function FacilityCard({ facility, onApprove, onReject, actionLoading }) {
  const isPending = facility.verificationStatus === 'PENDING';

  return (
    <div className="border border-canopy/15 rounded-lg p-5 bg-white">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display font-semibold text-canopy text-lg">{facility.name}</h3>
          <p className="text-sm text-ink/60 mt-0.5">
            {facility.address ? `${facility.address}, ` : ''}
            {facility.city}
          </p>
        </div>
        <StatusBadge status={facility.verificationStatus} />
      </div>

      <dl className="grid grid-cols-2 gap-x-4 gap-y-2 mt-4 text-sm">
        <div>
          <dt className="text-ink/45">Phone</dt>
          <dd className="text-ink/80">{facility.phone}</dd>
        </div>
        <div>
          <dt className="text-ink/45">Opening hours</dt>
          <dd className="text-ink/80">{facility.openingHours}</dd>
        </div>
        <div>
          <dt className="text-ink/45">Location</dt>
          <dd className="text-ink/80 font-mono text-xs">
            {facility.latitude?.toFixed(4)}, {facility.longitude?.toFixed(4)}
          </dd>
        </div>
        <div>
          <dt className="text-ink/45">Submitted</dt>
          <dd className="text-ink/80">
            {facility.createdAt ? new Date(facility.createdAt).toLocaleDateString() : '—'}
          </dd>
        </div>
      </dl>

      {facility.acceptedDevices?.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-3">
          {facility.acceptedDevices.map((d) => (
            <span
              key={d}
              className="text-xs bg-moss/10 text-canopy-dark border border-moss/20 rounded-full px-2.5 py-0.5"
            >
              {d}
            </span>
          ))}
        </div>
      )}

      {isPending && (
        <div className="flex gap-2 mt-5">
          <button
            onClick={() => onApprove(facility._id)}
            disabled={actionLoading}
            className="flex-1 bg-moss hover:bg-moss-light text-canopy-dark font-medium text-sm px-4 py-2 rounded-md transition-colors disabled:opacity-60"
          >
            Approve
          </button>
          <button
            onClick={() => onReject(facility._id)}
            disabled={actionLoading}
            className="flex-1 bg-rust/10 hover:bg-rust/20 text-rust font-medium text-sm px-4 py-2 rounded-md border border-rust/25 transition-colors disabled:opacity-60"
          >
            Reject
          </button>
        </div>
      )}
    </div>
  );
}
