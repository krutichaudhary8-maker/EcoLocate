import { useState } from 'react';
import LocationPicker from '../components/LocationPicker.jsx';
import DeviceSelector from '../components/DeviceSelector.jsx';
import { submitFacility } from '../api/facilities.js';

const INITIAL_FORM = {
  name: '',
  organizationName: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  pincode: '',
  openingHours: '',
  acceptedDevices: [],
};

const PHONE_REGEX = /^[6-9]\d{9}$/; // 10-digit Indian mobile number

function Field({ label, required, error, children, hint }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-canopy-dark">
        {label}
        {required && <span className="text-rust ml-0.5">*</span>}
      </span>
      <div className="mt-1.5">{children}</div>
      {hint && !error && <p className="text-xs text-ink/45 mt-1">{hint}</p>}
      {error && <p className="text-xs text-rust mt-1">{error}</p>}
    </label>
  );
}

const inputClass =
  'w-full rounded-md border border-canopy/20 px-3 py-2 text-sm focus:border-copper focus:ring-1 focus:ring-copper outline-none bg-white';

export default function AddFacilityPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [location, setLocation] = useState(null); // { latitude, longitude }
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [submitError, setSubmitError] = useState('');

  function update(field, val) {
    setForm((f) => ({ ...f, [field]: val }));
  }

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = 'Facility name is required.';
    if (!form.address.trim()) next.address = 'Address is required.';
    if (!form.city.trim()) next.city = 'City is required.';
    if (!form.phone.trim()) {
      next.phone = 'Phone number is required.';
    } else if (!PHONE_REGEX.test(form.phone.trim())) {
      next.phone = 'Enter a valid 10-digit mobile number.';
    }
    if (!location) {
      next.location = 'Select your facility\u2019s location on the map.';
    }
    if (form.acceptedDevices.length === 0) {
      next.acceptedDevices = 'Select at least one accepted device type.';
    }
    if (!form.openingHours.trim()) next.openingHours = 'Opening hours are required.';

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) {
      setStatus('idle');
      return;
    }

    setStatus('submitting');
    setSubmitError('');

    // Build the exact payload shape the shared backend expects.
    // Note: verificationStatus is never sent - the backend sets it to PENDING.
    const fullAddress = [form.address, form.state, form.pincode]
      .filter(Boolean)
      .join(', ');

    const payload = {
      name: form.name.trim(),
      address: fullAddress,
      city: form.city.trim(),
      latitude: location.latitude,
      longitude: location.longitude,
      phone: form.phone.trim(),
      openingHours: form.openingHours.trim(),
      acceptedDevices: form.acceptedDevices,
    };

    try {
      await submitFacility(payload);
      setStatus('success');
      setForm(INITIAL_FORM);
      setLocation(null);
      setErrors({});
    } catch (err) {
      setStatus('error');
      setSubmitError(err.message || 'Something went wrong. Please try again.');
    }
  }

  if (status === 'success') {
    return (
      <div className="mx-auto max-w-xl px-6 py-24 text-center">
        <div className="w-12 h-12 rounded-full bg-moss/15 border border-moss/40 flex items-center justify-center mx-auto text-moss-dark text-2xl">
          ✓
        </div>
        <h1 className="font-display text-2xl font-semibold text-canopy mt-6">
          Facility request submitted successfully!
        </h1>
        <p className="text-ink/60 mt-3">
          Your facility is currently under review. Once our team verifies the
          details, it will appear on the EcoLocate map for consumers nearby.
        </p>
        <button
          onClick={() => setStatus('idle')}
          className="mt-8 text-copper-dark underline underline-offset-4"
        >
          Register another facility
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-14">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-copper-dark mb-2">
        Facility registration
      </p>
      <h1 className="font-display text-3xl font-semibold text-canopy">
        Register your recycling facility
      </h1>
      <p className="text-ink/60 mt-2 max-w-xl">
        Submitted facilities are reviewed by the EcoLocate team before they
        appear on the consumer map. This takes a few minutes to fill in.
      </p>

      <form onSubmit={handleSubmit} className="mt-10 space-y-12" noValidate>
        {/* Basic information */}
        <fieldset className="space-y-5">
          <legend className="font-display font-semibold text-canopy text-lg mb-1">
            Basic information
          </legend>

          <Field label="Facility name" required error={errors.name}>
            <input
              className={inputClass}
              value={form.name}
              onChange={(e) => update('name', e.target.value)}
              placeholder="e.g. Eco Recycling Center"
            />
          </Field>

          <Field label="Organization name" hint="Optional — the company or NGO operating this facility.">
            <input
              className={inputClass}
              value={form.organizationName}
              onChange={(e) => update('organizationName', e.target.value)}
              placeholder="e.g. GreenCircuit Recyclers Pvt. Ltd."
            />
          </Field>

          <Field label="Phone number" required error={errors.phone}>
            <input
              className={inputClass}
              value={form.phone}
              onChange={(e) => update('phone', e.target.value.replace(/\D/g, '').slice(0, 10))}
              placeholder="9876543210"
              inputMode="numeric"
            />
          </Field>
        </fieldset>

        {/* Address */}
        <fieldset className="space-y-5">
          <legend className="font-display font-semibold text-canopy text-lg mb-1">
            Address
          </legend>

          <Field label="Full address" required error={errors.address}>
            <textarea
              className={inputClass}
              rows={2}
              value={form.address}
              onChange={(e) => update('address', e.target.value)}
              placeholder="Street, area, landmark"
            />
          </Field>

          <div className="grid sm:grid-cols-3 gap-5">
            <Field label="City" required error={errors.city}>
              <input
                className={inputClass}
                value={form.city}
                onChange={(e) => update('city', e.target.value)}
                placeholder="Lucknow"
              />
            </Field>
            <Field label="State">
              <input
                className={inputClass}
                value={form.state}
                onChange={(e) => update('state', e.target.value)}
                placeholder="Uttar Pradesh"
              />
            </Field>
            <Field label="Pincode">
              <input
                className={inputClass}
                value={form.pincode}
                onChange={(e) => update('pincode', e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="226010"
                inputMode="numeric"
              />
            </Field>
          </div>
        </fieldset>

        {/* Location */}
        <fieldset className="space-y-3">
          <legend className="font-display font-semibold text-canopy text-lg mb-1">
            Location on map
          </legend>
          <p className="text-sm text-ink/55 -mt-2">
            Search, then click the map (or drag the pin) to mark your facility's exact location.
          </p>
          <LocationPicker value={location} onChange={setLocation} />
          {errors.location && <p className="text-xs text-rust mt-1">{errors.location}</p>}
        </fieldset>

        {/* Accepted devices */}
        <fieldset className="space-y-3">
          <legend className="font-display font-semibold text-canopy text-lg mb-1">
            Accepted e-waste devices
          </legend>
          <DeviceSelector
            value={form.acceptedDevices}
            onChange={(v) => update('acceptedDevices', v)}
          />
          {errors.acceptedDevices && (
            <p className="text-xs text-rust mt-1">{errors.acceptedDevices}</p>
          )}
        </fieldset>

        {/* Opening hours */}
        <fieldset className="space-y-3">
          <legend className="font-display font-semibold text-canopy text-lg mb-1">
            Opening hours
          </legend>
          <Field label="Hours" required error={errors.openingHours} hint='e.g. "9:00 AM - 6:00 PM"'>
            <input
              className={inputClass}
              value={form.openingHours}
              onChange={(e) => update('openingHours', e.target.value)}
              placeholder="9:00 AM - 6:00 PM"
            />
          </Field>
        </fieldset>

        {submitError && (
          <div className="bg-rust/10 border border-rust/30 text-rust text-sm rounded-md px-4 py-3">
            {submitError}
          </div>
        )}

        <div className="flex items-center gap-4 pt-2">
          <button
            type="submit"
            disabled={status === 'submitting'}
            className="bg-copper hover:bg-copper-light text-canopy-dark font-semibold px-6 py-3 rounded-md transition-colors disabled:opacity-60"
          >
            {status === 'submitting' ? 'Submitting facility…' : 'Submit facility'}
          </button>
          <span className="text-xs text-ink/45">
            Your facility will be reviewed before it appears publicly.
          </span>
        </div>
      </form>
    </div>
  );
}
