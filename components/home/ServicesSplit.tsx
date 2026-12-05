import Link from 'next/link';

const SERVICES = [
  { title: 'CRM implementation and setup',       body: 'Account configuration, records and fields, forms, pipelines and the essential settings, built around your process.', accent: 'var(--butter)' },
  { title: 'CRM cleanup and troubleshooting',    body: 'Duplicate records, inconsistent data, broken forms, workflow errors and configuration problems found and fixed.',       accent: 'var(--coral)'  },
  { title: 'CRM migration and data preparation', body: 'Reviewing existing data, cleaning records, preparing imports and planning the move to a new platform.',                      accent: 'var(--sky)'    },
  { title: 'Workflow automation',                body: 'Follow-up sequences, task triggers, booking workflows and donor or client communication that run on their own.',              accent: 'var(--sage)'   },
  { title: 'Integrations and reporting',         body: 'Connecting forms and the tools you already use, improving data flow, and setting up reports and dashboards.',                 accent: 'var(--butter)' },
  { title: 'CRM training and ongoing support',   body: 'Showing your team how to run and maintain the CRM, then staying on for changes and fixes.',                                 accent: 'var(--coral)'  },
];

const HUB_LABELS = [
  { x: 200, y: 54,  w: 100, label: 'Forms',        fill: 'var(--butter)',    text: 'var(--ink)'  },
  { x: 320, y: 124, w: 100, label: 'Records',      fill: 'var(--coral)',     text: 'var(--ink)'  },
  { x: 320, y: 274, w: 100, label: 'Workflows',    fill: 'var(--sky)',       text: 'var(--warm-white)' },
  { x: 200, y: 338, w: 100, label: 'Reporting',    fill: 'var(--sage)',      text: 'var(--warm-white)' },
  { x: 80,  y: 274, w: 100, label: 'Payments',     fill: 'var(--coral-soft)',text: 'var(--ink)'  },
  { x: 80,  y: 124, w: 100, label: 'Integrations', fill: 'var(--light-sage)',text: 'var(--ink)'  },
];

export function ServicesSplit() {
  return (
    <section id="services" className="tint">
      <div className="wrap">
        <div className="head">
          <p className="label">What we do inside your CRM</p>
          <h2>CRM consulting services, explained by the work itself.</h2>
          <p className="sub">
            This is the hands-on work behind each service. Not every service is available on every platform, so we check what your plan supports before we scope anything.{' '}
            <Link href="/services/crm-implementation" className="link">See CRM implementation services</Link>.
          </p>
        </div>

        <div className="svc-split">
          <ul className="svc-list">
            {SERVICES.map((s, i) => (
              <li key={s.title} className="svc-split-item" style={{ '--c': s.accent } as React.CSSProperties}>
                <span className="svc-split-n">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              </li>
            ))}
          </ul>

          <aside className="hub" aria-label="CRM ecosystem diagram">
            <svg viewBox="0 0 400 400" role="img" aria-label="Diagram: forms, records, workflows, integrations, reporting and payments connected through the CRM">
              <g stroke="var(--ink)" strokeWidth="2" strokeDasharray="5 5" opacity="0.45">
                <line x1="200" y1="200" x2="200" y2="62" />
                <line x1="200" y1="200" x2="320" y2="130" />
                <line x1="200" y1="200" x2="320" y2="270" />
                <line x1="200" y1="200" x2="200" y2="338" />
                <line x1="200" y1="200" x2="80" y2="270" />
                <line x1="200" y1="200" x2="80" y2="130" />
              </g>
              <circle cx="200" cy="200" r="52" fill="var(--dark-sage)" />
              <text x="200" y="196" textAnchor="middle" fontFamily="var(--sans)" fontWeight="800" fontSize="24" fill="var(--warm-white)">CRM</text>
              <text x="200" y="217" textAnchor="middle" fontFamily="var(--sans)" fontSize="12" fill="var(--butter)">one record</text>
              <g fontFamily="var(--sans)" fontWeight="700" fontSize="14" textAnchor="middle">
                {HUB_LABELS.map((h) => (
                  <g key={h.label}>
                    <rect x={h.x - h.w / 2} y={h.y - 20} width={h.w} height="40" rx="20" fill={h.fill} />
                    <text x={h.x} y={h.y + 5} fill={h.text}>{h.label}</text>
                  </g>
                ))}
              </g>
            </svg>
            <p className="note" style={{ textAlign: 'center', marginTop: 6 }}>
              Everything connects through one CRM record.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}