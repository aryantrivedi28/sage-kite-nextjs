import Link from 'next/link';

const PLATFORMS = [
  { slug: 'bloomerang', name: 'Bloomerang', desc: 'Donor records, gift forms, acknowledgements and reports.', accent: 'var(--sky)' },
  { slug: 'mindbody',   name: 'Mindbody',   desc: 'Bookings, memberships, pricing and intro offers.',         accent: 'var(--coral)' },
  { slug: 'dubsado',    name: 'Dubsado',    desc: 'Forms, proposals, contracts, payments and onboarding.',    accent: 'var(--sage)' },
  { slug: 'honeybook',  name: 'HoneyBook',  desc: 'Lead forms, Smart Files, contracts, invoices and payments.',accent: 'var(--butter)', dark: true },
];

export function PlatformCards() {
  return (
    <section id="platforms">
      <div className="wrap">
        <div className="sec-head">
          <p className="label">Our platforms</p>
          <h2>Four platforms. One specialist team.</h2>
        </div>
        <ul className="pcards">
          {PLATFORMS.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/platforms/${p.slug}`}
                className={`pcard${p.dark ? ' dk' : ''}`}
                style={{ '--c': p.accent } as React.CSSProperties}
              >
                <span className="pcard-top">Setup · Migration · Support</span>
                <span className="pcard-body">
                  <h3>{p.name}</h3>
                  <p>{p.desc}</p>
                  <span className="go">Explore {p.name}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}