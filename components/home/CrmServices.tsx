import Link from 'next/link';

const SERVICES = [
  {
    title: 'CRM Setup & Implementation',
    body: 'Configure your CRM around how your team works, from records and forms to workflows and training.',
    accent: 'var(--butter)',
    dark: true,
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
        <circle cx="12" cy="12" r="4" />
      </svg>
    ),
  },
  {
    title: 'CRM Fixes & Optimisation',
    body: 'Clean up data, repair broken workflows and make an existing CRM easier to use.',
    accent: 'var(--coral)',
    dark: false,
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14.7 6.3a4 4 0 0 0 5 5L11 20a2.1 2.1 0 0 1-3-3l8.7-8.7z" transform="translate(-1 0)" />
        <path d="m5 5 3 3" />
      </svg>
    ),
  },
  {
    title: 'Ongoing CRM Support',
    body: 'Keep your CRM working as your team and needs change.',
    accent: 'var(--sky)',
    dark: false,
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 12a9 9 0 0 1 18 0" />
        <rect x="3" y="12" width="4" height="7" rx="1.5" />
        <rect x="17" y="12" width="4" height="7" rx="1.5" />
        <path d="M21 19a3 3 0 0 1-3 3h-3" />
      </svg>
    ),
  },
];

const HOW = [
  { label: 'Discuss', body: 'We learn how your team works and what needs fixing.' },
  { label: 'Plan', body: 'We agree the scope before any work starts.' },
  { label: 'Build and test', body: 'We configure the CRM and test each workflow.' },
  { label: 'Train and support', body: 'Your team learns the setup, and we stay on for changes.' },
];

export function CrmServices() {
  return (
    <section className="tint2" id="services">
      <div className="wrap">
        <div className="sec-head">
          <p className="label">What we do</p>
          <h2>Our CRM Services</h2>
        </div>

        <ul className="svc3" style={{ listStyle: 'none', padding: 0 }}>
          {SERVICES.map((s) => (
            <li key={s.title} className={`s${s.dark ? ' dk' : ''}`} style={{ '--c': s.accent } as React.CSSProperties}>
              <div className="s-ico">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ul>

        <p className="all-guides">
          <Link href="/services/crm-implementation" className="text-link">Explore CRM services</Link>
        </p>

        <p className="label how-label">How we work</p>
        <ol className="how">
          {HOW.map((h) => (
            <li key={h.label}>
              <b>{h.label}</b>
              {h.body}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}