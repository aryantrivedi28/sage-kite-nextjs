const LANES = [
  {
    name: 'Bloomerang',
    sub: 'Donor management',
    accent: 'var(--sky)',
    steps: [
      'Donation form submitted',
      'Donor record created or matched',
      'Acknowledgement sent',
      'Follow-up task for your team',
      'Fundraising report',
    ],
  },
  {
    name: 'Mindbody',
    sub: 'Studio bookings',
    accent: 'var(--coral)',
    steps: [
      'Intro offer purchased',
      'Client profile created',
      'Class or appointment booked',
      'Membership follow-up',
      'Retention and sales report',
    ],
  },
  {
    name: 'Dubsado',
    sub: 'Client onboarding',
    accent: 'var(--sage)',
    steps: [
      'Enquiry form submitted',
      'Proposal sent',
      'Contract signed',
      'Deposit invoice paid',
      'Onboarding workflow starts',
    ],
  },
  {
    name: 'HoneyBook',
    sub: 'Booking and payments',
    accent: 'var(--butter)',
    steps: [
      'Lead form submitted',
      'Smart File sent',
      'Contract signed',
      'Invoice paid',
      'Payment reminder if overdue',
    ],
  },
];

export function AutomationLanes() {
  return (
    <section id="workflows" className="tint">
      <div className="wrap">
        <div className="head">
          <p className="label">CRM automation</p>
          <h2>See how work moves through each CRM.</h2>
          <p className="sub">
            Every platform follows its own path from first contact to reporting. These are the typical workflows we build and connect.
          </p>
        </div>

        <div className="lane-grid">
          {LANES.map((lane) => (
            <div key={lane.name} className="lane" style={{ '--c': lane.accent } as React.CSSProperties}>
              <div className="lane-k">
                <strong>{lane.name}</strong>
                <small>{lane.sub}</small>
              </div>
              <ol className="lane-steps">
                {lane.steps.map((s, i) => (
                  <li key={s}>
                    <b>Step {i + 1}</b>
                    {s}
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>

        <p className="note">
          Illustrative workflows. We design the real one around your forms, offers and approval steps.
        </p>
      </div>
    </section>
  );
}