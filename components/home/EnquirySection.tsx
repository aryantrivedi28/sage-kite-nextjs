import Link from 'next/link';

export function EnquirySection() {
  return (
    <section className="enq" id="enquiry">
      <div className="wrap cta-final">
        <p className="label">Discuss your project</p>
        <h2>Let&apos;s Get Your CRM Working Better.</h2>
        <p className="sub">
          Whether you&apos;re setting up a new CRM or need help improving an existing one, let&apos;s discuss your requirements.
        </p>
        <div className="cta-row">
          <Link href="/contact" className="btn">Discuss Your Project</Link>
          <Link href="/book" className="btn btn-light">Book a Discovery Call</Link>
        </div>
      </div>
    </section>
  );
}