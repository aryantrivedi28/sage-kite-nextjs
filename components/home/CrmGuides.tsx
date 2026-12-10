import Link from 'next/link';

const GUIDES = [
  {
    tag: 'Bloomerang',
    title: 'Funds, Campaigns and Appeals in Bloomerang: A Coding Guide',
    desc: 'How to plan funds, campaigns and appeals, with worked examples and common mistakes.',
    href: '/blog/bloomerang-funds-campaigns-appeals',
    accent: 'var(--sky)',
  },
  {
    tag: 'Mindbody',
    title: 'Do I need a consultant to implement Mindbody?',
    desc: 'When Mindbody onboarding is enough and when a consultant adds value.',
    href: '/blog/do-i-need-a-consultant-to-implement-mindbody',
    accent: 'var(--coral)',
  },
  {
    tag: 'Dubsado',
    title: 'How Can Dubsado Workflow Automation Reduce Repetitive Admin Tasks?',
    desc: 'How workflow automation cuts repeat admin and client communication.',
    href: '/blog/how-can-dubsado-workflow-automation-reduce-repetitive-admin-tasks',
    accent: 'var(--sage)',
  },
  {
    tag: 'HoneyBook',
    title: "What Is HoneyBook? What It Does and Who It's For",
    desc: 'What HoneyBook does, how it works and where it fits.',
    href: '/blog/what-is-honeybook',
    accent: 'var(--butter)',
  },
];

export function CrmGuides() {
  return (
    <section className="tint2" id="guides">
      <div className="wrap">
        <div className="sec-head">
          <p className="label">Resources</p>
          <h2>CRM Guides &amp; Resources</h2>
        </div>

        <ul className="guides">
          {GUIDES.map((g) => (
            <li key={g.href}>
              <Link href={g.href} className="guide" style={{ '--c': g.accent } as React.CSSProperties}>
                <span className="tag">{g.tag}</span>
                <h3>{g.title}</h3>
                <p>{g.desc}</p>
                <span className="go">Read the guide</span>
              </Link>
            </li>
          ))}
        </ul>

        <p className="all-guides">
          <Link href="/blog" className="text-link">View all guides</Link>
        </p>
      </div>
    </section>
  );
}