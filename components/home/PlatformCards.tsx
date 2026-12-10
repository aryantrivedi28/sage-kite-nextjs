import Link from 'next/link';

const PLATFORMS = [
  {
    slug: 'bloomerang',
    top: 'Nonprofit CRM',
    name: 'Bloomerang',
    desc: 'Donor management, fundraising records and workflows.',
    accent: 'var(--sky)',
    soft: 'var(--sky-soft)',
  },
  {
    slug: 'mindbody',
    top: 'Fitness and wellness',
    name: 'Mindbody',
    desc: 'Bookings, memberships, pricing and client management.',
    accent: 'var(--coral)',
    soft: 'var(--coral-soft)',
  },
  {
    slug: 'dubsado',
    top: 'Service businesses',
    name: 'Dubsado',
    desc: 'Lead management, proposals, contracts and workflows.',
    accent: 'var(--sage)',
    soft: 'var(--light-sage)',
  },
  {
    slug: 'honeybook',
    top: 'Service and creative',
    name: 'HoneyBook',
    desc: 'Lead forms, Smart Files, contracts, invoices and payments.',
    accent: 'var(--butter)',
    soft: 'var(--butter-soft)',
    dark: true,
  },
];

export function PlatformCards() {
  return (
    <section id="platforms">
      <div className="wrap">
        <div className="sec-head">
          <p className="label">Current specialisations</p>
          <h2>CRM Platforms We Work With</h2>
        </div>

        <ul className="pcards">
          {PLATFORMS.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/platforms/${p.slug}`}
                className={`pcard${p.dark ? ' dk' : ''}`}
                style={{ '--c': p.accent, '--soft': p.soft } as React.CSSProperties}
              >
                <span className="pcard-top">{p.top}</span>
                <span className="pcard-body">
                  <h3>{p.name}</h3>
                  <p>{p.desc}</p>
                  <span className="go">{p.name} setup and support</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}