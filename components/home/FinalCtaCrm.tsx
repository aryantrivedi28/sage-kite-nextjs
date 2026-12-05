import Link from 'next/link';

const WORDS = ['CRM setup', 'Cleanup', 'Automation', 'Support'];

export function FinalCtaCrm() {
  return (
    <section className="final">
      <div className="wrap">
        <div className="final-inner">
          <div className="final-words">
            {WORDS.map((w) => (
              <span key={w}><span aria-hidden="true" className="final-dot">●</span>{w}</span>
            ))}
          </div>
          <h2>Discuss your CRM project</h2>
          <p className="sub">
            Tell us which platform you use and what needs setting up or fixing. A single workflow is a good place to start.
          </p>
          <div className="cta-row">
            <Link href="/book" className="btn">Book a call</Link>
            <Link href="/contact" className="link">Send an enquiry</Link>
          </div>
        </div>
      </div>
    </section>
  );
}