import React from 'react';
import Link from 'next/link';
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from '@/content/share-image';

const PAGE_URL = "https://www.sagekite.com/platforms/bloomerang";

export const metadata: Metadata = {
  title: "Bloomerang Setup & Consulting for Nonprofits | Sage Kite",
  description: "Bloomerang setup and implementation for nonprofits: data cleanup, gift coding, acknowledgements, Journey Automation, reporting and training.",
  keywords: ["Bloomerang consultant", "Bloomerang implementation", "Bloomerang CRM setup", "Bloomerang data migration", "Bloomerang Journey Automation", "nonprofit CRM consultant"],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "website",
    siteName: "Sage Kite",
    url: PAGE_URL,
    title: "Bloomerang Setup & Consulting for Nonprofits | Sage Kite",
    description: "Bloomerang setup and implementation for nonprofits: data cleanup, gift coding, acknowledgements, Journey Automation, reporting and training.",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "Bloomerang Setup & Consulting for Nonprofits | Sage Kite",
    description: "Bloomerang setup and implementation for nonprofits: data cleanup, gift coding, acknowledgements, Journey Automation, reporting and training.",
    images: DEFAULT_TWITTER_IMAGES,
  },
};

const c = (color: string) => ({ ['--c' as string]: color } as React.CSSProperties);

export default function BloomerangPage() {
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
        "@id": "https://www.sagekite.com/platforms/bloomerang/#webpage",
        "url": PAGE_URL,
        "name": "Bloomerang CRM setup and consulting services | Sage Kite",
        "description": "Bloomerang setup and implementation for nonprofits: data cleanup, gift coding, acknowledgements, Journey Automation, reporting and training.",
        "isPartOf": { "@id": "https://www.sagekite.com/#website" },
        "about": { "@id": "https://www.sagekite.com/platforms/bloomerang/#service" },
        "breadcrumb": { "@id": "https://www.sagekite.com/platforms/bloomerang/#breadcrumb" },
        "inLanguage": "en"
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.sagekite.com/platforms/bloomerang/#breadcrumb",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.sagekite.com/" },
          { "@type": "ListItem", "position": 2, "name": "Platforms", "item": "https://www.sagekite.com/platforms" },
          { "@type": "ListItem", "position": 3, "name": "Bloomerang" }
        ]
      },
      {
        "@type": "Service",
        "@id": "https://www.sagekite.com/platforms/bloomerang/#service",
        "name": "Bloomerang setup service",
        "serviceType": "Bloomerang setup and implementation",
        "description": "Bloomerang setup, database cleanup, conversion preparation and training for nonprofits.",
        "provider": { "@id": "https://www.sagekite.com/#organization" },
        "areaServed": [
          { "@type": "Country", "name": "United States" },
          { "@type": "Country", "name": "Canada" }
        ],
        "audience": [
          { "@type": "Audience", "audienceType": "Nonprofit organisations" },
          { "@type": "Audience", "audienceType": "Charities and fundraising teams" }
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "What we implement in Bloomerang",
          "itemListElement": [
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Records and households" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Gift entry and coding" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Acknowledgements and receipts" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Journey Automation" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Engagement and retention" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Online giving and fundraising" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Email and communications" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Reporting and dashboards" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Integrations and training" } }
          ]
        }
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.sagekite.com/platforms/bloomerang/#faq",
        "isPartOf": { "@id": "https://www.sagekite.com/#website" },
        "about": { "@id": "https://www.sagekite.com/platforms/bloomerang/#service" },
        "inLanguage": "en",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What does a Bloomerang consultant do?",
            "acceptedAnswer": { "@type": "Answer", "text": "A Bloomerang consultant sets up and runs Bloomerang around how your nonprofit raises money. We start by mapping the donor journey, then build the records, gift coding, acknowledgements, automations and reports to match." }
          },
          {
            "@type": "Question",
            "name": "Should we hire a Bloomerang consultant or use Bloomerang's own services?",
            "acceptedAnswer": { "@type": "Answer", "text": "Use Bloomerang's onboarding and conversion services when you mainly need your data moved and your team trained on the product. Hire a consultant when the harder work is cleaning data, writing gift-entry rules and building automations and reports. The two can work together." }
          },
          {
            "@type": "Question",
            "name": "Doesn't Bloomerang already include onboarding?",
            "acceptedAnswer": { "@type": "Answer", "text": "Yes. Bloomerang includes onboarding with a dedicated specialist, and a conversion project manager when your plan includes data conversion. We work around that on data preparation, process design, automations, reports and staff adoption." }
          },
          {
            "@type": "Question",
            "name": "How much does a Bloomerang setup cost?",
            "acceptedAnswer": { "@type": "Answer", "text": "It depends on the scope: the condition of your data, how many funds and journeys need building, and whether a conversion is involved. We share the price once the scope is known. Your Bloomerang subscription is separate." }
          },
          {
            "@type": "Question",
            "name": "Can you move our donor data from spreadsheets into Bloomerang?",
            "acceptedAnswer": { "@type": "Answer", "text": "Yes. We clean and map the spreadsheets first. When your plan includes data conversion, Bloomerang's team moves the data and we check the records afterwards. Otherwise we scope the import with you in discovery." }
          },
          {
            "@type": "Question",
            "name": "Can you clean up an existing Bloomerang database?",
            "acceptedAnswer": { "@type": "Answer", "text": "Yes. We audit records, households, funds and groups, merge duplicates, write coding rules and rebuild the parts that are not working." }
          },
          {
            "@type": "Question",
            "name": "Can you set up Journey Automation in Bloomerang?",
            "acceptedAnswer": { "@type": "Answer", "text": "Yes, for moments such as welcoming first-time donors, re-engaging lapsed donors and thanking monthly givers. What is available depends on your Bloomerang plan." }
          },
          {
            "@type": "Question",
            "name": "Can you connect Bloomerang to QuickBooks?",
            "acceptedAnswer": { "@type": "Answer", "text": "Yes. We set up the connection and agree how gifts and funds map to your accounts." }
          },
          {
            "@type": "Question",
            "name": "Which Bloomerang products do we need?",
            "acceptedAnswer": { "@type": "Answer", "text": "Bloomerang sells its CRM, Fundraising and Volunteer products separately or together. We recommend the smallest set that fits how you raise money." }
          },
          {
            "@type": "Question",
            "name": "How long does a Bloomerang project take?",
            "acceptedAnswer": { "@type": "Answer", "text": "It depends on the condition of your data, the scope and any conversion running alongside. The written scope sets milestones before work starts." }
          },
          {
            "@type": "Question",
            "name": "Is Bloomerang available outside the United States and Canada?",
            "acceptedAnswer": { "@type": "Answer", "text": "Bloomerang is built for nonprofits in the United States and Canada, so check availability before you commit. If it is not available where you are, we can help you choose another platform." }
          },
          {
            "@type": "Question",
            "name": "How is your training different from Bloomerang's?",
            "acceptedAnswer": { "@type": "Answer", "text": "Bloomerang provides training on the product. Ours is built around your own gift-entry rules, funds and routines, and comes with a written guide your team can follow." }
          },
          {
            "@type": "Question",
            "name": "Which parts stay manual?",
            "acceptedAnswer": { "@type": "Answer", "text": "Donor conversations, major-gift decisions and personal stewardship stay with your team. We automate the predictable steps." }
          },
          {
            "@type": "Question",
            "name": "What happens after the project?",
            "acceptedAnswer": { "@type": "Answer", "text": "You own the account and receive training and a written gift-entry guide. We can stay on to support changes if you want that." }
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
          .bloomerang-page {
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
          .bloomerang-page * { box-sizing: border-box; }
          .bloomerang-page h1,
          .bloomerang-page h2,
          .bloomerang-page h3 {
            line-height: 1.08;
            letter-spacing: -0.02em;
            margin: 0;
            font-weight: 800;
          }
          .bloomerang-page h2 { font-size: clamp(1.9rem, 3.6vw, 3rem); max-width: 17em; }
          .bloomerang-page h3 { font-size: 1.25rem; letter-spacing: -0.01em; }
          .bloomerang-page p { margin: 0; }
          .bloomerang-page .wrap { width: min(1120px, 100% - 48px); margin-inline: auto; }
          .bloomerang-page .label {
            font-size: 0.82rem;
            font-weight: 700;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            color: var(--sage);
            margin-bottom: 14px;
          }
          .bloomerang-page .sub {
            font-size: 1.1rem;
            color: #3d5262;
            max-width: 40em;
            margin-top: 18px;
          }
          .bloomerang-page section { padding: clamp(64px, 9vw, 112px) 0; }
          .bloomerang-page .btn {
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
          .bloomerang-page .btn:hover { transform: translateY(-2px); }
          .bloomerang-page .btn-light {
            background: transparent;
            color: #fff;
            border: 2px solid rgba(255, 255, 255, 0.7);
            box-shadow: none;
          }
          .bloomerang-page .btn-light:hover { background: rgba(255, 255, 255, 0.12); }
          .bloomerang-page .text-link {
            font-weight: 700;
            text-decoration: underline;
            text-decoration-thickness: 2px;
            text-underline-offset: 5px;
            color: var(--ink);
          }
          .bloomerang-page .cta-row {
            display: flex;
            flex-wrap: wrap;
            gap: 14px 26px;
            align-items: center;
            margin-top: 30px;
          }
          .bloomerang-page .sec-head { max-width: 46em; }
          .bloomerang-page .sec-head .sub { margin-top: 14px; }

          /* Hero */
          .bloomerang-page .hero { padding: clamp(48px, 7vw, 96px) 0 clamp(56px, 8vw, 104px); position: relative; overflow: hidden; }
          .bloomerang-page .hero-grid {
            display: grid;
            grid-template-columns: 1.05fr 0.95fr;
            gap: clamp(32px, 5vw, 72px);
            align-items: center;
          }
          .bloomerang-page .hero h1 { font-size: clamp(2.1rem, 4.2vw, 3.4rem); margin-bottom: 22px; }
          .bloomerang-page .hero .lede { font-size: 1.08rem; color: #3d5262; max-width: 34em; }
          .bloomerang-page .sm-print { font-size: 0.85rem; color: #4b6173; margin-top: 22px; }
          .bloomerang-page .hero-visual {
            position: relative;
            background: var(--pale-sage);
            padding: 34px 28px 48px;
            clip-path: polygon(0 0, 88% 0, 100% 12%, 100% 100%, 0 100%);
          }
          .bloomerang-page .ui {
            background: #fff;
            border-radius: 10px;
            padding: 16px 18px;
            box-shadow: 6px 6px 0 var(--light-sage);
            font-size: 0.85rem;
          }
          .bloomerang-page .ui-title { display: flex; justify-content: space-between; font-weight: 700; margin-bottom: 12px; }
          .bloomerang-page .hv-pipeline { width: 84%; }
          .bloomerang-page .hv-flow { width: 72%; margin: -18px 0 0 auto; position: relative; }
          .bloomerang-page .hv-revenue { width: 58%; margin-top: 16px; position: relative; }
          .bloomerang-page .bar-row { display: grid; grid-template-columns: 92px 1fr 30px; gap: 10px; align-items: center; margin: 8px 0; }
          .bloomerang-page .track-bar { height: 8px; background: #ecefe9; border-radius: 6px; overflow: hidden; }
          .bloomerang-page .fill { display: block; height: 100%; width: var(--w); background: var(--sage); border-radius: 6px; }
          .bloomerang-page .bar-row.won .fill { background: var(--coral); }
          .bloomerang-page .flow-list { list-style: none; margin: 0; padding: 0; }
          .bloomerang-page .flow-list li { display: flex; align-items: center; gap: 10px; padding: 5px 0; position: relative; }
          .bloomerang-page .flow-list li + li:before {
            content: "";
            position: absolute;
            left: 4px;
            top: -9px;
            height: 14px;
            border-left: 2px solid var(--light-sage);
          }
          .bloomerang-page .dot { width: 10px; height: 10px; border-radius: 50%; background: var(--sky); flex: none; }
          .bloomerang-page .hv-caption { position: absolute; right: 24px; bottom: 12px; font-size: 0.72rem; color: var(--sage); }

          /* Tint section */
          .bloomerang-page .tint2 { background: var(--pale-sage); }

          /* Scope list */
          .bloomerang-page .scope {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 18px;
            margin-top: 36px;
            list-style: none;
            padding: 0;
          }
          .bloomerang-page .scope li {
            background: #fff;
            border-radius: 14px;
            padding: 20px 20px 22px;
            border-left: 6px solid var(--sage);
            box-shadow: 4px 4px 0 var(--light-sage);
          }
          .bloomerang-page .scope li:nth-child(3n+2) { border-left-color: var(--coral); }
          .bloomerang-page .scope li:nth-child(3n) { border-left-color: var(--sky); }
          .bloomerang-page .scope h3 { font-size: 1.02rem; margin-bottom: 6px; }
          .bloomerang-page .scope p { font-size: 0.92rem; color: #3d5262; }
          .bloomerang-page .cost-note {
            margin-top: 24px;
            max-width: 52em;
            font-size: 0.97rem;
            color: #3d5262;
          }
          .bloomerang-page .cost-note a { font-weight: 700; }

          /* Fit2 */
          .bloomerang-page .fit2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 34px; }
          .bloomerang-page .fit2 > div {
            background: #fff;
            border-radius: 14px;
            padding: 22px 24px;
            box-shadow: 4px 4px 0 var(--light-sage);
          }
          .bloomerang-page .fit2 h3 { font-size: 1.02rem; margin-bottom: 8px; }
          .bloomerang-page .fit2 p { font-size: 0.94rem; color: #3d5262; }

          /* wy3 */
          .bloomerang-page .wy3 {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 20px;
            margin-top: 40px;
            list-style: none;
            padding: 0;
          }
          .bloomerang-page .wy3 .s {
            background: #fff;
            border-radius: 16px;
            padding: 26px 24px 28px;
            border-top: 6px solid var(--c);
            box-shadow: 5px 5px 0 var(--light-sage);
          }
          .bloomerang-page .s-ico {
            width: 54px;
            height: 54px;
            border-radius: 14px;
            background: var(--c);
            color: #fff;
            display: grid;
            place-items: center;
            margin-bottom: 16px;
          }
          .bloomerang-page .s.dk .s-ico { color: var(--ink); }
          .bloomerang-page .wy3 .s h3 { margin: 2px 0 10px; }
          .bloomerang-page .wy3 .s p { color: #3d5262; font-size: 0.96rem; }
          .bloomerang-page .wy3 .choose {
            margin-top: 14px;
            padding-top: 14px;
            border-top: 1px solid var(--light-sage);
            font-size: 0.92rem;
          }
          .bloomerang-page .wy3 .choose b { color: var(--dark-sage); }

          /* Process */
          .bloomerang-page .proc {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 28px 24px;
            margin-top: 40px;
            list-style: none;
            padding: 0;
            counter-reset: p;
          }
          .bloomerang-page .proc li {
            position: relative;
            padding-left: 52px;
            font-size: 0.95rem;
            color: #3d5262;
          }
          .bloomerang-page .proc li:before {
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
          .bloomerang-page .proc li b { display: block; color: var(--ink); font-size: 1.05rem; margin-bottom: 2px; }
          .bloomerang-page .need2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 40px; }
          .bloomerang-page .need2 div { background: var(--pale-sage); border-radius: 14px; padding: 22px 24px; }
          .bloomerang-page .tint2 .need2 div { background: #fff; }
          .bloomerang-page .need2 h3 { font-size: 1rem; margin-bottom: 8px; }
          .bloomerang-page .need2 p { font-size: 0.94rem; color: #3d5262; }

          /* Sample tag */
          .bloomerang-page .sample-tag {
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
          .bloomerang-page .walk {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 34px;
            margin-top: 40px;
            list-style: none;
            padding: 0;
          }
          .bloomerang-page .walk .pstep {
            position: relative;
            background: #fff;
            border-radius: 14px;
            padding: 44px 18px 22px;
            border-top: 6px solid var(--sky);
            box-shadow: 5px 5px 0 var(--light-sage);
            font-size: 0.84rem;
          }
          .bloomerang-page .walk .pstep:nth-child(2) { border-top-color: var(--sage); }
          .bloomerang-page .walk .pstep:nth-child(3) { border-top-color: var(--coral); }
          .bloomerang-page .walk .pstep:nth-child(4) { border-top-color: var(--butter); }
          .bloomerang-page .walk .num {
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
          .bloomerang-page .walk .pstep:nth-child(2) .num { background: var(--sage); }
          .bloomerang-page .walk .pstep:nth-child(3) .num { background: var(--coral); }
          .bloomerang-page .walk .pstep:nth-child(4) .num { background: var(--butter); color: var(--ink); }
          .bloomerang-page .walk .pstep:not(:last-child):after {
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
          .bloomerang-page .walk .pstep h3 { font-size: 1.02rem; margin-bottom: 6px; }
          .bloomerang-page .walk .pstep p { font-size: 0.9rem; color: #3d5262; }
          .bloomerang-page .proof-note {
            font-size: 0.88rem;
            color: #4b6173;
            margin-top: 26px;
            max-width: 52em;
          }

          /* Costs */
          .bloomerang-page .costs {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 14px 28px;
            margin-top: 34px;
            list-style: none;
            padding: 0;
          }
          .bloomerang-page .costs li {
            padding: 14px 0 14px 18px;
            border-left: 5px solid var(--butter);
            font-size: 0.95rem;
            color: #3d5262;
          }
          .bloomerang-page .costs li b { display: block; color: var(--ink); }

          /* FAQs */
          .bloomerang-page .faqs {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 18px 36px;
            margin-top: 36px;
          }
          .bloomerang-page .faqs .faq-item {
            background: #fff;
            border-radius: 14px;
            padding: 22px 24px;
            box-shadow: 4px 4px 0 var(--light-sage);
          }
          .bloomerang-page .faq-item h3 { font-size: 1.08rem; margin-bottom: 8px; }
          .bloomerang-page .faq-item p { font-size: 0.96rem; color: #3d5262; }
          .bloomerang-page .faq-item a { font-weight: 700; }

          /* Related */
          .bloomerang-page .rel {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 18px;
            margin-top: 30px;
            list-style: none;
            padding: 0;
          }
          .bloomerang-page .rel a {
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
          .bloomerang-page .rel a span {
            display: block;
            font-weight: 400;
            font-size: 0.9rem;
            color: #3d5262;
            margin-top: 4px;
          }

          /* Enquiry */
          .bloomerang-page .enq { background: var(--dark-sage); color: #f1f3ec; }
          .bloomerang-page .enq h2 { color: #fff; }
          .bloomerang-page .enq .sub { color: #cfd8cc; }
          .bloomerang-page .enq .label { color: var(--butter); }
          .bloomerang-page .cta-final { max-width: 720px; }
          .bloomerang-page .cta-final .cta-row { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 24px; }

          /* Responsive */
          @media (max-width: 1000px) {
            .bloomerang-page .hero-grid { grid-template-columns: 1fr; }
            .bloomerang-page .scope { grid-template-columns: 1fr 1fr; }
            .bloomerang-page .wy3 { grid-template-columns: 1fr; }
            .bloomerang-page .proc { grid-template-columns: 1fr 1fr; }
            .bloomerang-page .need2 { grid-template-columns: 1fr; }
            .bloomerang-page .walk { grid-template-columns: 1fr 1fr; gap: 34px 26px; }
            .bloomerang-page .walk .pstep:nth-child(2):after { display: none; }
            .bloomerang-page .costs { grid-template-columns: 1fr; }
            .bloomerang-page .faqs { grid-template-columns: 1fr; }
            .bloomerang-page .rel { grid-template-columns: 1fr; }
          }
          @media (max-width: 680px) {
            .bloomerang-page .scope { grid-template-columns: 1fr; }
            .bloomerang-page .fit2 { grid-template-columns: 1fr; }
            .bloomerang-page .walk { grid-template-columns: 1fr; }
            .bloomerang-page .walk .pstep:after { display: none !important; }
            .bloomerang-page .proc { grid-template-columns: 1fr; }
          }
          @media (max-width: 560px) {
            .bloomerang-page { font-size: 16px; }
            .bloomerang-page .hero-visual { padding: 24px 16px 40px; }
            .bloomerang-page .hv-pipeline { width: 100%; }
            .bloomerang-page .hv-flow { width: 92%; }
            .bloomerang-page .hv-revenue { width: 80%; }
            .bloomerang-page .bar-row { grid-template-columns: 78px 1fr 24px; }
          }
        ` }} />

        <div className="bloomerang-page">
          {/* HERO */}
          <section className="hero">
            <div className="wrap hero-grid">
              <div className="hero-copy">
                <p className="label">Bloomerang setup service &middot; nonprofit specialist</p>
                <h1>Bloomerang CRM setup and consulting services</h1>
                <p className="lede">
                  Sage Kite is a Bloomerang specialist for nonprofits. We set up Bloomerang around how your organisation raises money, clean up databases that have grown messy and prepare your data for a move into Bloomerang. Donor records, gift coding, acknowledgements, Journey Automation and reports are built, tested and handed over with training for your team.
                </p>
                <div className="cta-row">
                  <Link href="/contact" className="btn">Discuss your project</Link>
                  <a href="#what-we-build" className="text-link">See what&apos;s included</a>
                </div>
                <p className="sm-print">For nonprofits in the United States and Canada, where Bloomerang is available.</p>
              </div>
              <div className="hero-visual" aria-hidden="true">
                <div className="ui hv-pipeline">
                  <div className="ui-title">Donor journey <b>Example</b></div>
                  <div className="bar-row"><span>Gift received</span><div className="track-bar"><span className="fill" style={{ ['--w' as string]: '88%' }} /></div><b>01</b></div>
                  <div className="bar-row"><span>Thanked</span><div className="track-bar"><span className="fill" style={{ ['--w' as string]: '72%' }} /></div><b>02</b></div>
                  <div className="bar-row"><span>Second gift</span><div className="track-bar"><span className="fill" style={{ ['--w' as string]: '46%' }} /></div><b>03</b></div>
                  <div className="bar-row won"><span>Monthly giver</span><div className="track-bar"><span className="fill" style={{ ['--w' as string]: '26%' }} /></div><b>04</b></div>
                </div>
                <div className="ui hv-flow">
                  <div className="ui-title">Automation <b>Example</b></div>
                  <ul className="flow-list">
                    <li><span className="dot" />Gift recorded to the right fund</li>
                    <li><span className="dot" />Receipt sent</li>
                    <li><span className="dot" />Thank-you task assigned</li>
                    <li><span className="dot" />Journey starts for first-time donors</li>
                    <li><span className="dot" style={{ background: 'var(--coral)' }} />Retention report updated</li>
                  </ul>
                </div>
                <div className="ui hv-revenue">
                  <div className="ui-title">Donor retention <b>Example</b></div>
                  <svg viewBox="0 0 160 60" width="100%" height="70" preserveAspectRatio="none">
                    <polyline points="2,50 24,46 46,42 70,36 94,30 118,20 158,8" fill="none" stroke="var(--coral)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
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
                <h2>When donor data and fundraising routines are not written down</h2>
                <p className="sub">
                  Most nonprofits that look for a Bloomerang consultant already have the software. The trouble is messy data and unwritten routines, not the product itself, and both can be fixed.
                </p>
              </div>
              <ul className="scope">
                <li><h3>Duplicate donors and households</h3><p>One family appears under several records, so giving totals and mailings are wrong.</p></li>
                <li><h3>Late thank-yous</h3><p>Acknowledgements rely on manual exports, so first-time donors wait weeks.</p></li>
                <li><h3>Guessed retention</h3><p>Nobody reviews lapsed donors, so they quietly stop giving.</p></li>
                <li><h3>Inconsistent gift entry</h3><p>Funds, campaigns and appeals are coded differently, so years cannot be compared.</p></li>
                <li><h3>Spreadsheet board reports</h3><p>Dashboards were never set up, so numbers are rebuilt every month.</p></li>
                <li><h3>Disconnected tools</h3><p>Online giving, events, email and accounting are separate and reconciled by hand.</p></li>
              </ul>
            </div>
          </section>

          {/* WHAT WE BUILD */}
          <section id="what-we-build">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">What setup covers</p>
                <h2>Bloomerang implementation service for nonprofits: what we build</h2>
                <p className="sub">
                  Our Bloomerang implementation service covers the parts of Bloomerang that turn a gift into a clean record, a prompt thank-you and a report the board can trust. The exact scope depends on your organisation and the state of your data, and we agree it with you before work starts.
                </p>
              </div>
              <ul className="scope">
                <li><h3>Records and households</h3><p>Constituents, households, relationships and custom fields, so each donor appears once and family giving totals correctly.</p></li>
                <li><h3>Gift entry and coding</h3><p>Funds, campaigns and appeals with written rules, so reports compare year to year.</p></li>
                <li><h3>Acknowledgements and receipts</h3><p>Thank-you letters, emails, receipts and year-end statements.</p></li>
                <li><h3>Journey Automation</h3><p>Multi-step journeys for first-time, lapsed and monthly donors, using emails, tasks and relationship-manager assignments.</p></li>
                <li><h3>Engagement and retention</h3><p>Groups and dashboards built on your retention data and the engagement tools your plan includes.</p></li>
                <li><h3>Online giving and fundraising</h3><p>Donation forms, recurring gifts and, if you use them, events and peer-to-peer campaigns linked to the CRM.</p></li>
                <li><h3>Email and communications</h3><p>Templates, segments and newsletters sent from the same database.</p></li>
                <li><h3>Reporting and dashboards</h3><p>Scheduled reports for the board, finance and fundraising.</p></li>
                <li><h3>Integrations and training</h3><p>QuickBooks, Mailchimp or Zapier connections where they fit, plus training and a written gift-entry guide.</p></li>
              </ul>
              <p className="cost-note">
                Some Bloomerang features depend on your plan, and Bloomerang sells its CRM, Fundraising and Volunteer products separately or together. We check your plan before we design anything and tell you if a feature needs a different one.
              </p>
            </div>
          </section>

          {/* CONSULTANT VS BLOOMERANG */}
          <section className="tint2" id="consultant-vs-bloomerang">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">Bloomerang services</p>
                <h2>Should you hire a Bloomerang consultant or use Bloomerang&apos;s own services?</h2>
                <p className="sub">
                  Bloomerang includes onboarding with a dedicated specialist, and it offers data conversion when your plan includes it. Bloomerang also sells its own coaching and consulting services. Start there if you mainly need your data converted and your team trained on the product. A consultant is useful when the harder work is your own process: cleaning data, deciding how gifts are coded and building automations and reports around how your team works.
                </p>
              </div>
              <div className="fit2">
                <div>
                  <h3>Bloomerang&apos;s own onboarding and services</h3>
                  <p>Starts from your data and Bloomerang&apos;s best practices. It converts records and trains your team on the product, and it focuses on Bloomerang itself.</p>
                </div>
                <div>
                  <h3>Specialist help from Sage Kite</h3>
                  <p>Starts from your fundraising process and team routines. We clean the data, write gift-entry rules and build acknowledgements, automations and reports. We can work before conversion, alongside it, or long after go-live.</p>
                </div>
              </div>
              <p className="cost-note">
                For a longer comparison, read <a href="https://www.sagekite.com/blog/bloomerang-consultant-vs-bloomerang-services">Bloomerang consultant or Bloomerang&apos;s own services: what each covers</a>.
              </p>
            </div>
          </section>

          {/* NEW / FIX / MIGRATE */}
          <section id="new-fix-migrate">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">Where to start</p>
                <h2>New Bloomerang setup, database cleanup, or moving to Bloomerang</h2>
                <p className="sub">
                  Most nonprofits start in one of three places: a new account, an existing database that needs repair, or a move from spreadsheets or another system. A single fix, such as acknowledgements or gift coding, is a valid project.
                </p>
              </div>
              <ul className="wy3">
                <li className="s dk" style={c('var(--butter)')}>
                  <div className="s-ico">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 3v4M12 17v4M3 12h4M17 12h4" /><circle cx="12" cy="12" r="4" />
                    </svg>
                  </div>
                  <h3>New Bloomerang setup</h3>
                  <p>We agree funds, campaigns and appeals first, write gift-entry and acknowledgement rules, set up Journey Automation for key donor stages and train your staff.</p>
                  <p className="choose"><b>Choose this if</b> you have chosen Bloomerang and want it built around your fundraising from the start.</p>
                </li>
                <li className="s" style={c('var(--coral)')}>
                  <div className="s-ico">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14.7 6.3a4 4 0 0 0 5 5L11 20a2.1 2.1 0 0 1-3-3l8.7-8.7z" transform="translate(-1 0)" /><path d="m5 5 3 3" />
                    </svg>
                  </div>
                  <h3>Database audit and cleanup</h3>
                  <p>We audit records, households, funds and groups, merge duplicates, make coding consistent, rebuild acknowledgements and automations and create dashboards your team uses.</p>
                  <p className="choose"><b>Choose this if</b> your Bloomerang account works but the data and routines have drifted.</p>
                </li>
                <li className="s" style={c('var(--sky)')}>
                  <div className="s-ico">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3 12a9 9 0 0 1 18 0" /><rect x="3" y="12" width="4" height="7" rx="1.5" /><rect x="17" y="12" width="4" height="7" rx="1.5" /><path d="M21 19a3 3 0 0 1-3 3h-3" />
                    </svg>
                  </div>
                  <h3>Moving to Bloomerang</h3>
                  <p>We clean and map your data before conversion, work alongside Bloomerang&apos;s conversion team, check records after import and help you retire the old system once giving reconciles.</p>
                  <p className="choose"><b>Choose this if</b> you are leaving spreadsheets or another database and want the move planned, not improvised.</p>
                </li>
              </ul>
              <p className="cost-note">
                Moving donor data from spreadsheets: when your Bloomerang plan includes data conversion, Bloomerang&apos;s team moves the data after we prepare and check it. When it does not, we scope the import with you in discovery.
              </p>
            </div>
          </section>

          {/* PROCESS */}
          <section className="tint2" id="process">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">Process</p>
                <h2>How a Bloomerang project runs</h2>
                <p className="sub">
                  A Bloomerang project runs in seven steps, from the first conversation to ongoing support. We agree the scope in writing before any build starts, and the timeline depends on the size of the project and the condition of your data.
                </p>
              </div>
              <ol className="proc">
                <li><b>Discovery</b>We review your fundraising process, your data, your Bloomerang plan and who signs off decisions.</li>
                <li><b>Scope</b>We agree deliverables, exclusions and milestones before work starts.</li>
                <li><b>Process map</b>We agree gift entry, coding, acknowledgement and journey rules.</li>
                <li><b>Build</b>We create records, automations, forms and reports, alongside any conversion.</li>
                <li><b>Test</b>We run test gifts through entry, receipt and thank-you.</li>
                <li><b>Handover</b>Your team is trained and receives a written gift-entry guide.</li>
                <li><b>Ongoing support</b>Help with changes and questions after launch, if you want it.</li>
              </ol>
              <div className="need2">
                <div>
                  <h3>What we need from you</h3>
                  <p>Admin access or plan details, exports from your current database or spreadsheets, your funds, campaigns and appeals, current thank-you letters and receipts, and one person who owns fundraising decisions.</p>
                </div>
                <div>
                  <h3>What you receive</h3>
                  <p>Clean, de-duplicated records and households, consistent coding, tested acknowledgements, Journey Automations for key stages, board and team dashboards, and training with a written guide.</p>
                </div>
              </div>
            </div>
          </section>

          {/* PROOF / WALKTHROUGH */}
          <section id="proof">
            <div className="wrap">
              <div className="sec-head">
                <span className="sample-tag">Sample walkthrough &middot; sample data, not a client project</span>
                <h2>A sample Bloomerang workflow: online gift to report</h2>
                <p className="sub">This is the kind of journey we build and test. The records below are made up.</p>
              </div>
              <ol className="walk">
                <li className="pstep"><span className="num">1</span><h3>Gift form submitted</h3><p><i>Sample Donor</i> gives online and the gift arrives in Bloomerang.</p></li>
                <li className="pstep"><span className="num">2</span><h3>Gift recorded and coded</h3><p>The gift lands on the right fund, campaign and appeal under one household record.</p></li>
                <li className="pstep"><span className="num">3</span><h3>Receipt and thank-you sent</h3><p>A receipt goes out and a thank-you task is assigned. A first-time donor enters a welcome journey.</p></li>
                <li className="pstep"><span className="num">4</span><h3>Report updated</h3><p>The gift appears in the board report and the retention dashboard.</p></li>
              </ol>
              <p className="proof-note">This illustrates how we test a workflow. It is not the result of a client project.</p>
              <div className="cta-row">
                <Link href="/contact" className="btn">Discuss your project</Link>
              </div>
            </div>
          </section>

          {/* IS BLOOMERANG RIGHT FOR YOU */}
          <section className="tint2" id="is-bloomerang-right">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">Choosing a platform</p>
                <h2>Is Bloomerang right for your nonprofit?</h2>
                <p className="sub">
                  Bloomerang usually suits small and mid-sized nonprofits in the United States and Canada that raise most funds from individuals and want one system for donors, giving, email and volunteers. If you are not sure, we say so in discovery.
                </p>
              </div>
              <div className="fit2">
                <div>
                  <h3>Usually a good fit</h3>
                  <p>Nonprofits that raise most of their income from individual donors and want donor records, online giving and communications in one place.</p>
                </div>
                <div>
                  <h3>Worth comparing first</h3>
                  <p>Organisations outside the United States and Canada should check availability first. Organisations with a trading arm, product-style memberships or B2B sales may need a general-purpose CRM alongside Bloomerang.</p>
                </div>
              </div>
            </div>
          </section>

          {/* SPECIALIST */}
          <section id="specialist">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">Specialist help</p>
                <h2>Why hire a Bloomerang specialist?</h2>
                <p className="sub">
                  A Bloomerang specialist designs your donor process before building it. Bloomerang will store and report whatever your team enters, so the value is in deciding how gifts are coded, thanked and tracked. It is worth paying for when the data is messy, the team is small, or the setup was never written down.
                </p>
              </div>
              <ul className="scope">
                <li><h3>Process design first</h3><p>Gift-entry and acknowledgement rules are agreed before any setting is changed.</p></li>
                <li><h3>Cleaner data</h3><p>Duplicates merged and coding made consistent, so reports can be trusted.</p></li>
                <li><h3>Tested before donors see it</h3><p>Test gifts run through entry, receipt and thank-you.</p></li>
                <li><h3>Less manual admin</h3><p>Predictable steps such as receipts and welcome emails run on their own.</p></li>
                <li><h3>A clear handover</h3><p>Training and a written gift-entry guide, so new staff can follow the rules.</p></li>
                <li><h3>Support after launch</h3><p>Help with changes as your fundraising evolves, if you want it.</p></li>
              </ul>
            </div>
          </section>

          {/* COST */}
          <section className="tint2" id="cost">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">Cost</p>
                <h2>What affects the cost of a Bloomerang setup</h2>
                <p className="sub">
                  The price depends on the scope of the project, and we share it once the scope is known. These are the main factors.
                </p>
              </div>
              <ul className="costs">
                <li><b>Condition of the data</b>Duplicates, households and inconsistent coding take longer to untangle.</li>
                <li><b>Funds, campaigns and appeals</b>How many need rules, and how far past years need recoding.</li>
                <li><b>Automations and acknowledgements</b>How many journeys, letters and receipts are built and tested.</li>
                <li><b>Forms and integrations</b>Donation forms, QuickBooks, email and other connections.</li>
                <li><b>Conversion</b>Whether a move from another system is part of the project.</li>
                <li><b>Training and support</b>Team size and whether you want ongoing help.</li>
              </ul>
              <p className="cost-note">
                Your Bloomerang subscription and any conversion fees are paid to Bloomerang and are separate from our work. For what Bloomerang itself charges, read <a href="https://www.sagekite.com/blog/bloomerang-pricing">how much Bloomerang costs, including onboarding and data conversion</a>.
              </p>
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
                <h2>Bloomerang setup FAQs</h2>
              </div>
              <div className="faqs">
                <div className="faq-item">
                  <h3>What does a Bloomerang consultant do?</h3>
                  <p>A Bloomerang consultant sets up and runs Bloomerang around how your nonprofit raises money. We start by mapping the donor journey, then build the records, gift coding, acknowledgements, automations and reports to match.</p>
                </div>
                <div className="faq-item">
                  <h3>Should we hire a Bloomerang consultant or use Bloomerang&apos;s own services?</h3>
                  <p>Use Bloomerang&apos;s onboarding and conversion services when you mainly need your data moved and your team trained on the product. Hire a consultant when the harder work is cleaning data, writing gift-entry rules and building automations and reports. The two can work together. See <a href="https://www.sagekite.com/blog/bloomerang-consultant-vs-bloomerang-services">the full comparison</a>.</p>
                </div>
                <div className="faq-item">
                  <h3>Doesn&apos;t Bloomerang already include onboarding?</h3>
                  <p>Yes. Bloomerang includes onboarding with a dedicated specialist, and a conversion project manager when your plan includes data conversion. We work around that on data preparation, process design, automations, reports and staff adoption.</p>
                </div>
                <div className="faq-item">
                  <h3>How much does a Bloomerang setup cost?</h3>
                  <p>It depends on the scope: the condition of your data, how many funds and journeys need building, and whether a conversion is involved. We share the price once the scope is known. Your Bloomerang subscription is separate.</p>
                </div>
                <div className="faq-item">
                  <h3>Can you move our donor data from spreadsheets into Bloomerang?</h3>
                  <p>Yes. We clean and map the spreadsheets first. When your plan includes data conversion, Bloomerang&apos;s team moves the data and we check the records afterwards. Otherwise we scope the import with you in discovery.</p>
                </div>
                <div className="faq-item">
                  <h3>Can you clean up an existing Bloomerang database?</h3>
                  <p>Yes. We audit records, households, funds and groups, merge duplicates, write coding rules and rebuild the parts that are not working.</p>
                </div>
                <div className="faq-item">
                  <h3>Can you set up Journey Automation in Bloomerang?</h3>
                  <p>Yes, for moments such as welcoming first-time donors, re-engaging lapsed donors and thanking monthly givers. What is available depends on your Bloomerang plan.</p>
                </div>
                <div className="faq-item">
                  <h3>Can you connect Bloomerang to QuickBooks?</h3>
                  <p>Yes. We set up the connection and agree how gifts and funds map to your accounts.</p>
                </div>
                <div className="faq-item">
                  <h3>Which Bloomerang products do we need?</h3>
                  <p>Bloomerang sells its CRM, Fundraising and Volunteer products separately or together. We recommend the smallest set that fits how you raise money.</p>
                </div>
                <div className="faq-item">
                  <h3>How long does a Bloomerang project take?</h3>
                  <p>It depends on the condition of your data, the scope and any conversion running alongside. The written scope sets milestones before work starts. For what to prepare, read <a href="https://www.sagekite.com/blog/bloomerang-implementation-timeline">Bloomerang implementation: timeline and what to prepare</a>.</p>
                </div>
                <div className="faq-item">
                  <h3>Is Bloomerang available outside the United States and Canada?</h3>
                  <p>Bloomerang is built for nonprofits in the United States and Canada, so check availability before you commit. If it is not available where you are, we can help you choose another platform. More in <a href="https://www.sagekite.com/blog/bloomerang-canada-outside-us">Is Bloomerang available in Canada and outside the US?</a></p>
                </div>
                <div className="faq-item">
                  <h3>How is your training different from Bloomerang&apos;s?</h3>
                  <p>Bloomerang provides training on the product. Ours is built around your own gift-entry rules, funds and routines, and comes with a written guide your team can follow.</p>
                </div>
                <div className="faq-item">
                  <h3>Which parts stay manual?</h3>
                  <p>Donor conversations, major-gift decisions and personal stewardship stay with your team. We automate the predictable steps.</p>
                </div>
                <div className="faq-item">
                  <h3>What happens after the project?</h3>
                  <p>You own the account and receive training and a written gift-entry guide. We can stay on to support changes if you want that.</p>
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
                  <a href="https://www.sagekite.com/blog/bloomerang-setup-guide-small-nonprofits">
                    Bloomerang setup guide for small nonprofits
                    <span>A step-by-step approach to your first setup.</span>
                  </a>
                </li>
                <li>
                  <a href="https://www.sagekite.com/blog/bloomerang-implementation-timeline">
                    Bloomerang implementation: timeline and what to prepare
                    <span>What to have ready before you start.</span>
                  </a>
                </li>
                <li>
                  <a href="https://www.sagekite.com/blog/bloomerang-funds-campaigns-appeals">
                    Funds, campaigns and appeals in Bloomerang
                    <span>A coding guide for consistent gift entry.</span>
                  </a>
                </li>
                <li>
                  <a href="https://www.sagekite.com/blog/bloomerang-consultant-vs-bloomerang-services">
                    Bloomerang consultant or Bloomerang&apos;s own services
                    <span>What each covers.</span>
                  </a>
                </li>
                <li>
                  <a href="https://www.sagekite.com/blog/bloomerang-pricing">
                    How much does Bloomerang cost?
                    <span>Pricing, onboarding and data conversion costs.</span>
                  </a>
                </li>
                <li>
                  <a href="https://www.sagekite.com/blog/best-bloomerang-setup-service-providers">
                    Best Bloomerang setup service providers
                    <span>How to compare the options.</span>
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
              <h2>Get Your Bloomerang Built Around How You Raise Money.</h2>
              <p className="sub">
                Describe how gifts are entered and thanked today and we will tell you what we would map first and whether we are a good fit.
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