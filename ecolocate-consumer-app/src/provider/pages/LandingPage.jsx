import { Link } from 'react-router-dom';

const STEPS = [
  {
    n: '01',
    title: 'Register your facility',
    body: 'Tell us where you are, what you accept, and when you\u2019re open. Takes about three minutes.',
  },
  {
    n: '02',
    title: 'Verification',
    body: 'Our team checks the details you\u2019ve submitted before your facility goes live for consumers.',
  },
  {
    n: '03',
    title: 'Appear on the map',
    body: 'Once approved, your facility shows up in the EcoLocate app so nearby households can find you.',
  },
  {
    n: '04',
    title: 'Receive verified drop-offs',
    body: 'Consumers arrive knowing exactly what you accept and when you\u2019re open \u2014 fewer wasted trips, better sorting.',
  },
];

const BENEFITS = [
  {
    title: 'Free listing',
    body: 'No cost to register or appear on the consumer map.',
  },
  {
    title: 'Qualified footfall',
    body: 'People searching by device type and location, not walk-ins guessing what you take.',
  },
  {
    title: 'Verified badge',
    body: 'Approved facilities are marked as authorized, which builds trust with first-time visitors.',
  },
  {
    title: 'Impact reporting',
    body: 'See how much e-waste your facility diverts through the platform over time.',
  },
];

function CircuitDivider() {
  return (
    <div className="flex items-center gap-3 text-copper my-2" aria-hidden="true">
      <span className="w-2 h-2 rounded-full bg-current shrink-0" />
      <span className="trace-divider flex-1" />
      <span className="w-2 h-2 rounded-full bg-current shrink-0" />
    </div>
  );
}

export default function LandingPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-canopy text-paper">
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.14] pointer-events-none"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern id="circuit" width="72" height="72" patternUnits="userSpaceOnUse">
              <path
                d="M0 36 H24 M24 36 V12 H72 M24 36 V60 H48 V72"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <circle cx="24" cy="36" r="2.5" fill="currentColor" />
              <circle cx="24" cy="12" r="2.5" fill="currentColor" />
              <circle cx="48" cy="60" r="2.5" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#circuit)" />
        </svg>

        <div className="relative mx-auto max-w-6xl px-6 pt-20 pb-24">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-moss-light mb-5">
            EcoLocate &middot; Facility Provider Network
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.05] max-w-3xl">
            Put your recycling facility on the map households actually search.
          </h1>
          <p className="mt-6 max-w-xl text-paper/75 text-lg">
            EcoLocate connects people who have an old phone, laptop, or battery
            with authorized e-waste facilities nearby. Register once, get
            verified, and start receiving drop-offs from people who already
            know what you accept.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              to="/provider/register"
              className="bg-copper hover:bg-copper-light text-canopy-dark font-semibold px-6 py-3 rounded-md transition-colors"
            >
              Register your facility
            </Link>
            <a
              href="#how-it-works"
              className="text-paper/80 hover:text-paper underline decoration-moss underline-offset-4"
            >
              See how it works
            </a>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-canopy">
          How it works
        </h2>
        <p className="text-ink/60 mt-2 max-w-xl">
          From registration to your first verified drop-off, in four steps.
        </p>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          {STEPS.map((step) => (
            <div key={step.n}>
              <span className="font-mono text-copper text-sm">{step.n}</span>
              <h3 className="font-display text-lg font-semibold mt-2 text-canopy">
                {step.title}
              </h3>
              <p className="text-ink/65 mt-2 text-sm leading-relaxed">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why join */}
      <section className="bg-canopy-light/[0.06] border-y border-canopy/10">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-canopy">
            Why join as a provider
          </h2>
          <CircuitDivider />
          <div className="mt-10 grid sm:grid-cols-2 gap-8">
            {BENEFITS.map((b) => (
              <div key={b.title} className="bg-paper border border-canopy/10 rounded-lg p-6">
                <h3 className="font-display font-semibold text-canopy">{b.title}</h3>
                <p className="text-ink/65 mt-2 text-sm leading-relaxed">{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 py-20 text-center">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-canopy max-w-xl mx-auto">
          Ready to be found by the people looking for you?
        </h2>
        <Link
          to="/provider/register"
          className="inline-block mt-8 bg-moss hover:bg-moss-light text-canopy-dark font-semibold px-7 py-3.5 rounded-md transition-colors"
        >
          Register your facility
        </Link>
        <p className="text-ink/50 text-sm mt-4">
          Already registered?{' '}
          <span className="text-ink/70">Provider login is coming soon.</span>
        </p>
      </section>
    </div>
  );
}
