import Image from 'next/image';
import Link from 'next/link';
import logo from '@/public/sage-kite-logo-transparent.png';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-grid">

          <div className="foot-brand">
            <Link href="/" className="logo" style={{ '--w': '160px' } as React.CSSProperties}>
              <Image
                src={logo}
                alt="Sage Kite"
                title="Sage Kite"
                sizes="160px"
                style={{ aspectRatio: `${logo.width} / ${logo.height}` }}
              />
            </Link>
            <p>
              Sage Kite is an independent team that sets up, fixes and supports CRMs, with current specialisations in Bloomerang, Mindbody, Dubsado and HoneyBook. Not affiliated with these platforms.
            </p>
          </div>

          <div>
            <h2>Platforms</h2>
            <Link href="/platforms/bloomerang">Bloomerang</Link><br />
            <Link href="/platforms/mindbody">Mindbody</Link><br />
            <Link href="/platforms/dubsado">Dubsado</Link><br />
            <Link href="/platforms/honeybook">HoneyBook</Link>
          </div>

          <div>
            <h2>Services</h2>
            <Link href="/services/crm-implementation">CRM services</Link><br />
            <Link href="/blog">Guides and resources</Link>
          </div>

          <div>
            <h2>Company</h2>
            <Link href="/about">About</Link><br />
            <Link href="/contact">Contact</Link><br />
            <Link href="/book">Book a discovery call</Link><br />
            <Link href="/privacy-policy">Privacy Policy</Link><br />
            <Link href="/terms-of-service">Terms of Service</Link>
          </div>

        </div>

        <div className="legal">
          <div>© {new Date().getFullYear()} Sage Kite. All rights reserved.</div>
          <div>CRM consulting, setup and support</div>
        </div>
      </div>
    </footer>
  );
}