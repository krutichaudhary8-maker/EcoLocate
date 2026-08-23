const STYLES = {
  PENDING: 'bg-copper/15 text-copper-dark border-copper/30',
  APPROVED: 'bg-moss/15 text-moss-dark border-moss/30',
  REJECTED: 'bg-rust/15 text-rust border-rust/30',
};

export default function StatusBadge({ status }) {
  return (
    <span
      className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium border ${
        STYLES[status] || 'bg-ink/10 text-ink/60 border-ink/20'
      }`}
    >
      {status}
    </span>
  );
}
