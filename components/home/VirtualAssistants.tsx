import Link from 'next/link';

const CHIPS = [
  { name: 'Bloomerang', accent: 'var(--sky)',   ink: false },
  { name: 'Mindbody',   accent: 'var(--coral)', ink: false },
  { name: 'Dubsado',    accent: 'var(--sage)',  ink: false },
  { name: 'HoneyBook',  accent: 'var(--butter)',ink: true  },
];

export function VirtualAssistants() {
  return (
    <section className="vaband" id="assistants">
      <div className="wrap va-grid">
        <div>
          <p className="label">ONGOING HELP</p>
          <h2>Virtual assistants who know your platform</h2>
          <p className="sub">
            Need hands for the day-to-day work in Bloomerang, Mindbody, Dubsado or HoneyBook? Our virtual assistants work inside your account so your team does not have to.
          </p>
          <div className="cta-row">
            <Link href="/contact" className="btn">Ask about a virtual assistant</Link>
          </div>
        </div>
        <ul className="va-chips">
          {CHIPS.map((c) => (
            <li
              key={c.name}
              style={{ '--c': c.accent, ...(c.ink ? { color: 'var(--ink)' } : {}) } as React.CSSProperties}
            >
              {c.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}