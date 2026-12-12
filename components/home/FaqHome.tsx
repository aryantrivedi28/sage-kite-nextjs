const FAQS = [
  { q: 'Which platforms do you set up and support?', a: 'Bloomerang, Mindbody, Dubsado and HoneyBook. That is all we do, so we know each one well.' },
  { q: 'Can you do the complete setup?', a: 'Yes. We build the forms, workflows and settings around how you work, test everything and train your team.' },
  { q: 'Can you migrate our data from another system?', a: 'Yes. We prepare and clean your data, move it across and check the records afterwards. What is possible depends on what your current system can export.' },
  { q: 'How much does it cost?', a: 'It depends on the scope of the project. We share the price once we know the scope. Your platform subscription is paid to the platform and is separate.' },
  { q: 'How long does a project take?', a: 'It depends on the scope. We agree milestones with you before work starts.' },
  { q: 'Do you offer virtual assistants?', a: 'Yes, for all four platforms. A virtual assistant helps with the day-to-day work in your account. We agree what that covers when we talk.' },
  { q: 'Can you fix an account we already have?', a: 'Yes. We review it, repair broken workflows, clean up data and document what we changed.' },
  { q: 'Do we need a specialist, or can we do it ourselves?', a: "If your needs are simple, the platform's own onboarding may be enough. A specialist helps when you have a lot to build, data to move or little time." },
  { q: 'Will you train our team?', a: 'Yes. Handover includes training and a written guide.' },
  { q: 'How do we get started?', a: 'Tell us about your project and we will reply with next steps, or book a discovery call.' },
];

export function FaqHome() {
  return (
    <section id="faq">
      <div className="wrap faq7">
        <div className="sec-head">
          <p className="label">FAQ</p>
          <h2>Questions before you hire a specialist</h2>
        </div>
        {FAQS.map((item) => (
          <details key={item.q} className="fq">
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}