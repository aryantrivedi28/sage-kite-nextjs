import type { HomeFaqGroup } from './faqData';

export const CRM_FAQ_GROUPS: HomeFaqGroup[] = [
  {
    label: 'Getting started',
    items: [
      {
        q: 'What does CRM implementation include?',
        a: 'It covers planning and configuring the CRM around your process: records and fields, forms, pipelines, templates, workflows, reports, data preparation, testing and training. The scope depends on the platform and your needs.',
      },
      {
        q: 'What is involved in CRM setup and configuration?',
        a: 'We map how you take in enquiries, gifts or bookings, then build the fields, forms and settings to match. We test each form and workflow end to end before launch, and show your team how to use it.',
      },
      {
        q: "Do we need a consultant, or is the platform's own onboarding enough?",
        a: 'Onboarding is often enough for a simple setup. A consultant helps when you have several workflows, data to clean or move, a team to train, or a setup that is not working. We will say if you do not need us.',
      },
    ],
  },
  {
    label: 'Fixing and moving data',
    items: [
      {
        q: 'Can you fix a CRM account we have already set up?',
        a: 'Yes. We review the account, then fix duplicate or inconsistent records, broken forms, workflows that stopped working and confusing configuration. You can start with a single workflow.',
      },
      {
        q: 'How does CRM migration and data preparation work?',
        a: "We review your existing data, clean it, and prepare it for import. How the import runs depends on the platform and your plan, and in some cases the platform's own team performs it. We confirm the route first.",
      },
    ],
  },
  {
    label: 'Automation, integrations and reporting',
    items: [
      {
        q: 'What can be automated?',
        a: 'Typical examples are follow-up emails, task assignments, acknowledgements, booking and intro-offer follow-up, contract and invoice steps, and payment reminders. What is available depends on the platform and plan.',
      },
      {
        q: 'Can you connect our CRM to other tools?',
        a: 'Yes, where the platform supports it. Common examples are website forms and tools such as QuickBooks, Mailchimp and Zapier. We check what each platform offers before we plan the connection.',
      },
      {
        q: 'Can you set up reports and dashboards?',
        a: 'Yes. We configure fields, tags and categories so reports are consistent, then set up the reports your team or board reviews. The available reports depend on the platform.',
      },
    ],
  },
  {
    label: 'Working together',
    items: [
      {
        q: 'Do you train our team, and is support available afterwards?',
        a: 'Yes. Training is part of the project, and ongoing support is available for changes, fixes and new automations once you are live.',
      },
      {
        q: 'How long does a CRM project take, and what does it cost?',
        a: 'Both depend on the platform, how many workflows and how much data are involved, and how quickly your team can review each stage. We scope the work first, then give you a timeline and price.',
      },
      {
        q: 'Which platform should I choose, and is Sage Kite affiliated with them?',
        a: 'Bloomerang suits nonprofits, Mindbody suits fitness and wellness studios, and Dubsado and HoneyBook suit service businesses. Tell us how you work and we will help you compare. Sage Kite is an independent implementation provider, not affiliated with or certified by these platforms.',
      },
    ],
  },
];