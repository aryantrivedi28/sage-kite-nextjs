const STAGES = [
  { title: 'Discovery',  body: 'We learn how you work today, what is broken and what the CRM must do.',           accent: 'var(--butter)' },
  { title: 'Planning',   body: 'A scoped plan covering records, forms, workflows, reports and what your plan supports.', accent: 'var(--sage)'   },
  { title: 'Configuration', body: 'Fields, records, forms, pipelines, templates and settings built in the platform.',  accent: 'var(--sky)'    },
  { title: 'Data preparation', body: 'Existing data reviewed, cleaned and prepared for import or migration.',          accent: 'var(--coral)'  },
  { title: 'Workflow setup', body: 'Follow-ups, tasks, bookings, acknowledgements and reminders automated.',            accent: 'var(--butter)' },
  { title: 'Testing',    body: 'Every form and workflow tested end to end before it goes live.',                       accent: 'var(--sage)'   },
  { title: 'Team training', body: 'Your team shown how to use and maintain the setup day to day.',                     accent: 'var(--sky)'    },
  { title: 'Ongoing support', body: 'Fixes, changes and improvements as your needs grow.',                             accent: 'var(--coral)'  },
];

export function ImplementationJourney() {
  return (
    <section id="implementation">
      <div className="wrap">
        <div className="head">
          <p className="label">CRM implementation journey</p>
          <h2>From discovery to ongoing support, in eight stages.</h2>
          <p className="sub">
            A clear path keeps a CRM project from turning into a pile of half-finished settings. You know what happens at each stage and what we need from your team.
          </p>
        </div>

        <ol className="journey-grid">
          {STAGES.map((s, i) => (
            <li key={s.title} className="journey-card" style={{ '--c': s.accent } as React.CSSProperties}>
              <span className="journey-num">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}