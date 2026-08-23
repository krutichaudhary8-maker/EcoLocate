import { useState } from 'react';
import { submitRecyclingRequest } from '../api/recyclingRequests.js';

export default function SubmitDeviceModal({ facility, onClose, onSubmitted }) {
  const [deviceType, setDeviceType] = useState(facility.acceptedDevices?.[0] || '');
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [condition, setCondition] = useState('Good');
  const [pickupAddress, setPickupAddress] = useState('');
  const [preferredPickupDate, setPreferredPickupDate] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [additionalInstructions, setAdditionalInstructions] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const request = await submitRecyclingRequest({
        facility: facility._id,
        deviceType,
        brand,
        model,
        condition,
        pickupAddress,
        preferredPickupDate,
        contactNumber,
        additionalInstructions,
      });
      onSubmitted(request);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <form
        className="modal-card"
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
      >
        <h2>Submit for recycling</h2>
        <p className="modal-card__sub">at {facility.name}</p>

        {error && <div className="auth-card__error">{error}</div>}

        <label htmlFor="device-type">Device type</label>
        <select
          id="device-type"
          value={deviceType}
          onChange={(e) => setDeviceType(e.target.value)}
          required
        >
          {(facility.acceptedDevices || []).map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>

        <label htmlFor="brand">Brand</label>
        <input id="brand" value={brand} onChange={(e) => setBrand(e.target.value)} />

        <label htmlFor="model">Model</label>
        <input id="model" value={model} onChange={(e) => setModel(e.target.value)} />

        <label htmlFor="condition">Condition</label>
        <select id="condition" value={condition} onChange={(e) => setCondition(e.target.value)}>
          <option>Good</option>
          <option>Fair</option>
          <option>Not working</option>
        </select>

        <label htmlFor="pickup-address">Pickup address (optional)</label>
        <input
          id="pickup-address"
          value={pickupAddress}
          onChange={(e) => setPickupAddress(e.target.value)}
          placeholder="Leave blank if you'll drop it off yourself"
        />

        <label htmlFor="pickup-date">Preferred pickup date (optional)</label>
        <input
          id="pickup-date"
          value={preferredPickupDate}
          onChange={(e) => setPreferredPickupDate(e.target.value)}
          placeholder="e.g. 25 August 2026"
        />

        <label htmlFor="contact-number">Contact number (optional)</label>
        <input
          id="contact-number"
          value={contactNumber}
          onChange={(e) => setContactNumber(e.target.value)}
        />

        <label htmlFor="instructions">Additional instructions (optional)</label>
        <input
          id="instructions"
          value={additionalInstructions}
          onChange={(e) => setAdditionalInstructions(e.target.value)}
          placeholder="e.g. Call before arriving"
        />

        <div className="modal-card__actions">
          <button type="button" className="btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" disabled={loading}>
            {loading ? 'Submitting…' : 'Submit request'}
          </button>
        </div>
      </form>
    </div>
  );
}
