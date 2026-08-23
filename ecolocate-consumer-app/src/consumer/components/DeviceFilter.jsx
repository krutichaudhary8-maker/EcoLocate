const ICONS = {
  Phone: (
    <path d="M8 2h8a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Zm4 17.2a.9.9 0 1 0 0-1.8.9.9 0 0 0 0 1.8Z" />
  ),
  Laptop: (
    <path d="M4 5h16v10H4V5Zm-2 12h20l-1.5 3H3.5L2 17Z" />
  ),
  Battery: (
    <path d="M2 8h15a2 2 0 0 1 2 2v.5h1v3h-1V14a2 2 0 0 1-2 2H2V8Zm2 2v4h13v-4H4Z" />
  ),
  default: <path d="M12 2 2 7l10 5 10-5-10-5Zm0 8L2 15l10 5 10-5-10-5Z" />,
};

function iconFor(label) {
  return ICONS[label] || ICONS.default;
}

export default function DeviceFilter({ options, active, onSelect }) {
  return (
    <div className="device-filter" role="tablist" aria-label="Filter by device type">
      {options.map((option) => (
        <button
          key={option}
          role="tab"
          aria-selected={active === option}
          className={`device-filter__chip${active === option ? ' device-filter__chip--active' : ''}`}
          onClick={() => onSelect(option)}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            {iconFor(option)}
          </svg>
          <span>{option}</span>
        </button>
      ))}
    </div>
  );
}
