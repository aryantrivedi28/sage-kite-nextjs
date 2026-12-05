import Link from 'next/link';

const WAYS = [
  {
    num: '01',
    title: 'New CRM setup',
    body: 'Starting from scratch or switching platforms. We plan, configure, test and train.',
    items: ['Records, forms and pipelines', 'Workflows and reporting', 'Team training and handover'],
    bg: 'var(--butter)',
  },
  {
    num: '02',
    title: 'Fix an existing CRM',
    body: 'Your account is live but not working. Start with one broken workflow if you like.',
    items: ['CRM cleanup and data cleanup', 'Broken forms and automations'],
    bg: 'var(--coral-soft)',
  },
  {
    num: '03',
    title: 'Ongoing CRM support',
    body: 'A specialist on hand as your needs change.',
    items: ['Changes and new automations', 'CRM management and training'],
    bg: 'var(--sky-soft)',
  },
];

export function ThreeWays() {
  return (
    <section id="ways" className="ways">
      <div className="wrap">
        <div className="head">
          <p className="label">Where to start</p>
          <h2>Three ways to work with Sage Kite.</h2>
        </div>

        <div className="ways-grid">
          {WAYS.map((w) => (
            <article key={w.num} className="ways-card" style={{ '--bg': w.bg } as React.CSSProperties}>
              <span className="ways-num">{w.num}</span>
              <h3>{w.title}</h3>
              <p>{w.body}</p>
              <ul>
                {w.items.map((it) => <li key={it}>{it}</li>)}
              </ul>
            </article>
          ))}
        </div>

        <div className="cta-row">
          <Link href="/contact" className="btn">Discuss your CRM project</Link>
          <Link href="/book" className="link">Book a call</Link>
        </div>
      </div>
    </section>
  );
}