import Link from 'next/link';

const TILES = [
  { name: 'Bloomerang', chips: ['Setup', 'Migration'], cls: 't1', accent: 'var(--sky)' },
  { name: 'Mindbody',   chips: ['Fixes', 'Training'],  cls: 't2', accent: 'var(--coral)' },
  { name: 'Dubsado',    chips: ['Workflows', 'Support'], cls: 't3', accent: 'var(--sage)' },
  { name: 'HoneyBook',  chips: ['Setup', 'Virtual assistant'], cls: 't4', accent: 'var(--butter)' },
];

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-copy reveal">
          <p className="label">Setup, fixes and support</p>
          <h1>
            <span className="u">Setup and support</span> for Bloomerang, Mindbody, Dubsado and HoneyBook
          </h1>
          <p className="lede sub">
            Complete setup, data migration, fixes and cleanup, workflows and forms, team training and virtual assistants for day-to-day help.
          </p>
          <div className="cta-row">
            <Link href="/contact" className="btn">Discuss Your Project</Link>
            <Link href="#platforms" className="text-link">Explore Our Platforms</Link>
          </div>
          <p className="sm-print">Clients in the United States, Canada, the UK and more.</p>
        </div>

        <div className="hero-visual hv7 reveal" aria-hidden="true">
          {TILES.map((t) => (
            <div key={t.name} className={`t ${t.cls}`}>
              <b>{t.name}</b>
              <span className="chips">
                {t.chips.map((c) => <i key={c}>{c}</i>)}
              </span>
            </div>
          ))}
          <p className="hv-caption">Illustrative</p>
        </div>
      </div>
    </section>
  );
}