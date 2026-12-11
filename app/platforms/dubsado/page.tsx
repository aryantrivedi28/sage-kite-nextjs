import React from 'react';
import Link from 'next/link';
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Check, ArrowRight } from "lucide-react";
import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from '@/content/share-image';

export const metadata: Metadata = {
  title: "Dubsado Setup Services | Done-for-You Specialist | Sage Kite",
  description: "Dubsado setup services for service businesses: forms, proposals, contracts, payments, scheduling and workflows, built, tested and handed over.",
  keywords: ["Dubsado Setup Services", "Dubsado Implementation Services", "Dubsado Workflow Automation", "Dubsado Specialist", "Dubsado Account Setup", "Dubsado Forms and Templates", "Dubsado Client Onboarding"],
  alternates: {
    canonical: "https://www.sagekite.com/platforms/dubsado",
  },
  openGraph: {
    type: "website",
    siteName: "Sage Kite",
    url: "https://www.sagekite.com/platforms/dubsado",
    title: "Dubsado Setup Services | Done-for-You Specialist | Sage Kite",
    description: "Dubsado setup services for service businesses: forms, proposals, contracts, payments, scheduling and workflows, built, tested and handed over.",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "Dubsado Setup Services | Done-for-You Specialist | Sage Kite",
    description: "Dubsado setup services for service businesses: forms, proposals, contracts, payments, scheduling and workflows, built, tested and handed over.",
    images: DEFAULT_TWITTER_IMAGES,
  },
};

export default function DubsadoPage() {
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
        "@id": "https://www.sagekite.com/platforms/dubsado/#webpage",
        "url": "https://www.sagekite.com/platforms/dubsado",
        "name": "Dubsado setup and implementation services | Sage Kite",
        "description": "Sage Kite maps your client process, then configures Dubsado around it: lead capture, proposals, contracts, payments, scheduling and workflows, tested and handed over.",
        "isPartOf": { "@id": "https://www.sagekite.com/#website" },
        "about": { "@id": "https://www.sagekite.com/platforms/dubsado/#service" },
        "breadcrumb": { "@id": "https://www.sagekite.com/platforms/dubsado/#breadcrumb" },
        "inLanguage": "en"
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.sagekite.com/platforms/dubsado/#breadcrumb",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.sagekite.com/" },
          { "@type": "ListItem", "position": 2, "name": "Platforms", "item": "https://www.sagekite.com/platforms" },
          { "@type": "ListItem", "position": 3, "name": "Dubsado" }
        ]
      },
      {
        "@type": "Service",
        "@id": "https://www.sagekite.com/platforms/dubsado/#service",
        "name": "Dubsado setup and implementation services",
        "serviceType": "Dubsado setup, configuration and implementation",
        "description": "Client process mapping, Dubsado account setup, lead capture forms, packages and proposals, contracts with electronic signature, invoicing and payment schedules, schedulers, questionnaires and canned emails, workflow automation, testing, team training and handover for service-based businesses.",
        "provider": { "@id": "https://www.sagekite.com/#organization" },
        "areaServed": [
          { "@type": "Country", "name": "United States" },
          { "@type": "Country", "name": "Canada" },
          { "@type": "Place", "name": "Europe" },
          { "@type": "Country", "name": "Australia" },
          { "@type": "Country", "name": "New Zealand" }
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "What we implement in Dubsado",
          "itemListElement": [
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Account setup" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Lead capture" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Proposals" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Contracts" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Invoicing and payments" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Scheduling" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Forms and templates" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Workflows and automation" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Testing and handover" } }
          ]
        }
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.sagekite.com/platforms/dubsado/#faq",
        "isPartOf": { "@id": "https://www.sagekite.com/#website" },
        "about": { "@id": "https://www.sagekite.com/platforms/dubsado/#service" },
        "inLanguage": "en",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What are Dubsado setup services?",
            "acceptedAnswer": { "@type": "Answer", "text": "Dubsado setup services configure your account around your process: forms, proposals, contracts, payments, scheduling and workflows. We map the process first and test the build before handover." }
          },
          {
            "@type": "Question",
            "name": "What does a Dubsado specialist do?",
            "acceptedAnswer": { "@type": "Answer", "text": "A Dubsado specialist designs how your client journey should run, configures the account to match and builds the automation. The design is the valuable part, because Dubsado will only follow the rules someone sets." }
          },
          {
            "@type": "Question",
            "name": "Do I need a Dubsado consultant?",
            "acceptedAnswer": { "@type": "Answer", "text": "Not always. If you have one service and a simple process, you can set Dubsado up yourself. A consultant is worth it when your process is complex, several people use the account, or the account has become unreliable." }
          },
          {
            "@type": "Question",
            "name": "How much does a done-for-you Dubsado setup cost?",
            "acceptedAnswer": { "@type": "Answer", "text": "It depends on the scope: how many services, forms, workflows and integrations, and whether there is an existing account or a migration to handle. We share the price once the scope is known. Your Dubsado subscription is separate." }
          },
          {
            "@type": "Question",
            "name": "Can you move us from HoneyBook to Dubsado?",
            "acceptedAnswer": { "@type": "Answer", "text": "Yes, we can help with the move. Dubsado and HoneyBook store things differently, so we rebuild your forms, proposals, contracts and workflows in Dubsado and check which client records can come across. We confirm what is possible in discovery." }
          },
          {
            "@type": "Question",
            "name": "Can Sage Kite set up Dubsado from scratch?",
            "acceptedAnswer": { "@type": "Answer", "text": "Yes. We go from mapping the process through to testing before launch, then train your team." }
          },
          {
            "@type": "Question",
            "name": "Can you fix or improve an existing Dubsado account?",
            "acceptedAnswer": { "@type": "Answer", "text": "Yes. We audit the account, remove duplicates, correct triggers and actions and rebuild the parts that misfire." }
          },
          {
            "@type": "Question",
            "name": "Can you build workflows, proposals, contracts and payments?",
            "acceptedAnswer": { "@type": "Answer", "text": "Yes. Workflows run from events such as a form being completed, a contract being signed or a payment arriving. Proposals and contracts include e-signature, and invoices include payment schedules and reminders, set up with your payment processor." }
          },
          {
            "@type": "Question",
            "name": "Which parts stay manual?",
            "acceptedAnswer": { "@type": "Answer", "text": "Consultations, delivery and difficult conversations stay with your team. We automate the predictable steps and leave the judgement-heavy ones to people." }
          },
          {
            "@type": "Question",
            "name": "Does my Dubsado plan matter?",
            "acceptedAnswer": { "@type": "Answer", "text": "Yes. Some tools, such as automated workflows and scheduling, depend on your plan. We check this before we design anything and tell you if a feature needs a different plan." }
          },
          {
            "@type": "Question",
            "name": "How are workflows tested?",
            "acceptedAnswer": { "@type": "Answer", "text": "We run representative client journeys end to end, as a client would experience them, before launch." }
          },
          {
            "@type": "Question",
            "name": "Will my team receive training?",
            "acceptedAnswer": { "@type": "Answer", "text": "Yes. Handover includes training and written documentation of the build." }
          },
          {
            "@type": "Question",
            "name": "What happens after the project?",
            "acceptedAnswer": { "@type": "Answer", "text": "You own the account. We can stay on to support changes and questions if you want that." }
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
          /* Page-scoped variables and base styles */
          .dubsado-page {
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
          .dubsado-page * { box-sizing: border-box; }
          .dubsado-page h1,
          .dubsado-page h2,
          .dubsado-page h3 {
            line-height: 1.08;
            letter-spacing: -0.02em;
            margin: 0;
            font-weight: 800;
          }
          .dubsado-page h2 { font-size: clamp(1.9rem, 3.6vw, 3rem); max-width: 17em; }
          .dubsado-page h3 { font-size: 1.25rem; letter-spacing: -0.01em; }
          .dubsado-page p { margin: 0; }
          .dubsado-page .wrap { width: min(1120px, 100% - 48px); margin-inline: auto; }
          .dubsado-page .label {
            font-size: 0.82rem;
            font-weight: 700;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            color: var(--sage);
            margin-bottom: 14px;
          }
          .dubsado-page .sub {
            font-size: 1.1rem;
            color: #3d5262;
            max-width: 40em;
            margin-top: 18px;
          }
          .dubsado-page section { padding: clamp(64px, 9vw, 112px) 0; }
          .dubsado-page .btn {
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
          .dubsado-page .btn:hover { transform: translateY(-2px); }
          .dubsado-page .btn-light {
            background: transparent;
            color: #fff;
            border: 2px solid rgba(255, 255, 255, 0.7);
            box-shadow: none;
          }
          .dubsado-page .btn-light:hover { background: rgba(255, 255, 255, 0.12); }
          .dubsado-page .text-link {
            font-weight: 700;
            text-decoration: underline;
            text-decoration-thickness: 2px;
            text-underline-offset: 5px;
            color: var(--ink);
          }
          .dubsado-page .cta-row {
            display: flex;
            flex-wrap: wrap;
            gap: 14px 26px;
            align-items: center;
            margin-top: 30px;
          }
          .dubsado-page .sec-head { max-width: 46em; }
          .dubsado-page .sec-head .sub { margin-top: 14px; }

          /* Hero */
          .dubsado-page .hero { padding: clamp(48px, 7vw, 96px) 0 clamp(56px, 8vw, 104px); position: relative; overflow: hidden; }
          .dubsado-page .hero-grid {
            display: grid;
            grid-template-columns: 1.05fr 0.95fr;
            gap: clamp(32px, 5vw, 72px);
            align-items: center;
          }
          .dubsado-page .hero h1 { font-size: clamp(2.1rem, 4.2vw, 3.4rem); margin-bottom: 22px; }
          .dubsado-page .hero .lede { font-size: 1.08rem; color: #3d5262; max-width: 34em; }
          .dubsado-page .sm-print { font-size: 0.85rem; color: #4b6173; margin-top: 22px; }
          .dubsado-page .hero-visual {
            position: relative;
            background: var(--pale-sage);
            padding: 34px 28px 48px;
            clip-path: polygon(0 0, 88% 0, 100% 12%, 100% 100%, 0 100%);
          }
          .dubsado-page .ui {
            background: #fff;
            border-radius: 10px;
            padding: 16px 18px;
            box-shadow: 6px 6px 0 var(--light-sage);
            font-size: 0.85rem;
          }
          .dubsado-page .ui-title { display: flex; justify-content: space-between; font-weight: 700; margin-bottom: 12px; }
          .dubsado-page .hv-pipeline { width: 84%; }
          .dubsado-page .hv-flow { width: 72%; margin: -18px 0 0 auto; position: relative; }
          .dubsado-page .hv-revenue { width: 58%; margin-top: 16px; position: relative; }
          .dubsado-page .bar-row { display: grid; grid-template-columns: 92px 1fr 30px; gap: 10px; align-items: center; margin: 8px 0; }
          .dubsado-page .track-bar { height: 8px; background: #ecefe9; border-radius: 6px; overflow: hidden; }
          .dubsado-page .fill { display: block; height: 100%; width: var(--w); background: var(--sage); border-radius: 6px; }
          .dubsado-page .bar-row.won .fill { background: var(--coral); }
          .dubsado-page .flow-list { list-style: none; margin: 0; padding: 0; }
          .dubsado-page .flow-list li { display: flex; align-items: center; gap: 10px; padding: 5px 0; position: relative; }
          .dubsado-page .flow-list li + li:before {
            content: "";
            position: absolute;
            left: 4px;
            top: -9px;
            height: 14px;
            border-left: 2px solid var(--light-sage);
          }
          .dubsado-page .dot { width: 10px; height: 10px; border-radius: 50%; background: var(--sky); flex: none; }
          .dubsado-page .hv-caption { position: absolute; right: 24px; bottom: 12px; font-size: 0.72rem; color: var(--sage); }

          /* Tint section */
          .dubsado-page .tint2 { background: var(--pale-sage); }

          /* Scope list */
          .dubsado-page .scope {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 18px;
            margin-top: 36px;
            list-style: none;
            padding: 0;
          }
          .dubsado-page .scope li {
            background: #fff;
            border-radius: 14px;
            padding: 20px 20px 22px;
            border-left: 6px solid var(--sage);
            box-shadow: 4px 4px 0 var(--light-sage);
          }
          .dubsado-page .scope li:nth-child(3n+2) { border-left-color: var(--coral); }
          .dubsado-page .scope li:nth-child(3n) { border-left-color: var(--sky); }
          .dubsado-page .scope h3 { font-size: 1.02rem; margin-bottom: 6px; }
          .dubsado-page .scope p { font-size: 0.92rem; color: #3d5262; }
          .dubsado-page .cost-note {
            margin-top: 24px;
            max-width: 52em;
            font-size: 0.97rem;
            color: #3d5262;
          }
          .dubsado-page .cost-note a { font-weight: 700; }

          /* Fit2 */
          .dubsado-page .fit2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 34px; }
          .dubsado-page .fit2 > div {
            background: #fff;
            border-radius: 14px;
            padding: 22px 24px;
            box-shadow: 4px 4px 0 var(--light-sage);
          }
          .dubsado-page .fit2 h3 { font-size: 1.02rem; margin-bottom: 8px; }
          .dubsado-page .fit2 p { font-size: 0.94rem; color: #3d5262; }

          /* wy3 */
          .dubsado-page .wy3 {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 20px;
            margin-top: 40px;
            list-style: none;
            padding: 0;
          }
          .dubsado-page .wy3 .s {
            background: #fff;
            border-radius: 16px;
            padding: 26px 24px 28px;
            border-top: 6px solid var(--c);
            box-shadow: 5px 5px 0 var(--light-sage);
          }
          .dubsado-page .s-ico {
            width: 54px;
            height: 54px;
            border-radius: 14px;
            background: var(--c);
            color: #fff;
            display: grid;
            place-items: center;
            margin-bottom: 16px;
          }
          .dubsado-page .s.dk .s-ico { color: var(--ink); }
          .dubsado-page .wy3 .s h3 { margin: 2px 0 10px; }
          .dubsado-page .wy3 .s p { color: #3d5262; font-size: 0.96rem; }
          .dubsado-page .wy3 .choose {
            margin-top: 14px;
            padding-top: 14px;
            border-top: 1px solid var(--light-sage);
            font-size: 0.92rem;
          }
          .dubsado-page .wy3 .choose b { color: var(--dark-sage); }

          /* Process */
          .dubsado-page .proc {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 28px 24px;
            margin-top: 40px;
            list-style: none;
            padding: 0;
            counter-reset: p;
          }
          .dubsado-page .proc li {
            position: relative;
            padding-left: 52px;
            font-size: 0.95rem;
            color: #3d5262;
          }
          .dubsado-page .proc li:before {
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
          .dubsado-page .proc li b { display: block; color: var(--ink); font-size: 1.05rem; margin-bottom: 2px; }
          .dubsado-page .need2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 40px; }
          .dubsado-page .need2 div { background: var(--pale-sage); border-radius: 14px; padding: 22px 24px; }
          .dubsado-page .tint2 .need2 div { background: #fff; }
          .dubsado-page .need2 h3 { font-size: 1rem; margin-bottom: 8px; }
          .dubsado-page .need2 p { font-size: 0.94rem; color: #3d5262; }

          /* Sample tag */
          .dubsado-page .sample-tag {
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
          .dubsado-page .walk {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 34px;
            margin-top: 40px;
            list-style: none;
            padding: 0;
          }
          .dubsado-page .walk .pstep {
            position: relative;
            background: #fff;
            border-radius: 14px;
            padding: 44px 18px 22px;
            border-top: 6px solid var(--sky);
            box-shadow: 5px 5px 0 var(--light-sage);
            font-size: 0.84rem;
          }
          .dubsado-page .walk .pstep:nth-child(2) { border-top-color: var(--sage); }
          .dubsado-page .walk .pstep:nth-child(3) { border-top-color: var(--coral); }
          .dubsado-page .walk .pstep:nth-child(4) { border-top-color: var(--butter); }
          .dubsado-page .walk .num {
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
          .dubsado-page .walk .pstep:nth-child(2) .num { background: var(--sage); }
          .dubsado-page .walk .pstep:nth-child(3) .num { background: var(--coral); }
          .dubsado-page .walk .pstep:nth-child(4) .num { background: var(--butter); color: var(--ink); }
          .dubsado-page .walk .pstep:not(:last-child):after {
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
          .dubsado-page .walk .pstep h3 { font-size: 1.02rem; margin-bottom: 6px; }
          .dubsado-page .walk .pstep p { font-size: 0.9rem; color: #3d5262; }
          .dubsado-page .proof-note {
            font-size: 0.88rem;
            color: #4b6173;
            margin-top: 26px;
            max-width: 52em;
          }

          /* Costs */
          .dubsado-page .costs {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 14px 28px;
            margin-top: 34px;
            list-style: none;
            padding: 0;
          }
          .dubsado-page .costs li {
            padding: 14px 0 14px 18px;
            border-left: 5px solid var(--butter);
            font-size: 0.95rem;
            color: #3d5262;
          }
          .dubsado-page .costs li b { display: block; color: var(--ink); }

          /* FAQs */
          .dubsado-page .faqs {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 18px 36px;
            margin-top: 36px;
          }
          .dubsado-page .faqs .faq-item {
            background: #fff;
            border-radius: 14px;
            padding: 22px 24px;
            box-shadow: 4px 4px 0 var(--light-sage);
          }
          .dubsado-page .faq-item h3 { font-size: 1.08rem; margin-bottom: 8px; }
          .dubsado-page .faq-item p { font-size: 0.96rem; color: #3d5262; }
          .dubsado-page .faq-item a { font-weight: 700; }

          /* Related */
          .dubsado-page .rel {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 18px;
            margin-top: 30px;
            list-style: none;
            padding: 0;
          }
          .dubsado-page .rel a {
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
          .dubsado-page .rel a span {
            display: block;
            font-weight: 400;
            font-size: 0.9rem;
            color: #3d5262;
            margin-top: 4px;
          }

          /* Enquiry */
          .dubsado-page .enq { background: var(--dark-sage); color: #f1f3ec; }
          .dubsado-page .enq h2 { color: #fff; }
          .dubsado-page .enq .sub { color: #cfd8cc; }
          .dubsado-page .enq .label { color: var(--butter); }
          .dubsado-page .cta-final { max-width: 720px; }
          .dubsado-page .cta-final .cta-row { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 24px; }

          /* Responsive */
          @media (max-width: 1000px) {
            .dubsado-page .hero-grid { grid-template-columns: 1fr; }
            .dubsado-page .scope { grid-template-columns: 1fr 1fr; }
            .dubsado-page .wy3 { grid-template-columns: 1fr; }
            .dubsado-page .proc { grid-template-columns: 1fr 1fr; }
            .dubsado-page .need2 { grid-template-columns: 1fr; }
            .dubsado-page .walk { grid-template-columns: 1fr 1fr; gap: 34px 26px; }
            .dubsado-page .walk .pstep:nth-child(2):after { display: none; }
            .dubsado-page .costs { grid-template-columns: 1fr; }
            .dubsado-page .faqs { grid-template-columns: 1fr; }
            .dubsado-page .rel { grid-template-columns: 1fr; }
          }
          @media (max-width: 680px) {
            .dubsado-page .scope { grid-template-columns: 1fr; }
            .dubsado-page .fit2 { grid-template-columns: 1fr; }
            .dubsado-page .walk { grid-template-columns: 1fr; }
            .dubsado-page .walk .pstep:after { display: none !important; }
            .dubsado-page .proc { grid-template-columns: 1fr; }
          }
          @media (max-width: 560px) {
            .dubsado-page { font-size: 16px; }
            .dubsado-page .hero-visual { padding: 24px 16px 40px; }
            .dubsado-page .hv-pipeline { width: 100%; }
            .dubsado-page .hv-flow { width: 92%; }
            .dubsado-page .hv-revenue { width: 80%; }
            .dubsado-page .bar-row { grid-template-columns: 78px 1fr 24px; }
          }
        ` }} />

        <div className="dubsado-page">
          {/* HERO */}
          <section className="hero">
            <div className="wrap hero-grid">
              <div className="hero-copy">
                <p className="label">Dubsado setup services · done-for-you specialist</p>
                <h1>Dubsado setup and implementation services</h1>
                <p className="lede">
                  Sage Kite is a Dubsado specialist for service businesses. We set up Dubsado for you, fix accounts that have grown messy and move you across from another system such as HoneyBook. Forms, proposals, contracts, payments, scheduling and workflows are built around how you take on clients, then tested and handed over.
                </p>
                <div className="cta-row">
                  <Link href="/contact" className="btn">Discuss your project</Link>
                  <a href="#what-we-build" className="text-link">See what&apos;s included</a>
                </div>
                <p className="sm-print">For service businesses in the United States, Canada, the UK and beyond.</p>
              </div>
              <div className="hero-visual" aria-hidden="true">
                <div className="ui hv-pipeline">
                  <div className="ui-title">Client journey <b>Example</b></div>
                  <div className="bar-row"><span>Enquiry</span><div className="track-bar"><span className="fill" style={{ ['--w' as string]: '88%' }} /></div><b>01</b></div>
                  <div className="bar-row"><span>Proposal</span><div className="track-bar"><span className="fill" style={{ ['--w' as string]: '66%' }} /></div><b>02</b></div>
                  <div className="bar-row"><span>Contract</span><div className="track-bar"><span className="fill" style={{ ['--w' as string]: '50%' }} /></div><b>03</b></div>
                  <div className="bar-row won"><span>Deposit paid</span><div className="track-bar"><span className="fill" style={{ ['--w' as string]: '32%' }} /></div><b>04</b></div>
                </div>
                <div className="ui hv-flow">
                  <div className="ui-title">Workflow <b>Example</b></div>
                  <ul className="flow-list">
                    <li><span className="dot" />Enquiry form submitted</li>
                    <li><span className="dot" />Project created and tagged</li>
                    <li><span className="dot" />Proposal and contract sent</li>
                    <li><span className="dot" />Deposit invoice issued</li>
                    <li><span className="dot" style={{ background: 'var(--coral)' }} />Onboarding form sent</li>
                  </ul>
                </div>
                <div className="ui hv-revenue">
                  <div className="ui-title">Lead conversion <b>Example</b></div>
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
                  Most businesses that hire a Dubsado specialist already have the software. What is missing is the setup: a client journey that is mapped, built and tested, so Dubsado does the routine work and your team does the human work.
                </p>
              </div>
              <ul className="scope">
                <li><h3>Starting with Dubsado</h3><p>You have chosen the platform and want it built around your services, not left on default settings.</p></li>
                <li><h3>A messy existing account</h3><p>Forms, templates and workflows have piled up, some unfinished or duplicated.</p></li>
                <li><h3>Manual enquiry and onboarding</h3><p>Enquiries and onboarding run on inboxes and memory, so steps get missed.</p></li>
                <li><h3>Automation that misfires</h3><p>Wrong emails send, steps stall or nothing triggers when it should.</p></li>
                <li><h3>Inconsistent onboarding</h3><p>Each client gets a different experience depending on who handles them.</p></li>
                <li><h3>One person knows the account</h3><p>Only one person understands the setup and nothing is documented.</p></li>
              </ul>
            </div>
          </section>

          {/* WHAT WE BUILD */}
          <section id="what-we-build">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">What setup covers</p>
                <h2>Dubsado setup services: what we build</h2>
                <p className="sub">
                  Our Dubsado setup services cover the parts of Dubsado that take a lead through to a paying, onboarded client. The exact scope depends on your business and what is already in the account, and we agree it with you before work starts.
                </p>
              </div>
              <ul className="scope">
                <li><h3>Account setup</h3><p>Branding, settings, email and calendar connections, and statuses and tags that match your stages.</p></li>
                <li><h3>Lead capture</h3><p>Website forms that put each enquiry into the right project and workflow.</p></li>
                <li><h3>Proposals</h3><p>Packages clients can choose from, leading into the contract and payment.</p></li>
                <li><h3>Contracts</h3><p>Templates with e-signature, linked to the booking sequence.</p></li>
                <li><h3>Invoicing and payments</h3><p>Invoice templates, payment schedules and reminders, set up with your payment processor.</p></li>
                <li><h3>Scheduling</h3><p>Schedulers and appointment types linked to your calendar.</p></li>
                <li><h3>Forms and templates</h3><p>Questionnaires, canned emails and client documents written in your tone.</p></li>
                <li><h3>Workflows and automation</h3><p>Triggers and actions such as sending a form, emailing a client, creating a task or changing a status.</p></li>
                <li><h3>Testing and handover</h3><p>End-to-end test journeys, fixes, team training and written documentation.</p></li>
              </ul>
              <p className="cost-note">
                Some Dubsado tools, such as automated workflows and scheduling, depend on your Dubsado plan. We check your plan before we design anything and tell you if a feature needs a different one.
              </p>
            </div>
          </section>

          {/* DONE FOR YOU */}
          <section className="tint2" id="done-for-you">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">Done for you</p>
                <h2>Done-for-you Dubsado setup, or set it up yourself?</h2>
                <p className="sub">
                  Done-for-you Dubsado setup means a specialist builds and tests the account for you, using your services, prices and contract terms. Many businesses can set Dubsado up themselves, and that is a fair choice for a simple business. Done-for-you help earns its place when your process is complex, several people use the account, or your time is better spent on clients.
                </p>
              </div>
              <div className="fit2">
                <div>
                  <h3>Doing it yourself</h3>
                  <p>Works well when you have one service, a simple process and time to learn the platform. Dubsado provides templates, help articles and training to start from.</p>
                </div>
                <div>
                  <h3>Done for you with Sage Kite</h3>
                  <p>We map your process, build the forms, templates and workflows, test them as a client would and train your team. You supply your services, pricing, contract terms, voice and real edge cases.</p>
                </div>
              </div>
            </div>
          </section>

          {/* NEW / FIX / MIGRATE */}
          <section id="new-fix-migrate">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">Where to start</p>
                <h2>New Dubsado setup, fixing an account, or moving from HoneyBook</h2>
                <p className="sub">
                  Most businesses start in one of three places: a new account, an existing account that needs cleaning up, or a move from another system. A single broken workflow is a valid project.
                </p>
              </div>
              <ul className="wy3">
                <li className="s dk" style={{ ['--c' as string]: 'var(--butter)' }}>
                  <div className="s-ico">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 3v4M12 17v4M3 12h4M17 12h4" /><circle cx="12" cy="12" r="4" />
                    </svg>
                  </div>
                  <h3>New Dubsado setup</h3>
                  <p>We map the client journey, build the content and templates, configure the account and workflows, and train your team.</p>
                  <p className="choose"><b>Choose this if</b> you have chosen Dubsado and want it built properly from the start.</p>
                </li>
                <li className="s" style={{ ['--c' as string]: 'var(--coral)' }}>
                  <div className="s-ico">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14.7 6.3a4 4 0 0 0 5 5L11 20a2.1 2.1 0 0 1-3-3l8.7-8.7z" transform="translate(-1 0)" /><path d="m5 5 3 3" />
                    </svg>
                  </div>
                  <h3>Existing account audit and clean-up</h3>
                  <p>We review what exists, remove duplicates, correct triggers and actions and add unused features where they help.</p>
                  <p className="choose"><b>Choose this if</b> your account works but is cluttered, unfinished or unreliable.</p>
                </li>
                <li className="s" style={{ ['--c' as string]: 'var(--sky)' }}>
                  <div className="s-ico">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3 12a9 9 0 0 1 18 0" /><rect x="3" y="12" width="4" height="7" rx="1.5" /><rect x="17" y="12" width="4" height="7" rx="1.5" /><path d="M21 19a3 3 0 0 1-3 3h-3" />
                    </svg>
                  </div>
                  <h3>Moving from HoneyBook or another system</h3>
                  <p>Dubsado and HoneyBook store things differently, so we rebuild your forms, proposals, contracts and workflows in Dubsado and check which client records can come across.</p>
                  <p className="choose"><b>Choose this if</b> you are switching to Dubsado and want the move planned, not improvised.</p>
                </li>
              </ul>
            </div>
          </section>

          {/* PROCESS */}
          <section className="tint2" id="process">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">Process</p>
                <h2>How a Dubsado implementation runs</h2>
                <p className="sub">
                  A Dubsado implementation runs in seven steps, from the first conversation to ongoing support. We agree the scope in writing before any build starts, and the timeline depends on the size of the project.
                </p>
              </div>
              <ol className="proc">
                <li><b>Discovery</b>We learn how clients find you, what you sell and where the process breaks.</li>
                <li><b>Process mapping</b>We map the journey from enquiry to delivery and decide what to automate.</li>
                <li><b>Build</b>We configure the account, forms, templates, proposals, contracts and invoices.</li>
                <li><b>Automate</b>We build workflows for the predictable steps. Judgement-heavy steps stay with your team.</li>
                <li><b>Test</b>We run representative client journeys end to end and fix what we find.</li>
                <li><b>Handover</b>Your team is trained and you receive written documentation of the build.</li>
                <li><b>Ongoing support</b>Help with changes and questions after launch, if you want it.</li>
              </ol>
              <div className="need2">
                <div>
                  <h3>What we need from you</h3>
                  <p>Your services and pricing, contract terms, brand voice, how you want clients treated at each stage and the time to review test journeys.</p>
                </div>
                <div>
                  <h3>What you receive</h3>
                  <p>A configured account, a documented client journey, lead-capture forms and canned emails, proposal, contract and invoice templates, a scheduler, tested workflows and team training.</p>
                </div>
              </div>
            </div>
          </section>

          {/* PROOF / WALKTHROUGH */}
          <section id="proof">
            <div className="wrap">
              <div className="sec-head">
                <span className="sample-tag">Sample walkthrough · sample data, not a client project</span>
                <h2>A sample Dubsado workflow: enquiry to onboarding</h2>
                <p className="sub">This is the kind of journey we build and test. The records below are made up.</p>
              </div>
              <ol className="walk">
                <li className="pstep"><span className="num">1</span><h3>Enquiry received</h3><p><i>Sample Client</i> submits the lead form and a project is created.</p></li>
                <li className="pstep"><span className="num">2</span><h3>Proposal chosen</h3><p>The client picks a package and the contract is sent for signature.</p></li>
                <li className="pstep"><span className="num">3</span><h3>Deposit invoiced</h3><p>Once the contract is signed, the deposit invoice goes out.</p></li>
                <li className="pstep"><span className="num">4</span><h3>Onboarding starts</h3><p>After payment, the onboarding form and welcome email are sent.</p></li>
              </ol>
              <p className="proof-note">This illustrates how we test a workflow. It is not the result of a client project.</p>
              <div className="cta-row">
                <Link href="/contact" className="btn">Discuss your project</Link>
              </div>
            </div>
          </section>

          {/* SPECIALIST */}
          <section className="tint2" id="specialist">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">Specialist help</p>
                <h2>Why hire a Dubsado specialist or expert?</h2>
                <p className="sub">
                  A Dubsado specialist designs the process before building it, which is the hard part. Dubsado runs whatever you build, so the value is in deciding what to build, how it should behave and when it should stay manual.
                </p>
              </div>
              <ul className="scope">
                <li><h3>Process design first</h3><p>The journey is mapped before any setting is changed.</p></li>
                <li><h3>Fewer configuration mistakes</h3><p>Triggers, timing and exceptions are planned, not discovered by clients.</p></li>
                <li><h3>Built and tested</h3><p>Journeys are run as a client would see them before launch.</p></li>
                <li><h3>Less manual admin</h3><p>Predictable steps run on their own.</p></li>
                <li><h3>A clear handover</h3><p>Documentation and training so you can run it.</p></li>
                <li><h3>Support after launch</h3><p>Help with changes as the business evolves, if you want it.</p></li>
              </ul>
              <p className="cost-note">
                For a plain-English walk through the work, read <a href="https://www.sagekite.com/blog/dubsado-setup-services">what a Dubsado consultant actually does</a>.
              </p>
            </div>
          </section>

          {/* COST */}
          <section id="cost">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">Cost</p>
                <h2>What affects the cost of a Dubsado setup</h2>
                <p className="sub">
                  The price depends on the scope of the project, and we share it once the scope is known. These are the main factors.
                </p>
              </div>
              <ul className="costs">
                <li><b>Services and packages</b>How many offers, packages and appointment types need building.</li>
                <li><b>Forms and templates</b>The number of forms, contracts, invoices and canned emails.</li>
                <li><b>Workflows</b>How many journeys are automated and how many exceptions they handle.</li>
                <li><b>Integrations</b>Payment processor, calendar, email and any other tools connected.</li>
                <li><b>The current account</b>Cleaning up an existing account can be smaller or larger than a new build.</li>
                <li><b>Migration, training and support</b>Moving from another system, team size and whether you want ongoing help.</li>
              </ul>
              <p className="cost-note">Your Dubsado subscription is paid to Dubsado and is separate from our work.</p>
              <div className="cta-row" style={{ marginTop: '24px' }}>
                <Link href="/contact" className="btn">Discuss your project</Link>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="tint2" id="faq">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">FAQ</p>
                <h2>Dubsado setup FAQs</h2>
              </div>
              <div className="faqs">
                <div className="faq-item">
                  <h3>What are Dubsado setup services?</h3>
                  <p>Dubsado setup services configure your account around your process: forms, proposals, contracts, payments, scheduling and workflows. We map the process first and test the build before handover.</p>
                </div>
                <div className="faq-item">
                  <h3>What does a Dubsado specialist do?</h3>
                  <p>A Dubsado specialist designs how your client journey should run, configures the account to match and builds the automation. The design is the valuable part, because Dubsado will only follow the rules someone sets.</p>
                </div>
                <div className="faq-item">
                  <h3>Do I need a Dubsado consultant?</h3>
                  <p>Not always. If you have one service and a simple process, you can set Dubsado up yourself. A consultant is worth it when your process is complex, several people use the account, or the account has become unreliable. Read <a href="https://www.sagekite.com/blog/dubsado-setup-services">what a Dubsado consultant actually does</a>.</p>
                </div>
                <div className="faq-item">
                  <h3>How much does a done-for-you Dubsado setup cost?</h3>
                  <p>It depends on the scope: how many services, forms, workflows and integrations, and whether there is an existing account or a migration to handle. We share the price once the scope is known. Your Dubsado subscription is separate.</p>
                </div>
                <div className="faq-item">
                  <h3>Can you move us from HoneyBook to Dubsado?</h3>
                  <p>Yes, we can help with the move. Dubsado and HoneyBook store things differently, so we rebuild your forms, proposals, contracts and workflows in Dubsado and check which client records can come across. We confirm what is possible in discovery. If you are still choosing, see <a href="https://www.sagekite.com/blog/dubsado-vs-honeybook">Dubsado vs HoneyBook</a>.</p>
                </div>
                <div className="faq-item">
                  <h3>Can Sage Kite set up Dubsado from scratch?</h3>
                  <p>Yes. We go from mapping the process through to testing before launch, then train your team.</p>
                </div>
                <div className="faq-item">
                  <h3>Can you fix or improve an existing Dubsado account?</h3>
                  <p>Yes. We audit the account, remove duplicates, correct triggers and actions and rebuild the parts that misfire.</p>
                </div>
                <div className="faq-item">
                  <h3>Can you build workflows, proposals, contracts and payments?</h3>
                  <p>Yes. Workflows run from events such as a form being completed, a contract being signed or a payment arriving. Proposals and contracts include e-signature, and invoices include payment schedules and reminders, set up with your payment processor.</p>
                </div>
                <div className="faq-item">
                  <h3>Which parts stay manual?</h3>
                  <p>Consultations, delivery and difficult conversations stay with your team. We automate the predictable steps and leave the judgement-heavy ones to people.</p>
                </div>
                <div className="faq-item">
                  <h3>Does my Dubsado plan matter?</h3>
                  <p>Yes. Some tools, such as automated workflows and scheduling, depend on your plan. We check this before we design anything and tell you if a feature needs a different plan.</p>
                </div>
                <div className="faq-item">
                  <h3>How are workflows tested?</h3>
                  <p>We run representative client journeys end to end, as a client would experience them, before launch.</p>
                </div>
                <div className="faq-item">
                  <h3>Will my team receive training?</h3>
                  <p>Yes. Handover includes training and written documentation of the build.</p>
                </div>
                <div className="faq-item">
                  <h3>What happens after the project?</h3>
                  <p>You own the account. We can stay on to support changes and questions if you want that.</p>
                </div>
              </div>
            </div>
          </section>

          {/* RELATED */}
          <section id="related">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">Related</p>
                <h2>Guides and other services</h2>
              </div>
              <ul className="rel">
                <li>
                  <a href="https://www.sagekite.com/blog/dubsado-setup-services">
                    What a Dubsado consultant actually does
                    <span>The work behind a good setup, and when DIY is enough.</span>
                  </a>
                </li>
                <li>
                  <a href="https://www.sagekite.com/blog/what-is-dubsado">
                    What is Dubsado?
                    <span>What the platform does and who it suits.</span>
                  </a>
                </li>
                <li>
                  <a href="https://www.sagekite.com/blog/dubsado-vs-honeybook">
                    Dubsado vs HoneyBook
                    <span>Features and fit compared for service businesses.</span>
                  </a>
                </li>
                <li>
                  <a href="https://www.sagekite.com/blog/how-can-dubsado-workflow-automation-reduce-repetitive-admin-tasks">
                    Dubsado workflow automation
                    <span>How automation cuts repeat admin.</span>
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
              <h2>Get Your Dubsado Built Around Your Process.</h2>
              <p className="sub">
                Describe how enquiries reach you today and we will tell you what we would map first and whether we are a good fit.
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