import { DEVICE_TYPES } from '../constants/devices.js';

/**
 * props:
 *  - value: string[]  (selected device values)
 *  - onChange: (string[]) => void
 */
export default function DeviceSelector({ value, onChange }) {
  function toggle(deviceValue) {
    if (value.includes(deviceValue)) {
      onChange(value.filter((v) => v !== deviceValue));
    } else {
      onChange([...value, deviceValue]);
    }
  }

  return (
    <div className="flex flex-wrap gap-2">
      {DEVICE_TYPES.map((device) => {
        const selected = value.includes(device.value);
        return (
          <button
            key={device.value}
            type="button"
            onClick={() => toggle(device.value)}
            aria-pressed={selected}
            className={`px-3.5 py-1.5 rounded-full text-sm border transition-colors ${
              selected
                ? 'bg-moss text-canopy-dark border-moss font-medium'
                : 'bg-paper text-ink/70 border-canopy/20 hover:border-moss'
            }`}
          >
            {device.label}
          </button>
        );
      })}
    </div>
  );
}
