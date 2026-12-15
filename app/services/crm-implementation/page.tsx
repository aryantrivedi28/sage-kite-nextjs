import React from 'react';
import Link from 'next/link';
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from '@/content/share-image';

const SITE_URL = "https://www.sagekite.com";
const PAGE_URL = `${SITE_URL}/services/crm-implementation`;

export const metadata: Metadata = {
  title: "Bloomerang, Mindbody, Dubsado & HoneyBook Setup Services | Sage Kite",
  description: "CRM setup, migration, fixes, training and virtual assistants for Bloomerang, Mindbody, Dubsado and HoneyBook. Discuss your project with Sage Kite.",
  keywords: ["CRM Implementation Services", "CRM Implementation Consultant", "CRM Setup Services", "Bloomerang setup", "Mindbody setup", "Dubsado setup", "HoneyBook setup"],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "website",
    siteName: "Sage Kite",
    url: PAGE_URL,
    title: "Bloomerang, Mindbody, Dubsado & HoneyBook Setup Services | Sage Kite",
    description: "CRM setup, migration, fixes, training and virtual assistants for Bloomerang, Mindbody, Dubsado and HoneyBook. Discuss your project with Sage Kite.",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "Bloomerang, Mindbody, Dubsado & HoneyBook Setup Services | Sage Kite",
    description: "CRM setup, migration, fixes, training and virtual assistants for Bloomerang, Mindbody, Dubsado and HoneyBook. Discuss your project with Sage Kite.",
    images: DEFAULT_TWITTER_IMAGES,
  },
};

const c = (color: string) => ({ ['--c' as string]: color } as React.CSSProperties);

const faqs = [
  { q: "What is included in complete setup?", a: "We build the forms, workflows and settings in your platform around how you work, test them and train your team. The exact scope depends on your platform and needs, and we agree it before work starts." },
  { q: "What is the difference between setup and migration?", a: "Setup is building the account. Migration is moving your existing data into it from another system. Many projects include both. What can move depends on what your current system can export." },
  { q: "Can you fix an account that is already built?", a: "Yes. We review it, repair broken workflows, clean up records and document what we changed. Fixing one workflow is a valid project." },
  { q: "Can I hire you for just one thing?", a: "Yes. You can start with a single service, such as a migration, a workflow fix or a training session, and add more later." },
  { q: "What do virtual assistants do?", a: "A virtual assistant helps with the day-to-day work in your Bloomerang, Mindbody, Dubsado or HoneyBook account. We agree what that covers when we talk." },
  { q: "How much does it cost?", a: "It depends on the scope of the project. We share the price once we know the scope. Your platform subscription is separate and paid to the platform." },
  { q: "How long does a project take?", a: "It depends on the scope and how quickly your team can review the work. We agree milestones with you before work starts." },
  { q: "What should we prepare before we talk?", a: "A short description of how you work today, the system your data is in now, and what you want to change. If you already have an account, we will ask for access when the project starts." },
  { q: "Can you help if our industry or system is not listed?", a: "Tell us about your business. If these four platforms fit, we can help. If you use a different system, we are happy to discuss it and say whether we can help." },
  { q: "Which countries do you work in?", a: "We work with clients in the United States, Canada, the UK and more. Some platform features vary by country, and we check this with you." },
  { q: "How do we get started?", a: "Tell us about your project and we will reply with next steps, or book a discovery call." },
];

const services = [
  {
    title: "Complete setup",
    color: "var(--butter)",
    text: "We build your account around how you work and test it before you rely on it.",
    items: ["Forms, templates and settings", "Workflows and reminders", "Reports and dashboards"],
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3v4M12 17v4M3 12h4M17 12h4" /><circle cx="12" cy="12" r="4" />
      </svg>
    ),
  },
  {
    title: "Migration",
    color: "var(--sky)",
    text: "We move your data from your old system into the new one and check it afterwards.",
    items: ["Clean and de-duplicate records", "Map fields between systems", "Check records after import"],
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 7h13l-3-3M20 17H7l3 3" />
      </svg>
    ),
  },
  {
    title: "Fixes and cleanup",
    color: "var(--coral)",
    text: "We review an account you already have, repair what is broken and tidy the data.",
    items: ["Broken or missing automations", "Duplicate or messy records", "Unreliable reports"],
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14.7 6.3a4 4 0 0 0 5 5L11 20a2.1 2.1 0 0 1-3-3l8.7-8.7z" transform="translate(-1 0)" /><path d="m5 5 3 3" />
      </svg>
    ),
  },
  {
    title: "Workflows and forms",
    color: "var(--sage)",
    text: "We turn repeated manual steps into automations your team can trust.",
    items: ["Enquiry and booking forms", "Follow-up and reminders", "Connected tools where your plan allows"],
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="6" cy="6" r="2.5" /><circle cx="18" cy="12" r="2.5" /><circle cx="6" cy="18" r="2.5" /><path d="M8.5 6H12a2 2 0 0 1 2 2v1M8.5 18H12a2 2 0 0 0 2-2v-1" />
      </svg>
    ),
  },
  {
    title: "Training",
    color: "var(--butter)",
    text: "We show your team how to use what we built and leave a written guide.",
    items: ["Live walkthroughs", "Written guide for your account", "Answers to your team's questions"],
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 8l9-4 9 4-9 4-9-4z" /><path d="M7 10.5V15c0 1.5 2.2 3 5 3s5-1.5 5-3v-4.5" />
      </svg>
    ),
  },
  {
    title: "Ongoing support",
    color: "var(--sky)",
    text: "We stay on after handover to maintain the setup as your business changes.",
    items: ["Adjustments and new workflows", "Help when something breaks", "Day-to-day help from a virtual assistant"],
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 12a9 9 0 0 1 18 0" /><rect x="3" y="12" width="4" height="7" rx="1.5" /><rect x="17" y="12" width="4" height="7" rx="1.5" /><path d="M21 19a3 3 0 0 1-3 3h-3" />
      </svg>
    ),
  },
];

const platforms = [
  {
    title: "Bloomerang",
    color: "var(--sky)",
    sub: "Donor and gift management.",
    items: ["Donor records and gift forms", "Acknowledgements and receipts", "Funds, campaigns and appeals", "Fundraising reports"],
    href: "/platforms/bloomerang",
  },
  {
    title: "Mindbody",
    color: "var(--coral)",
    sub: "Bookings and memberships.",
    items: ["Class and appointment setup", "Memberships and pricing options", "Introductory offers and follow-up", "Client communication"],
    href: "/platforms/mindbody",
  },
  {
    title: "Dubsado",
    color: "var(--sage)",
    sub: "From enquiry to onboarding.",
    items: ["Lead capture forms", "Proposals and contracts", "Invoices and payment plans", "Onboarding workflows"],
    href: "/platforms/dubsado",
  },
  {
    title: "HoneyBook",
    color: "var(--butter)",
    sub: "From inquiry to payment.",
    items: ["Lead forms and Smart Files", "Contracts and signatures", "Invoices and payment reminders", "Client workflows"],
    href: "/platforms/honeybook",
  },
];

const industries = [
  { tag: "Bloomerang", tagColor: "var(--sky)", title: "Nonprofits", text: "Donor records, gift forms, acknowledgements and fundraising reports.", href: "/platforms/bloomerang", linkText: "Bloomerang setup" },
  { tag: "Mindbody", tagColor: "var(--coral)", title: "Fitness and wellness studios", text: "Bookings, memberships, pricing and introductory offers.", href: "/platforms/mindbody", linkText: "Mindbody setup" },
  { tag: "Dubsado", tagColor: "var(--sage)", title: "Service businesses", text: "Enquiries, proposals, contracts, payments and onboarding.", href: "/platforms/dubsado", linkText: "Dubsado setup" },
  { tag: "HoneyBook", tagColor: "var(--butter)", title: "Photographers and creative businesses", text: "Lead forms, Smart Files, contracts, invoices and payments.", href: "/platforms/honeybook", linkText: "HoneyBook setup" },
];

const guides = [
  { tag: "Bloomerang", tagColor: "var(--sky)", href: "/blog/bloomerang-funds-campaigns-appeals", title: "Funds, Campaigns and Appeals in Bloomerang: A Coding Guide", text: "How to plan funds, campaigns and appeals, with worked examples and common mistakes." },
  { tag: "Mindbody", tagColor: "var(--coral)", href: "/blog/do-i-need-a-consultant-to-implement-mindbody", title: "Do I need a consultant to implement Mindbody?", text: "When Mindbody onboarding is enough and when a consultant adds value." },
  { tag: "Dubsado", tagColor: "var(--sage)", href: "/blog/how-can-dubsado-workflow-automation-reduce-repetitive-admin-tasks", title: "How Can Dubsado Workflow Automation Reduce Repetitive Admin Tasks?", text: "How workflow automation cuts repeat admin and client communication." },
  { tag: "HoneyBook", tagColor: "var(--butter)", href: "/blog/what-is-honeybook", title: "What Is HoneyBook? What It Does and Who It's For", text: "What HoneyBook does, how it works and where it fits." },
];

export default function CrmImplementationPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        "name": "Sage Kite",
        "url": `${SITE_URL}/`,
      },
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}/#webpage`,
        "url": PAGE_URL,
        "name": "Bloomerang, Mindbody, Dubsado and HoneyBook setup services",
        "description": "CRM setup, migration, fixes, training and virtual assistants for Bloomerang, Mindbody, Dubsado and HoneyBook. Discuss your project with Sage Kite.",
        "isPartOf": { "@id": `${SITE_URL}/#website` },
        "breadcrumb": { "@id": `${PAGE_URL}/#breadcrumb` },
        "inLanguage": "en",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}/#breadcrumb`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE_URL}/` },
          { "@type": "ListItem", "position": 2, "name": "Services", "item": `${SITE_URL}/services` },
          { "@type": "ListItem", "position": 3, "name": "CRM Implementation" },
        ],
      },
      {
        "@type": "Service",
        "@id": `${PAGE_URL}/#service`,
        "name": "CRM Implementation Services (Bloomerang, Mindbody, Dubsado & HoneyBook)",
        "serviceType": "CRM Implementation",
        "description": "Complete setup, data migration, fixes and cleanup, workflows and forms, team training and virtual assistants for Bloomerang, Mindbody, Dubsado and HoneyBook.",
        "provider": {
          "@id": `${SITE_URL}/#organization`,
        },
        "areaServed": [
          { "@type": "Country", "name": "United States" },
          { "@type": "Country", "name": "Canada" },
          { "@type": "Country", "name": "United Kingdom" },
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "CRM Implementation Services",
          "itemListElement": [
            ...services.map((s) => ({
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": s.title,
                "description": s.text,
              },
            })),
            ...platforms.map((p) => ({
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": `${p.title} setup`,
                "description": `${p.title}: ${p.sub}`,
              },
            })),
          ],
        },
        "mainEntityOfPage": { "@id": `${PAGE_URL}/#webpage` },
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}/#faq`,
        "isPartOf": { "@id": `${SITE_URL}/#website` },
        "about": { "@id": `${PAGE_URL}/#webpage` },
        "inLanguage": "en",
        "mainEntity": faqs.map((f) => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": { "@type": "Answer", "text": f.a },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />

      <main id="main">
        <style dangerouslySetInnerHTML={{
          __html: `
          .crm-page {
            --warm-white: #f7f5ee;
            --ink: #243746;
            --dark-sage: #344033;
            --sage: #596b57;
            --light-sage: #d5ddd2;
            --pale-sage: #e9eee7;
            --coral: #d96f4f;
            --coral-soft: #f5d6ca;
            --butter: #efc75e;
            --butter-soft: #f9edc4;
            --sky: #4f82a3;
            --sky-soft: #d6e4ee;
            --r: 10px;
            --sans: 'Manrope', Inter, "Segoe UI", system-ui, -apple-system, Arial, sans-serif;
            font-family: var(--sans);
            color: var(--ink);
            line-height: 1.6;
            font-size: 17px;
            -webkit-font-smoothing: antialiased;
            background: var(--warm-white);
          }
          .crm-page * { box-sizing: border-box; }
          .crm-page h1, .crm-page h2, .crm-page h3 {
            line-height: 1.08;
            letter-spacing: -0.02em;
            margin: 0;
            font-weight: 800;
          }
          .crm-page h2 { font-size: clamp(1.9rem, 3.6vw, 3rem); max-width: 17em; }
          .crm-page h3 { font-size: 1.25rem; letter-spacing: -0.01em; }
          .crm-page p { margin: 0; }
          .crm-page .wrap { width: min(1120px, 100% - 48px); margin-inline: auto; }
          .crm-page .label {
            font-size: 0.82rem;
            font-weight: 700;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            color: var(--sage);
            margin-bottom: 14px;
          }
          .crm-page .sub {
            font-size: 1.1rem;
            color: #3d5262;
            max-width: 40em;
            margin-top: 18px;
          }
          .crm-page section { padding: clamp(64px, 9vw, 112px) 0; }
          .crm-page .btn {
            display: inline-block;
            background: var(--coral);
            color: var(--ink);
            font-weight: 700;
            padding: 15px 24px;
            border-radius: 8px;
            text-decoration: none;
            border: 0;
            box-shadow: 0 3px 0 rgba(36, 55, 70, 0.18);
            transition: transform 0.15s;
            font-size: 1rem;
            cursor: pointer;
          }
          .crm-page .btn:hover { transform: translateY(-2px); }
          .crm-page .btn-light {
            background: transparent;
            color: #fff;
            border: 2px solid rgba(255, 255, 255, 0.7);
            box-shadow: none;
          }
          .crm-page .btn-light:hover { background: rgba(255, 255, 255, 0.12); }
          .crm-page .text-link {
            font-weight: 700;
            text-decoration: underline;
            text-decoration-thickness: 2px;
            text-underline-offset: 5px;
            color: var(--ink);
          }
          .crm-page .cta-row {
            display: flex;
            flex-wrap: wrap;
            gap: 14px 26px;
            align-items: center;
            margin-top: 30px;
          }
          .crm-page .sec-head { max-width: 46em; }
          .crm-page .sec-head .sub { margin-top: 14px; }

          /* Hero */
          .crm-page .hero { padding: clamp(48px, 7vw, 96px) 0 clamp(56px, 8vw, 104px); position: relative; overflow: hidden; }
          .crm-page .hero-grid {
            display: grid;
            grid-template-columns: 1.05fr 0.95fr;
            gap: clamp(32px, 5vw, 72px);
            align-items: center;
          }
          .crm-page .hero h1 { font-size: clamp(2rem, 4.3vw, 3.15rem); margin-bottom: 22px; }
          .crm-page .u {
            background: linear-gradient(transparent 82%, var(--butter) 82%);
            padding: 0 0.04em;
          }
          .crm-page .hero .lede { font-size: 1.08rem; color: #3d5262; max-width: 34em; }
          .crm-page .sm-print { margin-top: 16px; font-size: 0.88rem; color: #3d5262; }
          .crm-page .hero-visual {
            position: relative;
            background: var(--pale-sage);
            padding: 34px 28px 48px;
            clip-path: polygon(0 0, 88% 0, 100% 12%, 100% 100%, 0 100%);
          }

          /* 4-platform matrix visual */
          .crm-page .mxv { padding: 30px 26px; display: block; }
          .crm-page .mx {
            background: #fff;
            border-radius: 18px;
            padding: 18px 20px;
            box-shadow: 6px 6px 0 rgba(36, 55, 70, 0.15);
          }
          .crm-page .mxh, .crm-page .mxr {
            display: grid;
            grid-template-columns: 1.5fr repeat(4, 1fr);
            gap: 8px;
            align-items: center;
          }
          .crm-page .mxh b {
            font-size: 0.62rem;
            color: #fff;
            border-radius: 99px;
            padding: 4px 2px;
            text-align: center;
            overflow: hidden;
            font-weight: 800;
          }
          .crm-page .mxr {
            padding: 11px 0;
            border-top: 1px solid var(--light-sage);
            margin-top: 8px;
          }
          .crm-page .mxr span { font-weight: 700; font-size: 0.92rem; }
          .crm-page .mxr i {
            display: block;
            width: 16px;
            height: 16px;
            border-radius: 50%;
            margin: 0 auto;
          }
          .crm-page .mxv .hv-caption {
            position: static;
            margin: 18px 0 0;
            text-align: right;
            font-size: 0.72rem;
            color: var(--sage);
          }

          .crm-page .tint2 { background: var(--pale-sage); }

          /* Services (sv7s) */
          .crm-page .sv7s {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 18px;
            margin-top: 34px;
            list-style: none;
            padding: 0;
          }
          .crm-page .sv7 {
            background: #fff;
            border-radius: 18px;
            padding: 24px;
            box-shadow: 5px 5px 0 var(--light-sage);
          }
          .crm-page .cap-ico {
            display: grid;
            place-items: center;
            width: 50px;
            height: 50px;
            border-radius: 14px;
            background: var(--c);
            color: var(--ink);
            margin-bottom: 14px;
          }
          .crm-page .sv7 h3 { font-size: 1.2rem; margin: 0 0 6px; }
          .crm-page .sv7 > p { margin: 0 0 12px; color: #3d5262; font-size: 0.96rem; }
          .crm-page .sv7 ul {
            list-style: none;
            padding: 0;
            margin: 0;
            border-top: 1px solid var(--light-sage);
          }
          .crm-page .sv7 li {
            padding: 8px 0 0 22px;
            position: relative;
            font-size: 0.92rem;
          }
          .crm-page .sv7 li:before {
            content: "";
            position: absolute;
            left: 2px;
            top: 15px;
            width: 9px;
            height: 9px;
            border-radius: 50%;
            background: var(--c);
          }

          /* Platform cards (pl4s) */
          .crm-page .pl4s {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
            margin-top: 34px;
            list-style: none;
            padding: 0;
          }
          .crm-page .pl4 {
            background: #fff;
            border-radius: 20px;
            padding: 26px 28px;
            border-top: 8px solid var(--c);
            box-shadow: 5px 5px 0 var(--light-sage);
          }
          .crm-page .pl4 h3 { font-size: 1.4rem; margin: 0; }
          .crm-page .pl4 > p { margin: 4px 0 12px; color: #3d5262; }
          .crm-page .pl4 ul { list-style: none; padding: 0; margin: 0 0 16px; }
          .crm-page .pl4 li { padding: 5px 0 5px 22px; position: relative; }
          .crm-page .pl4 li:before {
            content: "";
            position: absolute;
            left: 2px;
            top: 13px;
            width: 9px;
            height: 9px;
            border-radius: 50%;
            background: var(--c);
          }
          .crm-page .pl4 .go {
            font-weight: 800;
            border-bottom: 2px solid var(--c);
            text-decoration: none;
            color: var(--ink);
          }

          /* Industries (in7s) */
          .crm-page .in7s {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 18px;
            margin-top: 34px;
            list-style: none;
            padding: 0;
          }
          .crm-page .in7 {
            background: #fff;
            border-radius: 18px;
            padding: 22px;
            box-shadow: 5px 5px 0 var(--light-sage);
            display: flex;
            flex-direction: column;
          }
          .crm-page .tag7 {
            align-self: flex-start;
            background: var(--c);
            color: #fff;
            font-weight: 800;
            font-size: 0.78rem;
            border-radius: 99px;
            padding: 4px 12px;
            margin-bottom: 12px;
          }
          .crm-page .in7:nth-child(4) .tag7 { color: var(--ink); }
          .crm-page .in7 h3 { font-size: 1.15rem; margin: 0 0 6px; }
          .crm-page .in7 p { margin: 0 0 14px; color: #3d5262; font-size: 0.95rem; flex: 1; }
          .crm-page .in7 .go {
            font-weight: 800;
            border-bottom: 2px solid var(--c);
            align-self: flex-start;
            text-decoration: none;
            color: var(--ink);
          }
          .crm-page .other7 {
            margin-top: 30px;
            background: var(--dark-sage);
            color: #f1f3ec;
            border-radius: 20px;
            padding: 28px 32px;
            display: flex;
            gap: 24px;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
          }
          .crm-page .other7 h3 { color: #fff; margin: 0 0 6px; font-size: 1.3rem; }
          .crm-page .other7 p { margin: 0; color: #cfd8cc; max-width: 640px; }

          /* How it works (how) */
          .crm-page .how {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 0;
            margin-top: 44px;
            list-style: none;
            padding: 0;
            counter-reset: h;
          }
          .crm-page .how li {
            position: relative;
            padding: 0 18px 0 0;
            font-size: 0.93rem;
            color: #3d5262;
          }
          .crm-page .how li b {
            display: block;
            color: var(--ink);
            font-size: 1rem;
            margin-bottom: 2px;
          }
          .crm-page .how li:before {
            counter-increment: h;
            content: counter(h);
            display: grid;
            place-items: center;
            width: 30px;
            height: 30px;
            border-radius: 50%;
            background: var(--ink);
            color: #fff;
            font-weight: 800;
            font-size: 0.85rem;
            margin-bottom: 10px;
            position: relative;
            z-index: 1;
          }
          .crm-page .how li:not(:last-child):after {
            content: "";
            position: absolute;
            left: 36px;
            right: 6px;
            top: 14px;
            border-top: 2px dashed var(--sage);
          }

          /* VA band */
          .crm-page .vaband {
            background: var(--dark-sage);
            color: #f1f3ec;
            padding: clamp(48px, 7vw, 84px) 0;
          }
          .crm-page .vaband h2 { color: #fff; }
          .crm-page .vaband .sub { color: #cfd8cc; }
          .crm-page .vaband .label { color: var(--butter); }
          .crm-page .va-grid {
            display: grid;
            grid-template-columns: 1.2fr 0.8fr;
            gap: clamp(24px, 5vw, 64px);
            align-items: center;
          }
          .crm-page .va-chips {
            list-style: none;
            padding: 0;
            margin: 0;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 14px;
          }
          .crm-page .va-chips li {
            background: var(--c);
            color: #fff;
            font-weight: 800;
            border-radius: 99px;
            padding: 14px 22px;
            text-align: center;
            font-size: 1.05rem;
            box-shadow: 4px 4px 0 rgba(0, 0, 0, 0.25);
          }

          /* Cost chips */
          .crm-page .cchips {
            list-style: none;
            padding: 0;
            margin: 26px 0 0;
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
          }
          .crm-page .cchips li {
            background: var(--pale-sage);
            border-radius: 99px;
            padding: 12px 22px;
            font-weight: 700;
          }

          /* Guides */
          .crm-page .guides {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 18px;
            margin-top: 40px;
            list-style: none;
            padding: 0;
          }
          .crm-page .guide {
            display: flex;
            flex-direction: column;
            gap: 10px;
            height: 100%;
            background: #fff;
            border-radius: 14px;
            padding: 20px 18px 22px;
            border-left: 6px solid var(--c);
            box-shadow: 5px 5px 0 var(--light-sage);
            text-decoration: none;
            color: var(--ink);
          }
          .crm-page .guide .tag {
            align-self: flex-start;
            background: var(--soft, var(--pale-sage));
            border: 1px solid var(--c);
            font-size: 0.72rem;
            font-weight: 700;
            letter-spacing: 0.05em;
            text-transform: uppercase;
            border-radius: 999px;
            padding: 3px 10px;
          }
          .crm-page .guide h3 { font-size: 1.05rem; line-height: 1.25; }
          .crm-page .guide p { font-size: 0.9rem; color: #3d5262; }
          .crm-page .guide .go {
            margin-top: auto;
            font-weight: 700;
            text-decoration: underline;
            text-underline-offset: 5px;
            text-decoration-thickness: 2px;
            font-size: 0.92rem;
          }
          .crm-page .all-guides { margin-top: 26px; }

          /* FAQ */
          .crm-page .faq7 { max-width: 100%; }
          .crm-page .fq {
            background: #fff;
            border-radius: 14px;
            padding: 0;
            margin-top: 12px;
            box-shadow: 4px 4px 0 var(--light-sage);
          }
          .crm-page .fq summary {
            cursor: pointer;
            font-weight: 700;
            padding: 18px 54px 18px 22px;
            list-style: none;
            position: relative;
            font-size: 1.05rem;
          }
          .crm-page .fq summary::-webkit-details-marker { display: none; }
          .crm-page .fq summary:after {
            content: "+";
            position: absolute;
            right: 22px;
            top: 50%;
            transform: translateY(-50%);
            font-size: 1.5rem;
            color: var(--coral);
            font-weight: 700;
          }
          .crm-page .fq[open] summary:after { content: "\\2212"; }
          .crm-page .fq p { margin: 0; padding: 0 22px 20px; color: #3d5262; }

          /* Enquiry */
          .crm-page .enq { background: var(--dark-sage); color: #f1f3ec; }
          .crm-page .enq h2 { color: #fff; }
          .crm-page .enq .sub { color: #cfd8cc; }
          .crm-page .enq .label { color: var(--butter); }
          .crm-page .cta-final { max-width: 720px; }
          .crm-page .cta-final .cta-row { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 24px; }

          /* Responsive */
          @media (max-width: 1000px) {
            .crm-page .hero-grid { grid-template-columns: 1fr; }
            .crm-page .sv7s { grid-template-columns: 1fr 1fr; }
            .crm-page .pl4s { grid-template-columns: 1fr; }
            .crm-page .in7s { grid-template-columns: 1fr 1fr; }
            .crm-page .how { grid-template-columns: 1fr 1fr; gap: 28px 10px; }
            .crm-page .how li:nth-child(2):after { display: none; }
            .crm-page .va-grid { grid-template-columns: 1fr; }
            .crm-page .guides { grid-template-columns: 1fr 1fr; }
            .crm-page .hero-visual { padding: 24px 6px; }
          }
          @media (max-width: 560px) {
            .crm-page { font-size: 16px; }
            .crm-page .sv7s,
            .crm-page .in7s,
            .crm-page .how,
            .crm-page .guides { grid-template-columns: 1fr; }
            .crm-page .other7 { padding: 22px; }
            .crm-page .how li:after { display: none !important; }
            .crm-page .mxv { padding: 20px 0; }
            .crm-page .mx { padding: 14px 12px; }
            .crm-page .mxh b { font-size: 0.5rem; }
            .crm-page .mxr span { font-size: 0.78rem; }
            .crm-page .va-chips { grid-template-columns: 1fr; }
          }
        ` }} />

        <div className="crm-page">
          {/* HERO */}
          <section className="hero" id="top">
            <div className="wrap hero-grid">
              <div className="hero-copy">
                <p className="label">Our services</p>
                <h1>
                  Bloomerang, Mindbody, Dubsado and HoneyBook <span className="u">Setup Services</span>
                </h1>
                <p className="lede">
                  Complete setup, data migration, fixes and cleanup, workflows and forms, team training and virtual assistants. All four platforms, one specialist team.
                </p>
                <div className="cta-row">
                  <Link href="/contact" className="btn">Discuss Your Project</Link>
                  <a href="#services" className="text-link">See what we do</a>
                </div>
                <p className="sm-print">Clients in the United States, Canada, the UK and more.</p>
              </div>
              <div className="hero-visual mxv" aria-hidden="true">
                <div className="mx">
                  <div className="mxh">
                    <span></span>
                    <b style={{ background: 'var(--sky)' }}>Bloomerang</b>
                    <b style={{ background: 'var(--coral)' }}>Mindbody</b>
                    <b style={{ background: 'var(--sage)' }}>Dubsado</b>
                    <b style={{ background: 'var(--butter)', color: 'var(--ink)' }}>HoneyBook</b>
                  </div>
                  {["Complete setup", "Migration", "Fixes and cleanup", "Workflows and forms", "Training", "Virtual assistants"].map((row) => (
                    <div className="mxr" key={row}>
                      <span>{row}</span>
                      <i style={{ background: 'var(--sky)' }} />
                      <i style={{ background: 'var(--coral)' }} />
                      <i style={{ background: 'var(--sage)' }} />
                      <i style={{ background: 'var(--butter)' }} />
                    </div>
                  ))}
                </div>
                <p className="hv-caption">Every service, on all four platforms</p>
              </div>
            </div>
          </section>

          {/* SERVICES */}
          <section className="tint2" id="services">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">What we do</p>
                <h2>Six services, built around your platform</h2>
                <p className="sub">Start with one, or combine them. A single workflow fix is a valid project.</p>
              </div>
              <ul className="sv7s">
                {services.map((s) => (
                  <li className="sv7" key={s.title} style={c(s.color)}>
                    <span className="cap-ico">{s.icon}</span>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                    <ul>
                      {s.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* PLATFORMS */}
          <section id="platforms">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">By platform</p>
                <h2>What we set up in each platform</h2>
              </div>
              <ul className="pl4s">
                {platforms.map((p) => (
                  <li className="pl4" key={p.title} style={c(p.color)}>
                    <h3>{p.title}</h3>
                    <p>{p.sub}</p>
                    <ul>
                      {p.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                    <Link href={p.href} className="go">Explore {p.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* INDUSTRIES */}
          <section className="tint2" id="industries">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">Who we work with</p>
                <h2>Businesses we set these platforms up for</h2>
              </div>
              <ul className="in7s">
                {industries.map((i) => (
                  <li className="in7" key={i.title} style={c(i.tagColor)}>
                    <span className="tag7">{i.tag}</span>
                    <h3>{i.title}</h3>
                    <p>{i.text}</p>
                    <Link href={i.href} className="go">{i.linkText}</Link>
                  </li>
                ))}
              </ul>
              <div className="other7">
                <div>
                  <h3>Another industry, or another system?</h3>
                  <p>If your business is not listed, or you use a different system, tell us about it. We are happy to discuss what you need and whether we can help.</p>
                </div>
                <Link href="/contact" className="btn">Discuss your industry or system</Link>
              </div>
            </div>
          </section>

          {/* HOW IT WORKS */}
          <section id="how">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">How it works</p>
                <h2>How a project runs</h2>
              </div>
              <ol className="how">
                <li><b>Discuss</b>Tell us what you need.</li>
                <li><b>Plan</b>We agree the scope and price.</li>
                <li><b>Build and test</b>We set it up and check every step.</li>
                <li><b>Hand over</b>Training, then support if you want it.</li>
              </ol>
              <div className="cta-row" style={{ marginTop: '34px' }}>
                <Link href="/contact" className="btn">Discuss Your Project</Link>
              </div>
            </div>
          </section>

          {/* VA BAND */}
          <section className="vaband" id="assistants">
            <div className="wrap va-grid">
              <div>
                <p className="label">Ongoing help</p>
                <h2>Virtual assistants who know your platform</h2>
                <p className="sub">
                  Need hands for the day-to-day work in Bloomerang, Mindbody, Dubsado or HoneyBook? Our virtual assistants work inside your account so your team does not have to.
                </p>
                <div className="cta-row">
                  <Link href="/contact" className="btn">Ask about a virtual assistant</Link>
                </div>
              </div>
              <ul className="va-chips">
                <li style={c('var(--sky)')}>Bloomerang</li>
                <li style={c('var(--coral)')}>Mindbody</li>
                <li style={c('var(--sage)')}>Dubsado</li>
                <li style={{ background: 'var(--butter)', color: 'var(--ink)', fontWeight: 800, borderRadius: '99px', padding: '14px 22px', textAlign: 'center', fontSize: '1.05rem', boxShadow: '4px 4px 0 rgba(0,0,0,.25)', listStyle: 'none' }}>HoneyBook</li>
              </ul>
            </div>
          </section>

          {/* COST */}
          <section id="cost">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">Cost</p>
                <h2>What shapes the price</h2>
                <p className="sub">
                  Price depends on the scope of your project. We share it once we know the scope. Your platform subscription is paid to the platform and is separate.
                </p>
              </div>
              <ul className="cchips">
                <li>Number of workflows</li>
                <li>Amount and condition of your data</li>
                <li>Forms and documents to build</li>
                <li>Tools to connect</li>
                <li>Training and support you want</li>
              </ul>
              <div className="cta-row" style={{ marginTop: '30px' }}>
                <Link href="/contact" className="btn">Get a quote for your project</Link>
              </div>
            </div>
          </section>

          {/* GUIDES */}
          <section className="tint2" id="guides">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">Resources</p>
                <h2>Guides and resources</h2>
              </div>
              <ul className="guides">
                {guides.map((g) => (
                  <li key={g.title}>
                    <Link
                      href={g.href}
                      className="guide"
                      style={{ ['--c' as string]: g.tagColor }}
                    >
                      <span className="tag">{g.tag}</span>
                      <h3>{g.title}</h3>
                      <p>{g.text}</p>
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

          {/* FAQ */}
          <section className="tint2" id="faq">
            <div className="wrap faq7">
              <div className="sec-head">
                <p className="label">FAQ</p>
                <h2>Service questions, answered</h2>
              </div>
              {faqs.map((f) => (
                <details className="fq" key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          {/* ENQUIRY */}
          <section className="enq" id="enquiry">
            <div className="wrap cta-final">
              <p className="label">Discuss your project</p>
              <h2>Let&apos;s Get Your Platform Working Better.</h2>
              <p className="sub">
                Whether you are setting up Bloomerang, Mindbody, Dubsado or HoneyBook, or fixing an account that has drifted, let&apos;s discuss your project.
              </p>
              <div className="cta-row">
                <Link href="/contact" className="btn">Discuss Your Project</Link>
                <Link href="/book" className="btn btn-light">Book a Discovery Call</Link>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}