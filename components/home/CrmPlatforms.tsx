import Link from 'next/link';

const PLATFORMS = [
  {
    slug: 'bloomerang',
    top: 'Nonprofit CRM',
    name: 'Bloomerang',
    desc: 'For nonprofits that need clean donor data and reliable giving workflows. We organise your donor database, clean up duplicate and incomplete records, connect donation forms so gifts land in the right place, and set up acknowledgements and fundraising reports.',
    chips: ['Donor database setup', 'Donor record cleanup', 'Donation forms and data flow', 'Acknowledgements', 'Fundraising workflows', 'Reporting'],
    accent: 'var(--sky)',
  },
  {
    slug: 'mindbody',
    top: 'Fitness and wellness CRM',
    name: 'Mindbody',
    desc: 'For studios and wellness businesses running bookings and memberships. We configure classes, appointments and services, set up memberships, pricing and packages, and build follow-up for intro offers and new clients.',
    chips: ['Class and appointment booking', 'Memberships', 'Pricing and packages', 'Intro offers', 'Follow-up workflows', 'Reporting'],
    accent: 'var(--coral)',
  },
  {
    slug: 'dubsado',
    top: 'Service business CRM',
    name: 'Dubsado',
    desc: 'For service businesses that want one flow from enquiry to onboarding. We build lead capture and enquiry forms, proposals, contracts, invoices and payment schedules, then automate onboarding so each new client gets the same experience.',
    chips: ['Lead capture forms', 'Proposals and contracts', 'Invoices and payment schedules', 'Client onboarding', 'Automated workflows'],
    accent: 'var(--sage)',
  },
  {
    slug: 'honeybook',
    top: 'Service and creative business CRM',
    name: 'HoneyBook',
    desc: 'For creative and service businesses that book clients through proposals and payments. We set up lead forms, Smart Files, contracts, invoices and payment reminders, plus the follow-up that keeps enquiries moving.',
    chips: ['Lead forms', 'Smart Files', 'Contracts', 'Invoices and payments', 'Payment reminders', 'Follow-up workflows'],
    accent: 'var(--butter)',
  },
];

export function CrmPlatforms() {
  return (
    <section id="platforms" className="pf-section">
      <div className="wrap">
        <div className="head">
          <p className="label">The four platforms we specialise in</p>
          <h2>Four CRMs, set up for four different ways of working.</h2>
          <p className="sub">
            Each platform has its own records, forms and workflow tools. We configure each one around the way your team actually works, and we tell you where a platform or plan has limits.
          </p>
        </div>

        <div className="pf-grid">
          {PLATFORMS.map((p) => (
            <article key={p.slug} className="pf-card" style={{ '--c': p.accent } as React.CSSProperties}>
              <div className="pf-card-top">{p.top}</div>
              <div className="pf-card-body">
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                <ul className="pf-chips">
                  {p.chips.map((c) => <li key={c} className="chip">{c}</li>)}
                </ul>
                <Link href={`/platforms/${p.slug}`} className="pf-more">
                  {p.name} setup and support
                </Link>
              </div>
            </article>
          ))}
        </div>

        <p className="note">
          Features and limits vary by platform and plan. We confirm what your account supports during discovery, before any work is scoped.
        </p>
      </div>
    </section>
  );
}