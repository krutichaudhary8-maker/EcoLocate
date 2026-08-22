import { useState } from 'react';
import StatusBadge from './StatusBadge.jsx';

export default function RecyclingRequestCard({ request, onApprove, onReject, actionLoading }) {
  const isPending = request.status === 'PENDING';
  const [rewardInput, setRewardInput] = useState(String(request.estimatedReward ?? ''));

  return (
    <div className="border border-canopy/15 rounded-lg p-5 bg-white">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display font-semibold text-canopy text-lg">
            {request.deviceType}
            {request.brand ? ` — ${request.brand}` : ''}
            {request.model ? ` ${request.model}` : ''}
          </h3>
          <p className="text-sm text-ink/60 mt-0.5">
            {request.user?.username || 'Unknown user'}
            {request.user?.email ? ` (${request.user.email})` : ''}
          </p>
          <p className="text-sm text-ink/50">
            Drop-off: {request.facility?.name || '—'}
            {request.facility?.city ? `, ${request.facility.city}` : ''}
          </p>
        </div>
        <StatusBadge status={request.status} />
      </div>

      <dl className="grid grid-cols-2 gap-x-4 gap-y-2 mt-4 text-sm">
        <div>
          <dt className="text-ink/45">Condition</dt>
          <dd className="text-ink/80">{request.condition || '—'}</dd>
        </div>
        <div>
          <dt className="text-ink/45">Estimated reward</dt>
          <dd className="text-ink/80">{request.estimatedReward} pts</dd>
        </div>
        {request.contactNumber && (
          <div>
            <dt className="text-ink/45">Contact</dt>
            <dd className="text-ink/80">{request.contactNumber}</dd>
          </div>
        )}
        {request.actualReward != null && (
          <div>
            <dt className="text-ink/45">Awarded</dt>
            <dd className="text-moss-dark font-medium">{request.actualReward} pts</dd>
          </div>
        )}
      </dl>

      {(request.pickupAddress || request.additionalInstructions) && (
        <p className="text-sm text-ink/55 mt-3 border-t border-canopy/10 pt-3">
          {request.pickupAddress}
          {request.pickupAddress && request.additionalInstructions ? ' — ' : ''}
          {request.additionalInstructions}
        </p>
      )}

      {isPending && (
        <div className="mt-5 space-y-2">
          <label className="block text-xs text-ink/50">
            Award points (defaults to estimate)
            <input
              type="number"
              value={rewardInput}
              onChange={(e) => setRewardInput(e.target.value)}
              className="mt-1 w-28 rounded-md border border-canopy/20 px-2 py-1 text-sm focus:border-copper focus:ring-1 focus:ring-copper outline-none block"
            />
          </label>
          <div className="flex gap-2">
            <button
              onClick={() => onApprove(request._id, rewardInput)}
              disabled={actionLoading}
              className="flex-1 bg-moss hover:bg-moss-light text-canopy-dark font-medium text-sm px-4 py-2 rounded-md transition-colors disabled:opacity-60"
            >
              Verify &amp; award
            </button>
            <button
              onClick={() => onReject(request._id)}
              disabled={actionLoading}
              className="flex-1 bg-rust/10 hover:bg-rust/20 text-rust font-medium text-sm px-4 py-2 rounded-md border border-rust/25 transition-colors disabled:opacity-60"
            >
              Reject
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
