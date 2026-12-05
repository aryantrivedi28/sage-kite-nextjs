import Link from 'next/link';

const OTHER_PLATFORMS = [
  { name: 'Kajabi',           href: '/platforms/kajabi' },
  { name: 'Lofty',            href: '/platforms/lofty' },
  { name: 'HubSpot',          href: '/platforms/hubspot' },
  { name: 'ActiveCampaign',   href: '/platforms/activecampaign' },
];

const INDUSTRIES = [
  { name: 'Nonprofits',              href: '/industries/nonprofits' },
  { name: 'Fitness and wellness',    href: '/industries/fitness-wellness' },
  { name: 'Coaches and course businesses', href: '/industries/coaching' },
  { name: 'Law firms',               href: '/industries/law-firms' },
];

export function OtherPlatformsRow() {
  return (
    <section id="other-platforms" className="tint">
      <div className="wrap">
        <div className="other-grid">
          <div>
            <p className="label">Other platforms</p>
            <h2 style={{ fontSize: 'clamp(1.5rem,2.4vw,1.9rem)', marginBottom: 16 }}>Other platforms we support</h2>
            <div className="other-tagrow">
              {OTHER_PLATFORMS.map((p) => (
                <Link key={p.name} href={p.href}>{p.name}</Link>
              ))}
            </div>
            <p className="note" style={{ marginTop: 18 }}>
              <Link href="/platforms" className="link">See all supported platforms</Link>
            </p>
          </div>
          <div>
            <p className="label">Who we work with</p>
            <h2 style={{ fontSize: 'clamp(1.5rem,2.4vw,1.9rem)', marginBottom: 16 }}>Nonprofits, studios and service businesses.</h2>
            <div className="other-tagrow">
              {INDUSTRIES.map((i) => (
                <Link key={i.name} href={i.href}>{i.name}</Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}