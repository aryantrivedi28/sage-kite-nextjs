import Link from 'next/link';

const STEPS = [
  { label: 'Discuss', body: 'Tell us what you need.' },
  { label: 'Plan', body: 'We agree the scope and price.' },
  { label: 'Build and test', body: 'We set it up and check every step.' },
  { label: 'Hand over', body: 'Training, then support if you want it.' },
];

export function HowItWorks() {
  return (
    <section className="tint2" id="how">
      <div className="wrap">
        <div className="sec-head">
          <p className="label">How it works</p>
          <h2>From first call to handover</h2>
        </div>
        <ol className="how">
          {STEPS.map((s) => (
            <li key={s.label}><b>{s.label}</b>{s.body}</li>
          ))}
        </ol>
        <div className="cta-row" style={{ marginTop: 34 }}>
          <Link href="/contact" className="btn">Discuss Your Project</Link>
          <Link href="/services/crm-implementation" className="text-link">See our services</Link>
        </div>
      </div>
    </section>
  );
}