const CAPS = [
  {
    title: 'Complete setup',
    body: 'Forms, workflows and settings built and tested.',
    accent: 'var(--butter)',
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4" /><circle cx="12" cy="12" r="4" /></svg>,
  },
  {
    title: 'Migration',
    body: 'Move your data from your old system, checked afterwards.',
    accent: 'var(--sky)',
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 7h13l-3-3M20 17H7l3 3" /></svg>,
  },
  {
    title: 'Fixes and cleanup',
    body: 'Repair broken automations and messy data.',
    accent: 'var(--coral)',
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a4 4 0 0 0 5 5L11 20a2.1 2.1 0 0 1-3-3l8.7-8.7z" transform="translate(-1 0)" /><path d="m5 5 3 3" /></svg>,
  },
  {
    title: 'Workflows and forms',
    body: 'Automations that run the routine steps.',
    accent: 'var(--sage)',
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="6" cy="6" r="2.5" /><circle cx="18" cy="12" r="2.5" /><circle cx="6" cy="18" r="2.5" /><path d="M8.5 6H12a2 2 0 0 1 2 2v1M8.5 18H12a2 2 0 0 0 2-2v-1" /></svg>,
  },
  {
    title: 'Training',
    body: 'Your team learns it, with a written guide.',
    accent: 'var(--butter)',
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8l9-4 9 4-9 4-9-4z" /><path d="M7 10.5V15c0 1.5 2.2 3 5 3s5-1.5 5-3v-4.5" /></svg>,
  },
  {
    title: 'Virtual assistants',
    body: 'Day-to-day help inside your account.',
    accent: 'var(--sky)',
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="3.5" /><path d="M5 20a7 7 0 0 1 14 0" /></svg>,
  },
];

export function Capabilities() {
  return (
    <section className="tint2" id="what">
      <div className="wrap">
        <div className="sec-head">
          <p className="label">What we do</p>
          <h2>Everything to get it running, and keep it running</h2>
        </div>
        <ul className="caps">
          {CAPS.map((c) => (
            <li key={c.title} className="cap" style={{ '--c': c.accent } as React.CSSProperties}>
              <span className="cap-ico">{c.icon}</span>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}