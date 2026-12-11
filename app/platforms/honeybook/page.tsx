import React from 'react';
import Link from 'next/link';
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from '@/content/share-image';

export const metadata: Metadata = {
  title: "HoneyBook Setup Service | Done-for-You Specialist | Sage Kite",
  description: "HoneyBook setup service for photographers and service businesses: lead forms, Smart Files, contracts, payments and automations, tested and handed over.",
  keywords: ["HoneyBook Setup Services", "HoneyBook Implementation Services", "HoneyBook CRM Setup", "HoneyBook Specialist", "HoneyBook Workflow Automation", "HoneyBook Client Onboarding", "HoneyBook Smart Files Setup", "HoneyBook Account Setup"],
  alternates: {
    canonical: "https://www.sagekite.com/platforms/honeybook",
  },
  openGraph: {
    type: "website",
    siteName: "Sage Kite",
    url: "https://www.sagekite.com/platforms/honeybook",
    title: "HoneyBook Setup Service | Done-for-You Specialist | Sage Kite",
    description: "HoneyBook setup service for photographers and service businesses: lead forms, Smart Files, contracts, payments and automations, tested and handed over.",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "HoneyBook Setup Service | Done-for-You Specialist | Sage Kite",
    description: "HoneyBook setup service for photographers and service businesses: lead forms, Smart Files, contracts, payments and automations, tested and handed over.",
    images: DEFAULT_TWITTER_IMAGES,
  },
};

export default function HoneyBookPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.sagekite.com/#organization",
        "name": "Sage Kite",
        "url": "https://www.sagekite.com/"
      },
      {
        "@type": "WebPage",
        "@id": "https://www.sagekite.com/platforms/honeybook/#webpage",
        "url": "https://www.sagekite.com/platforms/honeybook",
        "name": "HoneyBook setup and implementation services | Sage Kite",
        "description": "Sage Kite configures HoneyBook around your client process: lead capture, Smart Files, contracts, payments, scheduling and automated workflows, tested and handed over.",
        "isPartOf": { "@id": "https://www.sagekite.com/#website" },
        "about": { "@id": "https://www.sagekite.com/platforms/honeybook/#service" },
        "breadcrumb": { "@id": "https://www.sagekite.com/platforms/honeybook/#breadcrumb" },
        "inLanguage": "en"
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.sagekite.com/platforms/honeybook/#breadcrumb",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.sagekite.com/" },
          { "@type": "ListItem", "position": 2, "name": "Platforms", "item": "https://www.sagekite.com/platforms" },
          { "@type": "ListItem", "position": 3, "name": "HoneyBook" }
        ]
      },
      {
        "@type": "Service",
        "@id": "https://www.sagekite.com/platforms/honeybook/#service",
        "name": "HoneyBook setup and implementation services",
        "serviceType": "HoneyBook setup and implementation",
        "description": "Clientflow mapping, HoneyBook account configuration, lead capture forms, Smart Files, proposals and contracts, invoicing and payments, scheduling, questionnaires and templates, workflow automation, testing, team training and handover.",
        "provider": { "@id": "https://www.sagekite.com/#organization" },
        "areaServed": [
          { "@type": "Country", "name": "United States" },
          { "@type": "Country", "name": "Canada" },
          { "@type": "Country", "name": "United Kingdom" },
          { "@type": "Country", "name": "Australia" }
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "What we implement in HoneyBook",
          "itemListElement": [
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Account setup" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Lead capture" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Smart Files and proposals" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Contracts" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Invoicing and payments" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Scheduling" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Questionnaires and templates" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Workflows and automation" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Testing and handover" } }
          ]
        }
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.sagekite.com/platforms/honeybook/#faq",
        "isPartOf": { "@id": "https://www.sagekite.com/#website" },
        "about": { "@id": "https://www.sagekite.com/platforms/honeybook/#service" },
        "inLanguage": "en",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What are HoneyBook setup services?",
            "acceptedAnswer": { "@type": "Answer", "text": "HoneyBook setup services configure your account around your client process: lead forms, Smart Files, contracts, payments, scheduling and automations. We map the process first and test the build before handover." }
          },
          {
            "@type": "Question",
            "name": "What does a HoneyBook specialist do?",
            "acceptedAnswer": { "@type": "Answer", "text": "A HoneyBook specialist designs how your clientflow should run, configures the account to match and builds the automations. The design is the valuable part, because HoneyBook will only follow the rules someone sets." }
          },
          {
            "@type": "Question",
            "name": "Is it worth paying for HoneyBook setup?",
            "acceptedAnswer": { "@type": "Answer", "text": "It is worth it when your process is complex, several people use the account, your time is better spent on clients, or an account you built yourself has become unreliable. If you only need existing documents turned into templates, HoneyBook's free file setup may be enough." }
          },
          {
            "@type": "Question",
            "name": "How much does a HoneyBook setup service cost?",
            "acceptedAnswer": { "@type": "Answer", "text": "It depends on the scope: how many services, Smart Files, automations and integrations, and whether there is an existing account or a migration to handle. We share the price once the scope is known. Your HoneyBook membership is separate." }
          },
          {
            "@type": "Question",
            "name": "Doesn't HoneyBook set up my files for free?",
            "acceptedAnswer": { "@type": "Answer", "text": "HoneyBook offers a free file setup service that turns your existing contracts, questionnaires and pricing lists into templates. Email templates and transferring clients are not included. We help with the rest: process design, automations, scheduling, emails and testing." }
          },
          {
            "@type": "Question",
            "name": "Can Sage Kite set up HoneyBook from scratch?",
            "acceptedAnswer": { "@type": "Answer", "text": "Yes. We start by mapping your clientflow and finish with tested sample journeys, then train your team." }
          },
          {
            "@type": "Question",
            "name": "Can you fix an existing HoneyBook account?",
            "acceptedAnswer": { "@type": "Answer", "text": "Yes. We audit the account, remove unused content, correct triggers and rebuild what is not working." }
          },
          {
            "@type": "Question",
            "name": "Can you build automations?",
            "acceptedAnswer": { "@type": "Answer", "text": "Yes, with triggers and conditions tested along each path. Automations and the scheduler depend on your HoneyBook plan, which we check before we design anything." }
          },
          {
            "@type": "Question",
            "name": "Can you configure Smart Files, proposals and contracts?",
            "acceptedAnswer": { "@type": "Answer", "text": "Yes, connected so a client can move from choosing services to signing and paying in one flow." }
          },
          {
            "@type": "Question",
            "name": "Can you set up invoices, payments and the scheduler?",
            "acceptedAnswer": { "@type": "Answer", "text": "Yes. What is available depends on your HoneyBook plan, and we confirm it in discovery." }
          },
          {
            "@type": "Question",
            "name": "Which parts stay manual?",
            "acceptedAnswer": { "@type": "Answer", "text": "Consultations, delivery and difficult conversations stay with you. We automate the predictable steps." }
          },
          {
            "@type": "Question",
            "name": "Can you move us to HoneyBook from another tool?",
            "acceptedAnswer": { "@type": "Answer", "text": "Sometimes. Contacts can often be imported, while templates are usually rebuilt. We confirm what is possible in discovery and check the records afterwards." }
          },
          {
            "@type": "Question",
            "name": "Do you set up HoneyBook for photographers?",
            "acceptedAnswer": { "@type": "Answer", "text": "Yes. We build inquiry forms by session type, package Smart Files, scheduling and follow-up for photographers and other creative businesses." }
          },
          {
            "@type": "Question",
            "name": "Is HoneyBook available in my country?",
            "acceptedAnswer": { "@type": "Answer", "text": "HoneyBook is available in the United States, Canada, the UK and Australia. We can help you choose a platform if it is not available where you are." }
          },
          {
            "@type": "Question",
            "name": "Will my team be trained, and what happens after setup?",
            "acceptedAnswer": { "@type": "Answer", "text": "Yes. Handover includes training and written documentation, and you own the account. We can stay on to support changes if you want that." }
          }
        ]
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />

      <main id="main">
        <style dangerouslySetInnerHTML={{ __html: `
          .honeybook-page {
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
          .honeybook-page * { box-sizing: border-box; }
          .honeybook-page h1,
          .honeybook-page h2,
          .honeybook-page h3 {
            line-height: 1.08;
            letter-spacing: -0.02em;
            margin: 0;
            font-weight: 800;
          }
          .honeybook-page h2 { font-size: clamp(1.9rem, 3.6vw, 3rem); max-width: 17em; }
          .honeybook-page h3 { font-size: 1.25rem; letter-spacing: -0.01em; }
          .honeybook-page p { margin: 0; }
          .honeybook-page .wrap { width: min(1120px, 100% - 48px); margin-inline: auto; }
          .honeybook-page .label {
            font-size: 0.82rem;
            font-weight: 700;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            color: var(--sage);
            margin-bottom: 14px;
          }
          .honeybook-page .sub {
            font-size: 1.1rem;
            color: #3d5262;
            max-width: 40em;
            margin-top: 18px;
          }
          .honeybook-page section { padding: clamp(64px, 9vw, 112px) 0; }
          .honeybook-page .btn {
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
          .honeybook-page .btn:hover { transform: translateY(-2px); }
          .honeybook-page .btn-light {
            background: transparent;
            color: #fff;
            border: 2px solid rgba(255, 255, 255, 0.7);
            box-shadow: none;
          }
          .honeybook-page .btn-light:hover { background: rgba(255, 255, 255, 0.12); }
          .honeybook-page .text-link {
            font-weight: 700;
            text-decoration: underline;
            text-decoration-thickness: 2px;
            text-underline-offset: 5px;
            color: var(--ink);
          }
          .honeybook-page .cta-row {
            display: flex;
            flex-wrap: wrap;
            gap: 14px 26px;
            align-items: center;
            margin-top: 30px;
          }
          .honeybook-page .sec-head { max-width: 46em; }
          .honeybook-page .sec-head .sub { margin-top: 14px; }

          /* Hero */
          .honeybook-page .hero { padding: clamp(48px, 7vw, 96px) 0 clamp(56px, 8vw, 104px); position: relative; overflow: hidden; }
          .honeybook-page .hero-grid {
            display: grid;
            grid-template-columns: 1.05fr 0.95fr;
            gap: clamp(32px, 5vw, 72px);
            align-items: center;
          }
          .honeybook-page .hero h1 { font-size: clamp(2.1rem, 4.2vw, 3.4rem); margin-bottom: 22px; }
          .honeybook-page .hero .lede { font-size: 1.08rem; color: #3d5262; max-width: 34em; }
          .honeybook-page .sm-print { font-size: 0.85rem; color: #4b6173; margin-top: 22px; }
          .honeybook-page .hero-visual {
            position: relative;
            background: var(--pale-sage);
            padding: 34px 28px 48px;
            clip-path: polygon(0 0, 88% 0, 100% 12%, 100% 100%, 0 100%);
          }
          .honeybook-page .ui {
            background: #fff;
            border-radius: 10px;
            padding: 16px 18px;
            box-shadow: 6px 6px 0 var(--light-sage);
            font-size: 0.85rem;
          }
          .honeybook-page .ui-title { display: flex; justify-content: space-between; font-weight: 700; margin-bottom: 12px; }
          .honeybook-page .hv-pipeline { width: 84%; }
          .honeybook-page .hv-flow { width: 72%; margin: -18px 0 0 auto; position: relative; }
          .honeybook-page .hv-revenue { width: 58%; margin-top: 16px; position: relative; }
          .honeybook-page .bar-row { display: grid; grid-template-columns: 92px 1fr 30px; gap: 10px; align-items: center; margin: 8px 0; }
          .honeybook-page .track-bar { height: 8px; background: #ecefe9; border-radius: 6px; overflow: hidden; }
          .honeybook-page .fill { display: block; height: 100%; width: var(--w); background: var(--sage); border-radius: 6px; }
          .honeybook-page .bar-row.won .fill { background: var(--coral); }
          .honeybook-page .flow-list { list-style: none; margin: 0; padding: 0; }
          .honeybook-page .flow-list li { display: flex; align-items: center; gap: 10px; padding: 5px 0; position: relative; }
          .honeybook-page .flow-list li + li:before {
            content: "";
            position: absolute;
            left: 4px;
            top: -9px;
            height: 14px;
            border-left: 2px solid var(--light-sage);
          }
          .honeybook-page .dot { width: 10px; height: 10px; border-radius: 50%; background: var(--sky); flex: none; }
          .honeybook-page .hv-caption { position: absolute; right: 24px; bottom: 12px; font-size: 0.72rem; color: var(--sage); }

          /* Tint section */
          .honeybook-page .tint2 { background: var(--pale-sage); }

          /* Scope list */
          .honeybook-page .scope {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 18px;
            margin-top: 36px;
            list-style: none;
            padding: 0;
          }
          .honeybook-page .scope li {
            background: #fff;
            border-radius: 14px;
            padding: 20px 20px 22px;
            border-left: 6px solid var(--sage);
            box-shadow: 4px 4px 0 var(--light-sage);
          }
          .honeybook-page .scope li:nth-child(3n+2) { border-left-color: var(--coral); }
          .honeybook-page .scope li:nth-child(3n) { border-left-color: var(--sky); }
          .honeybook-page .scope h3 { font-size: 1.02rem; margin-bottom: 6px; }
          .honeybook-page .scope p { font-size: 0.92rem; color: #3d5262; }
          .honeybook-page .cost-note {
            margin-top: 24px;
            max-width: 52em;
            font-size: 0.97rem;
            color: #3d5262;
          }
          .honeybook-page .cost-note a { font-weight: 700; }

          /* Fit2 */
          .honeybook-page .fit2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 34px; }
          .honeybook-page .fit2 > div {
            background: #fff;
            border-radius: 14px;
            padding: 22px 24px;
            box-shadow: 4px 4px 0 var(--light-sage);
          }
          .honeybook-page .fit2 h3 { font-size: 1.02rem; margin-bottom: 8px; }
          .honeybook-page .fit2 p { font-size: 0.94rem; color: #3d5262; }

          /* wy3 */
          .honeybook-page .wy3 {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 20px;
            margin-top: 40px;
            list-style: none;
            padding: 0;
          }
          .honeybook-page .wy3 .s {
            background: #fff;
            border-radius: 16px;
            padding: 26px 24px 28px;
            border-top: 6px solid var(--c);
            box-shadow: 5px 5px 0 var(--light-sage);
          }
          .honeybook-page .s-ico {
            width: 54px;
            height: 54px;
            border-radius: 14px;
            background: var(--c);
            color: #fff;
            display: grid;
            place-items: center;
            margin-bottom: 16px;
          }
          .honeybook-page .s.dk .s-ico { color: var(--ink); }
          .honeybook-page .wy3 .s h3 { margin: 2px 0 10px; }
          .honeybook-page .wy3 .s p { color: #3d5262; font-size: 0.96rem; }
          .honeybook-page .wy3 .choose {
            margin-top: 14px;
            padding-top: 14px;
            border-top: 1px solid var(--light-sage);
            font-size: 0.92rem;
          }
          .honeybook-page .wy3 .choose b { color: var(--dark-sage); }

          /* Process */
          .honeybook-page .proc {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 28px 24px;
            margin-top: 40px;
            list-style: none;
            padding: 0;
            counter-reset: p;
          }
          .honeybook-page .proc li {
            position: relative;
            padding-left: 52px;
            font-size: 0.95rem;
            color: #3d5262;
          }
          .honeybook-page .proc li:before {
            counter-increment: p;
            content: counter(p);
            position: absolute;
            left: 0;
            top: 0;
            width: 38px;
            height: 38px;
            border-radius: 50%;
            background: var(--ink);
            color: #fff;
            font-weight: 800;
            display: grid;
            place-items: center;
          }
          .honeybook-page .proc li b { display: block; color: var(--ink); font-size: 1.05rem; margin-bottom: 2px; }
          .honeybook-page .need2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 40px; }
          .honeybook-page .need2 div { background: var(--pale-sage); border-radius: 14px; padding: 22px 24px; }
          .honeybook-page .tint2 .need2 div { background: #fff; }
          .honeybook-page .need2 h3 { font-size: 1rem; margin-bottom: 8px; }
          .honeybook-page .need2 p { font-size: 0.94rem; color: #3d5262; }

          /* Sample tag */
          .honeybook-page .sample-tag {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            background: var(--butter);
            color: var(--ink);
            font-weight: 700;
            font-size: 0.8rem;
            padding: 6px 12px;
            border-radius: 999px;
            margin-bottom: 16px;
          }

          /* Walkthrough */
          .honeybook-page .walk {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 34px;
            margin-top: 40px;
            list-style: none;
            padding: 0;
          }
          .honeybook-page .walk .pstep {
            position: relative;
            background: #fff;
            border-radius: 14px;
            padding: 44px 18px 22px;
            border-top: 6px solid var(--sky);
            box-shadow: 5px 5px 0 var(--light-sage);
            font-size: 0.84rem;
          }
          .honeybook-page .walk .pstep:nth-child(2) { border-top-color: var(--sage); }
          .honeybook-page .walk .pstep:nth-child(3) { border-top-color: var(--coral); }
          .honeybook-page .walk .pstep:nth-child(4) { border-top-color: var(--butter); }
          .honeybook-page .walk .num {
            position: absolute;
            top: -20px;
            left: 14px;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background: var(--sky);
            color: #fff;
            font-weight: 800;
            display: grid;
            place-items: center;
            border: 3px solid var(--warm-white);
          }
          .honeybook-page .walk .pstep:nth-child(2) .num { background: var(--sage); }
          .honeybook-page .walk .pstep:nth-child(3) .num { background: var(--coral); }
          .honeybook-page .walk .pstep:nth-child(4) .num { background: var(--butter); color: var(--ink); }
          .honeybook-page .walk .pstep:not(:last-child):after {
            content: "";
            position: absolute;
            right: -24px;
            top: 50%;
            width: 14px;
            height: 14px;
            border-top: 3px solid var(--ink);
            border-right: 3px solid var(--ink);
            transform: translateY(-50%) rotate(45deg);
          }
          .honeybook-page .walk .pstep h3 { font-size: 1.02rem; margin-bottom: 6px; }
          .honeybook-page .walk .pstep p { font-size: 0.9rem; color: #3d5262; }
          .honeybook-page .proof-note {
            font-size: 0.88rem;
            color: #4b6173;
            margin-top: 26px;
            max-width: 52em;
          }

          /* Costs */
          .honeybook-page .costs {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 14px 28px;
            margin-top: 34px;
            list-style: none;
            padding: 0;
          }
          .honeybook-page .costs li {
            padding: 14px 0 14px 18px;
            border-left: 5px solid var(--butter);
            font-size: 0.95rem;
            color: #3d5262;
          }
          .honeybook-page .costs li b { display: block; color: var(--ink); }

          /* FAQs */
          .honeybook-page .faqs {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 18px 36px;
            margin-top: 36px;
          }
          .honeybook-page .faqs .faq-item {
            background: #fff;
            border-radius: 14px;
            padding: 22px 24px;
            box-shadow: 4px 4px 0 var(--light-sage);
          }
          .honeybook-page .faq-item h3 { font-size: 1.08rem; margin-bottom: 8px; }
          .honeybook-page .faq-item p { font-size: 0.96rem; color: #3d5262; }
          .honeybook-page .faq-item a { font-weight: 700; }

          /* Related */
          .honeybook-page .rel {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 18px;
            margin-top: 30px;
            list-style: none;
            padding: 0;
          }
          .honeybook-page .rel a {
            display: block;
            background: #fff;
            border-radius: 14px;
            padding: 18px 20px;
            box-shadow: 4px 4px 0 var(--light-sage);
            text-decoration: none;
            color: var(--ink);
            font-weight: 700;
            border-left: 6px solid var(--coral);
          }
          .honeybook-page .rel a span {
            display: block;
            font-weight: 400;
            font-size: 0.9rem;
            color: #3d5262;
            margin-top: 4px;
          }

          /* Enquiry */
          .honeybook-page .enq { background: var(--dark-sage); color: #f1f3ec; }
          .honeybook-page .enq h2 { color: #fff; }
          .honeybook-page .enq .sub { color: #cfd8cc; }
          .honeybook-page .enq .label { color: var(--butter); }
          .honeybook-page .cta-final { max-width: 720px; }
          .honeybook-page .cta-final .cta-row { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 24px; }

          /* Responsive */
          @media (max-width: 1000px) {
            .honeybook-page .hero-grid { grid-template-columns: 1fr; }
            .honeybook-page .scope { grid-template-columns: 1fr 1fr; }
            .honeybook-page .wy3 { grid-template-columns: 1fr; }
            .honeybook-page .proc { grid-template-columns: 1fr 1fr; }
            .honeybook-page .need2 { grid-template-columns: 1fr; }
            .honeybook-page .walk { grid-template-columns: 1fr 1fr; gap: 34px 26px; }
            .honeybook-page .walk .pstep:nth-child(2):after { display: none; }
            .honeybook-page .costs { grid-template-columns: 1fr; }
            .honeybook-page .faqs { grid-template-columns: 1fr; }
            .honeybook-page .rel { grid-template-columns: 1fr; }
          }
          @media (max-width: 680px) {
            .honeybook-page .scope { grid-template-columns: 1fr; }
            .honeybook-page .fit2 { grid-template-columns: 1fr; }
            .honeybook-page .walk { grid-template-columns: 1fr; }
            .honeybook-page .walk .pstep:after { display: none !important; }
            .honeybook-page .proc { grid-template-columns: 1fr; }
          }
          @media (max-width: 560px) {
            .honeybook-page { font-size: 16px; }
            .honeybook-page .hero-visual { padding: 24px 16px 40px; }
            .honeybook-page .hv-pipeline { width: 100%; }
            .honeybook-page .hv-flow { width: 92%; }
            .honeybook-page .hv-revenue { width: 80%; }
            .honeybook-page .bar-row { grid-template-columns: 78px 1fr 24px; }
          }
        ` }} />

        <div className="honeybook-page">
          {/* HERO */}
          <section className="hero">
            <div className="wrap hero-grid">
              <div className="hero-copy">
                <p className="label">HoneyBook setup service &middot; done-for-you specialist</p>
                <h1>HoneyBook setup and implementation services</h1>
                <p className="lede">
                  Sage Kite is a HoneyBook specialist for photographers, wedding and event professionals, designers, coaches and other service and creative businesses. We set up HoneyBook for you, fix accounts that have grown messy and move you across from another tool. Lead forms, Smart Files, contracts, payments, scheduling and automations are built around how you book clients, then tested and handed over.
                </p>
                <div className="cta-row">
                  <Link href="/contact" className="btn">Discuss your project</Link>
                  <a href="#what-we-build" className="text-link">See what&apos;s included</a>
                </div>
                <p className="sm-print">For service and creative businesses in the United States, Canada, the UK and other countries where HoneyBook is available.</p>
              </div>
              <div className="hero-visual" aria-hidden="true">
                <div className="ui hv-pipeline">
                  <div className="ui-title">Booking flow <b>Example</b></div>
                  <div className="bar-row"><span>Inquiry</span><div className="track-bar"><span className="fill" style={{ ['--w' as string]: '88%' }} /></div><b>01</b></div>
                  <div className="bar-row"><span>Smart File</span><div className="track-bar"><span className="fill" style={{ ['--w' as string]: '68%' }} /></div><b>02</b></div>
                  <div className="bar-row"><span>Signed</span><div className="track-bar"><span className="fill" style={{ ['--w' as string]: '50%' }} /></div><b>03</b></div>
                  <div className="bar-row won"><span>Paid</span><div className="track-bar"><span className="fill" style={{ ['--w' as string]: '34%' }} /></div><b>04</b></div>
                </div>
                <div className="ui hv-flow">
                  <div className="ui-title">Automation <b>Example</b></div>
                  <ul className="flow-list">
                    <li><span className="dot" />Inquiry form submitted</li>
                    <li><span className="dot" />Project created in the pipeline</li>
                    <li><span className="dot" />Smart File sent</li>
                    <li><span className="dot" />Retainer invoice issued</li>
                    <li><span className="dot" style={{ background: 'var(--coral)' }} />Questionnaire sent</li>
                  </ul>
                </div>
                <div className="ui hv-revenue">
                  <div className="ui-title">Bookings <b>Example</b></div>
                  <svg viewBox="0 0 160 60" width="100%" height="70" preserveAspectRatio="none">
                    <polyline points="2,52 24,44 46,47 70,33 94,27 118,19 158,6" fill="none" stroke="var(--coral)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <p className="hv-caption">Illustrative interface. Sample data.</p>
              </div>
            </div>
          </section>

          {/* PROBLEMS */}
          <section className="tint2" id="problems">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">Problems we solve</p>
                <h2>When your client process runs on memory, inboxes and manual follow-up</h2>
                <p className="sub">
                  Most businesses that hire a HoneyBook specialist already have the account. What is missing is the setup: a booking journey that is mapped, built and tested, so HoneyBook handles the routine steps and you handle the clients.
                </p>
              </div>
              <ul className="scope">
                <li><h3>Follow-up depends on memory</h3><p>Leads go quiet because nobody remembers to reply or send the next step.</p></li>
                <li><h3>Steps scattered across tools</h3><p>Forms, contracts, invoices and messages live in different places.</p></li>
                <li><h3>Inconsistent onboarding</h3><p>Each client gets a different experience depending on who handles them.</p></li>
                <li><h3>Most of HoneyBook goes unused</h3><p>You pay for tools you never set up, such as automations or the scheduler.</p></li>
                <li><h3>Workflows that do not match real work</h3><p>Templates were copied from elsewhere and never fitted to how you book.</p></li>
                <li><h3>One person knows the account</h3><p>Only one person understands the setup and nothing is documented.</p></li>
              </ul>
            </div>
          </section>

          {/* WHAT WE BUILD */}
          <section id="what-we-build">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">What setup covers</p>
                <h2>HoneyBook setup service: what we build</h2>
                <p className="sub">
                  Our HoneyBook setup service covers the parts of HoneyBook that take an inquiry through to a signed, paid and onboarded client. The exact scope depends on your business and what is already in the account, and we agree it with you before work starts.
                </p>
              </div>
              <ul className="scope">
                <li><h3>Account setup</h3><p>Branding, settings, email and calendar connections, and pipeline stages.</p></li>
                <li><h3>Lead capture</h3><p>Website forms that route each inquiry into a project and workflow.</p></li>
                <li><h3>Smart Files and proposals</h3><p>Interactive files where clients choose services, sign and pay.</p></li>
                <li><h3>Contracts</h3><p>Templates with e-signature, linked to the proposal.</p></li>
                <li><h3>Invoicing and payments</h3><p>Invoice templates, payment schedules, reminders and late fees.</p></li>
                <li><h3>Scheduling</h3><p>Session types linked to your calendar, with confirmations and reminders.</p></li>
                <li><h3>Questionnaires and templates</h3><p>Client questionnaires, saved emails and client-facing content.</p></li>
                <li><h3>Automations and workflows</h3><p>Triggers and conditions that send files and emails, create tasks and move projects between stages.</p></li>
                <li><h3>Testing and handover</h3><p>End-to-end test journeys, fixes, team training and written documentation.</p></li>
              </ul>
              <p className="cost-note">
                Some HoneyBook tools, such as the scheduler and automations, depend on your HoneyBook plan. We check your plan before we design anything and tell you if a feature needs a different one.
              </p>
            </div>
          </section>

          {/* FREE VS DONE FOR YOU */}
          <section className="tint2" id="free-vs-done-for-you">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">Free file setup</p>
                <h2>HoneyBook&apos;s free file setup vs a done-for-you setup</h2>
                <p className="sub">
                  HoneyBook includes a free file setup service for members. It turns your existing contracts, questionnaires and pricing lists into ready-to-use templates. It does not include email templates or transferring clients, and you add your own brand colours and imagery. If that is all you need, start there. A done-for-you setup covers what comes next: the process, automations, scheduler, emails and testing.
                </p>
              </div>
              <div className="fit2">
                <div>
                  <h3>HoneyBook&apos;s free file setup</h3>
                  <p>Converts files you already have into HoneyBook templates, at no extra cost with your subscription. Email templates and client transfer are not part of it.</p>
                </div>
                <div>
                  <h3>Done-for-you setup with Sage Kite</h3>
                  <p>We design the client journey, build the forms, Smart Files, emails and automations, set up scheduling and payments, test the whole flow as a client would and train your team.</p>
                </div>
              </div>
            </div>
          </section>

          {/* NEW / FIX / MIGRATE */}
          <section id="new-fix-migrate">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">Where to start</p>
                <h2>New HoneyBook setup, fixing an account, or moving to HoneyBook</h2>
                <p className="sub">
                  Most businesses start in one of three places: a new account, an existing account that has drifted from how you work, or a move from another tool. A single broken automation is a valid project.
                </p>
              </div>
              <ul className="wy3">
                <li className="s dk" style={{ ['--c' as string]: 'var(--butter)' }}>
                  <div className="s-ico">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 3v4M12 17v4M3 12h4M17 12h4" /><circle cx="12" cy="12" r="4" />
                    </svg>
                  </div>
                  <h3>New HoneyBook setup</h3>
                  <p>We map your clientflow, build the content and templates, configure the account and automations, test them and train your team.</p>
                  <p className="choose"><b>Choose this if</b> you have chosen HoneyBook and want it built properly from the start.</p>
                </li>
                <li className="s" style={{ ['--c' as string]: 'var(--coral)' }}>
                  <div className="s-ico">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14.7 6.3a4 4 0 0 0 5 5L11 20a2.1 2.1 0 0 1-3-3l8.7-8.7z" transform="translate(-1 0)" /><path d="m5 5 3 3" />
                    </svg>
                  </div>
                  <h3>Existing account audit and optimisation</h3>
                  <p>We review what exists, fix the drift between your setup and your process, remove duplicates, correct triggers and add useful features you are not using.</p>
                  <p className="choose"><b>Choose this if</b> your account works but is cluttered, outdated or unreliable.</p>
                </li>
                <li className="s" style={{ ['--c' as string]: 'var(--sky)' }}>
                  <div className="s-ico">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3 12a9 9 0 0 1 18 0" /><rect x="3" y="12" width="4" height="7" rx="1.5" /><rect x="17" y="12" width="4" height="7" rx="1.5" /><path d="M21 19a3 3 0 0 1-3 3h-3" />
                    </svg>
                  </div>
                  <h3>Moving to HoneyBook from another tool</h3>
                  <p>Contacts can often be imported, while templates are usually rebuilt in HoneyBook. We confirm what can come across in discovery and check the records afterwards.</p>
                  <p className="choose"><b>Choose this if</b> you are switching to HoneyBook and want the move planned, not improvised.</p>
                </li>
              </ul>
            </div>
          </section>

          {/* PHOTOGRAPHERS */}
          <section className="tint2" id="photographers">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">Photographers and creatives</p>
                <h2>HoneyBook setup for photographers and creative businesses</h2>
                <p className="sub">
                  Photographers and other creative businesses sell sessions, packages and retainers, so their HoneyBook setup centres on booking quickly and keeping clients informed. We configure the inquiry-to-booking journey around your shoot types and services.
                </p>
              </div>
              <ul className="scope">
                <li><h3>Inquiry forms by session type</h3><p>Weddings, portraits, events or brand work each get the right questions and next step.</p></li>
                <li><h3>Packages and retainers</h3><p>A Smart File where clients choose a package, sign the contract and pay the retainer.</p></li>
                <li><h3>Consultation and session scheduling</h3><p>Booking sessions linked to your calendar, with confirmations and reminders, where your plan includes the scheduler.</p></li>
                <li><h3>Questionnaires and client guides</h3><p>Pre-session questionnaires and welcome guides sent at the right moment.</p></li>
                <li><h3>Follow-up automations</h3><p>Reminders, thank-you messages and review requests that go out without you.</p></li>
                <li><h3>Wedding, event and design businesses</h3><p>The same approach for planners, designers and other creative businesses with several services.</p></li>
              </ul>
              <p className="cost-note">
                For a step-by-step look at the day-to-day, read <a href="https://www.sagekite.com/blog/how-can-photographers-manage-bookings-and-client-follow-ups-with-honeybook">how photographers manage bookings and follow-ups with HoneyBook</a>.
              </p>
            </div>
          </section>

          {/* PROCESS */}
          <section id="process">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">Process</p>
                <h2>How a HoneyBook implementation runs</h2>
                <p className="sub">
                  A HoneyBook implementation runs in seven steps, from the first conversation to ongoing support. We agree the scope in writing before any build starts, and the timeline depends on the size of the project.
                </p>
              </div>
              <ol className="proc">
                <li><b>Discovery</b>We learn how clients find and book you and where the process breaks.</li>
                <li><b>Process mapping</b>We map the clientflow from inquiry to delivery and decide what to automate.</li>
                <li><b>Build</b>We configure the account, forms, Smart Files, contracts, invoices and scheduler.</li>
                <li><b>Automate</b>We build automations for the predictable steps. Judgement-heavy conversations stay with you.</li>
                <li><b>Test</b>We run sample client journeys end to end and fix what we find.</li>
                <li><b>Handover</b>Your team is trained and you receive written documentation of the build.</li>
                <li><b>Ongoing support</b>Help with changes and questions after launch, if you want it.</li>
              </ol>
              <div className="need2">
                <div>
                  <h3>What we need from you</h3>
                  <p>Your services and pricing, contract terms, brand voice, how you want clients handled at each stage and time to review test journeys.</p>
                </div>
                <div>
                  <h3>What you receive</h3>
                  <p>A configured account, a documented client journey, forms and saved emails, Smart File and contract templates, invoice and scheduler setup, tested automations and team training.</p>
                </div>
              </div>
            </div>
          </section>

          {/* PROOF / WALKTHROUGH */}
          <section className="tint2" id="proof">
            <div className="wrap">
              <div className="sec-head">
                <span className="sample-tag">Sample walkthrough &middot; sample data, not a client project</span>
                <h2>A sample HoneyBook workflow: lead form to payment</h2>
                <p className="sub">This is the kind of journey we build and test. The records below are made up.</p>
              </div>
              <ol className="walk">
                <li className="pstep"><span className="num">1</span><h3>Lead form submitted</h3><p><i>Sample Client</i> sends an inquiry and a project appears in the pipeline.</p></li>
                <li className="pstep"><span className="num">2</span><h3>Smart File sent</h3><p>A Smart File with services, contract and invoice goes to the client.</p></li>
                <li className="pstep"><span className="num">3</span><h3>Contract signed</h3><p>The client signs and the project moves to the next stage.</p></li>
                <li className="pstep"><span className="num">4</span><h3>Payment received</h3><p>The retainer is paid and the onboarding questionnaire is sent.</p></li>
              </ol>
              <p className="proof-note">This illustrates how we test a workflow. It is not the result of a client project.</p>
              <div className="cta-row">
                <Link href="/contact" className="btn">Discuss your project</Link>
              </div>
            </div>
          </section>

          {/* SPECIALIST */}
          <section id="specialist">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">Specialist help</p>
                <h2>Why hire a HoneyBook specialist?</h2>
                <p className="sub">
                  A HoneyBook specialist designs the client process before building it. HoneyBook runs whatever you set up, so the value is in deciding what to build, how it should behave and when it should stay manual. It is worth paying for when your process is complex, your time is tight, or an account you built yourself has become unreliable.
                </p>
              </div>
              <ul className="scope">
                <li><h3>Process design first</h3><p>The clientflow is mapped before any setting is changed.</p></li>
                <li><h3>Fewer configuration mistakes</h3><p>Triggers and conditions are planned, not discovered by clients.</p></li>
                <li><h3>Tested before clients see it</h3><p>Journeys are run as a client would see them.</p></li>
                <li><h3>Less manual admin</h3><p>Predictable steps run on their own.</p></li>
                <li><h3>A clear handover</h3><p>Documentation and training so you can run it.</p></li>
                <li><h3>Support after launch</h3><p>Help with changes as the business evolves, if you want it.</p></li>
              </ul>
            </div>
          </section>

          {/* COST */}
          <section className="tint2" id="cost">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">Cost</p>
                <h2>What affects the cost of a HoneyBook setup service</h2>
                <p className="sub">
                  The price depends on the scope of the project, and we share it once the scope is known. These are the main factors.
                </p>
              </div>
              <ul className="costs">
                <li><b>Services and packages</b>How many offers, packages and session types need building.</li>
                <li><b>Files, forms and templates</b>The number of Smart Files, contracts, questionnaires and saved emails.</li>
                <li><b>Automations</b>How many journeys are automated and how many exceptions they handle.</li>
                <li><b>Integrations and plan</b>Calendar, email and accounting connections, and what your HoneyBook plan includes.</li>
                <li><b>The current account</b>Cleaning up an existing account can be smaller or larger than a new build.</li>
                <li><b>Migration, training and support</b>Moving from another tool, team size and whether you want ongoing help.</li>
              </ul>
              <p className="cost-note">Your HoneyBook membership is paid to HoneyBook and is separate from our work.</p>
              <div className="cta-row" style={{ marginTop: '24px' }}>
                <Link href="/contact" className="btn">Discuss your project</Link>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section id="faq">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">FAQ</p>
                <h2>HoneyBook setup FAQs</h2>
              </div>
              <div className="faqs">
                <div className="faq-item">
                  <h3>What are HoneyBook setup services?</h3>
                  <p>HoneyBook setup services configure your account around your client process: lead forms, Smart Files, contracts, payments, scheduling and automations. We map the process first and test the build before handover.</p>
                </div>
                <div className="faq-item">
                  <h3>What does a HoneyBook specialist do?</h3>
                  <p>A HoneyBook specialist designs how your clientflow should run, configures the account to match and builds the automations. The design is the valuable part, because HoneyBook will only follow the rules someone sets.</p>
                </div>
                <div className="faq-item">
                  <h3>Is it worth paying for HoneyBook setup?</h3>
                  <p>It is worth it when your process is complex, several people use the account, your time is better spent on clients, or an account you built yourself has become unreliable. If you only need existing documents turned into templates, HoneyBook&apos;s free file setup may be enough.</p>
                </div>
                <div className="faq-item">
                  <h3>How much does a HoneyBook setup service cost?</h3>
                  <p>It depends on the scope: how many services, Smart Files, automations and integrations, and whether there is an existing account or a migration to handle. We share the price once the scope is known. Your HoneyBook membership is separate.</p>
                </div>
                <div className="faq-item">
                  <h3>Doesn&apos;t HoneyBook set up my files for free?</h3>
                  <p>HoneyBook offers a free file setup service that turns your existing contracts, questionnaires and pricing lists into templates. Email templates and transferring clients are not included. We help with the rest: process design, automations, scheduling, emails and testing.</p>
                </div>
                <div className="faq-item">
                  <h3>Can Sage Kite set up HoneyBook from scratch?</h3>
                  <p>Yes. We start by mapping your clientflow and finish with tested sample journeys, then train your team.</p>
                </div>
                <div className="faq-item">
                  <h3>Can you fix an existing HoneyBook account?</h3>
                  <p>Yes. We audit the account, remove unused content, correct triggers and rebuild what is not working.</p>
                </div>
                <div className="faq-item">
                  <h3>Can you build automations?</h3>
                  <p>Yes, with triggers and conditions tested along each path. Automations and the scheduler depend on your HoneyBook plan, which we check before we design anything.</p>
                </div>
                <div className="faq-item">
                  <h3>Can you configure Smart Files, proposals and contracts?</h3>
                  <p>Yes, connected so a client can move from choosing services to signing and paying in one flow.</p>
                </div>
                <div className="faq-item">
                  <h3>Can you set up invoices, payments and the scheduler?</h3>
                  <p>Yes. What is available depends on your HoneyBook plan, and we confirm it in discovery.</p>
                </div>
                <div className="faq-item">
                  <h3>Which parts stay manual?</h3>
                  <p>Consultations, delivery and difficult conversations stay with you. We automate the predictable steps.</p>
                </div>
                <div className="faq-item">
                  <h3>Can you move us to HoneyBook from another tool?</h3>
                  <p>Sometimes. Contacts can often be imported, while templates are usually rebuilt. We confirm what is possible in discovery and check the records afterwards. If you are still choosing, see <a href="https://www.sagekite.com/blog/dubsado-vs-honeybook">Dubsado vs HoneyBook</a>.</p>
                </div>
                <div className="faq-item">
                  <h3>Do you set up HoneyBook for photographers?</h3>
                  <p>Yes. We build inquiry forms by session type, package Smart Files, scheduling and follow-up for photographers and other creative businesses.</p>
                </div>
                <div className="faq-item">
                  <h3>Is HoneyBook available in my country?</h3>
                  <p>HoneyBook is available in the United States, Canada, the UK and Australia. We can help you choose a platform if it is not available where you are.</p>
                </div>
                <div className="faq-item">
                  <h3>Will my team be trained, and what happens after setup?</h3>
                  <p>Yes. Handover includes training and written documentation, and you own the account. We can stay on to support changes if you want that.</p>
                </div>
              </div>
            </div>
          </section>

          {/* RELATED */}
          <section className="tint2" id="related">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">Related</p>
                <h2>Guides and other services</h2>
              </div>
              <ul className="rel">
                <li>
                  <a href="https://www.sagekite.com/blog/how-can-photographers-manage-bookings-and-client-follow-ups-with-honeybook">
                    HoneyBook for photographers
                    <span>Managing bookings and client follow-ups.</span>
                  </a>
                </li>
                <li>
                  <a href="https://www.sagekite.com/blog/automate-service-business-honeybook">
                    Automate a service business with HoneyBook
                    <span>What can run on its own and what should not.</span>
                  </a>
                </li>
                <li>
                  <a href="https://www.sagekite.com/blog/what-is-honeybook">
                    What is HoneyBook?
                    <span>What it does and who it is for.</span>
                  </a>
                </li>
                <li>
                  <a href="https://www.sagekite.com/blog/dubsado-vs-honeybook">
                    Dubsado vs HoneyBook
                    <span>Features and fit compared for service businesses.</span>
                  </a>
                </li>
                <li>
                  <a href="https://www.sagekite.com/services/crm-implementation">
                    CRM implementation services
                    <span>How we set up, fix and support CRMs.</span>
                  </a>
                </li>
              </ul>
            </div>
          </section>

          {/* ENQUIRY */}
          <section className="enq" id="enquiry">
            <div className="wrap cta-final">
              <p className="label">Discuss your project</p>
              <h2>Get Your HoneyBook Built Around Your Process.</h2>
              <p className="sub">
                Describe how clients book you today and we will tell you what we would map first and whether we are a good fit.
              </p>
              <div className="cta-row">
                <Link href="/contact" className="btn">Discuss your project</Link>
                <Link href="/book" className="btn btn-light">Book a discovery call</Link>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}