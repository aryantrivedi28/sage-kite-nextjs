import React from 'react';
import Link from 'next/link';
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from '@/content/share-image';

const PAGE_URL = "https://www.sagekite.com/platforms/mindbody";

export const metadata: Metadata = {
  title: "Mindbody Setup Services & Consultant for Studios | Sage Kite",
  description: "Mindbody setup services for studios, spas and gyms: pricing options, booking, automations, client migration and staff training. Talk to a Mindbody consultant.",
  keywords: ["Mindbody consultant", "Mindbody setup", "Mindbody marketing automation", "Mindbody lead management", "Mindbody for studios", "fitness studio CRM"],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "website",
    siteName: "Sage Kite",
    url: PAGE_URL,
    title: "Mindbody Setup Services & Consultant for Studios | Sage Kite",
    description: "Mindbody setup services for studios, spas and gyms: pricing options, booking, automations, client migration and staff training. Talk to a Mindbody consultant.",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "Mindbody Setup Services & Consultant for Studios | Sage Kite",
    description: "Mindbody setup services for studios, spas and gyms: pricing options, booking, automations, client migration and staff training. Talk to a Mindbody consultant.",
    images: DEFAULT_TWITTER_IMAGES,
  },
};

const c = (color: string) => ({ ['--c' as string]: color } as React.CSSProperties);

export default function MindbodyPage() {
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
        "@id": "https://www.sagekite.com/platforms/mindbody/#webpage",
        "url": PAGE_URL,
        "name": "Mindbody setup and consulting services | Sage Kite",
        "description": "Mindbody setup services for studios, spas and gyms: pricing options, booking, automations, client migration and staff training. Talk to a Mindbody consultant.",
        "isPartOf": { "@id": "https://www.sagekite.com/#website" },
        "about": { "@id": "https://www.sagekite.com/platforms/mindbody/#service" },
        "breadcrumb": { "@id": "https://www.sagekite.com/platforms/mindbody/#breadcrumb" },
        "inLanguage": "en"
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.sagekite.com/platforms/mindbody/#breadcrumb",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.sagekite.com/" },
          { "@type": "ListItem", "position": 2, "name": "Platforms", "item": "https://www.sagekite.com/platforms" },
          { "@type": "ListItem", "position": 3, "name": "Mindbody" }
        ]
      },
      {
        "@type": "Service",
        "@id": "https://www.sagekite.com/platforms/mindbody/#service",
        "name": "Mindbody setup and consulting services",
        "serviceType": "Mindbody setup and consulting",
        "description": "Mindbody setup, account clean-up, client migration and staff training for fitness and wellness studios, spas and gyms.",
        "provider": { "@id": "https://www.sagekite.com/#organization" },
        "areaServed": [
          { "@type": "Country", "name": "United States" },
          { "@type": "Country", "name": "Canada" },
          { "@type": "Country", "name": "United Kingdom" }
        ],
        "audience": [
          { "@type": "Audience", "audienceType": "Fitness studios and gyms" },
          { "@type": "Audience", "audienceType": "Yoga and pilates studios" },
          { "@type": "Audience", "audienceType": "Spas and wellness centres" }
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "What we implement in Mindbody",
          "itemListElement": [
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Services, pricing options and contracts" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Online booking" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Lead management" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Intro offer conversion" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Automated campaigns" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Retention and win-back" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Front desk assistant (Messenger[ai])" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Payments and membership billing" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Reporting and staff training" } }
          ]
        }
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.sagekite.com/platforms/mindbody/#faq",
        "isPartOf": { "@id": "https://www.sagekite.com/#website" },
        "about": { "@id": "https://www.sagekite.com/platforms/mindbody/#service" },
        "inLanguage": "en",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What does a Mindbody consultant do?",
            "acceptedAnswer": { "@type": "Answer", "text": "A Mindbody consultant sets up and improves your account around how your studio sells. We map the path from first visit to renewal, then configure pricing, booking, follow-up, campaigns and reports to match, and train your team." }
          },
          {
            "@type": "Question",
            "name": "Doesn't Mindbody include onboarding?",
            "acceptedAnswer": { "@type": "Answer", "text": "Yes. Mindbody includes onboarding on every plan, with a specialist who helps configure the account, bring in client information and train staff. We focus on the business side: your process, pricing structure, follow-up and reports. Many studios use both." }
          },
          {
            "@type": "Question",
            "name": "Who can move our memberships and client data into Mindbody?",
            "acceptedAnswer": { "@type": "Answer", "text": "We can. We clean the data first, map your pricing and memberships to Mindbody, check what can transfer and verify the records after import. Autopay transfer depends on your payment processor, so we confirm it in discovery." }
          },
          {
            "@type": "Question",
            "name": "Can you set up Mindbody for more than one location?",
            "acceptedAnswer": { "@type": "Answer", "text": "Multi-location accounts add decisions about shared pricing, staff and reporting. Tell us how many locations you run and how they share clients, and we will tell you how we can help and scope it once we understand the setup." }
          },
          {
            "@type": "Question",
            "name": "How much does Mindbody setup help cost?",
            "acceptedAnswer": { "@type": "Answer", "text": "It depends on the scope: locations, pricing options, data to move, the plan you are on and how much follow-up you want built. We share the price once the scope is known. Mindbody's own subscription fees are separate." }
          },
          {
            "@type": "Question",
            "name": "Can you clean up an existing Mindbody account?",
            "acceptedAnswer": { "@type": "Answer", "text": "Yes. We audit the account, retire outdated pricing and offers, rebuild lead and retention follow-up where your plan supports it, and document what we change." }
          },
          {
            "@type": "Question",
            "name": "How long does a Mindbody setup take?",
            "acceptedAnswer": { "@type": "Answer", "text": "It depends on the number of locations, services and the follow-up you want. We set milestones and dates in the proposal once we know the scope." }
          },
          {
            "@type": "Question",
            "name": "Can you set up intro offer follow-up?",
            "acceptedAnswer": { "@type": "Answer", "text": "Yes. We build the welcome message, the check-in after the first visit and the timed membership offer, then test the journey end to end." }
          },
          {
            "@type": "Question",
            "name": "Which Mindbody plan do we need?",
            "acceptedAnswer": { "@type": "Answer", "text": "The smallest plan that covers what you need to sell and retain clients. Some tools, such as automated campaigns and lead management, depend on the plan. We check this before we design anything." }
          },
          {
            "@type": "Question",
            "name": "Can you train our staff?",
            "acceptedAnswer": { "@type": "Answer", "text": "Yes. Handover includes training for your team and written documentation of the setup." }
          },
          {
            "@type": "Question",
            "name": "Do I need a consultant to implement Mindbody?",
            "acceptedAnswer": { "@type": "Answer", "text": "Not always. If you only need the software configured, Mindbody's onboarding may be enough. A consultant helps most when your process, pricing or follow-up needs design." }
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
          .mindbody-page {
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
          .mindbody-page * { box-sizing: border-box; }
          .mindbody-page h1,
          .mindbody-page h2,
          .mindbody-page h3 {
            line-height: 1.08;
            letter-spacing: -0.02em;
            margin: 0;
            font-weight: 800;
          }
          .mindbody-page h2 { font-size: clamp(1.9rem, 3.6vw, 3rem); max-width: 17em; }
          .mindbody-page h3 { font-size: 1.25rem; letter-spacing: -0.01em; }
          .mindbody-page p { margin: 0; }
          .mindbody-page .wrap { width: min(1120px, 100% - 48px); margin-inline: auto; }
          .mindbody-page .label {
            font-size: 0.82rem;
            font-weight: 700;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            color: var(--sage);
            margin-bottom: 14px;
          }
          .mindbody-page .sub {
            font-size: 1.1rem;
            color: #3d5262;
            max-width: 40em;
            margin-top: 18px;
          }
          .mindbody-page section { padding: clamp(64px, 9vw, 112px) 0; }
          .mindbody-page .btn {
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
          .mindbody-page .btn:hover { transform: translateY(-2px); }
          .mindbody-page .btn-light {
            background: transparent;
            color: #fff;
            border: 2px solid rgba(255, 255, 255, 0.7);
            box-shadow: none;
          }
          .mindbody-page .btn-light:hover { background: rgba(255, 255, 255, 0.12); }
          .mindbody-page .text-link {
            font-weight: 700;
            text-decoration: underline;
            text-decoration-thickness: 2px;
            text-underline-offset: 5px;
            color: var(--ink);
          }
          .mindbody-page .cta-row {
            display: flex;
            flex-wrap: wrap;
            gap: 14px 26px;
            align-items: center;
            margin-top: 30px;
          }
          .mindbody-page .sec-head { max-width: 46em; }
          .mindbody-page .sec-head .sub { margin-top: 14px; }

          /* Hero */
          .mindbody-page .hero { padding: clamp(48px, 7vw, 96px) 0 clamp(56px, 8vw, 104px); position: relative; overflow: hidden; }
          .mindbody-page .hero-grid {
            display: grid;
            grid-template-columns: 1.05fr 0.95fr;
            gap: clamp(32px, 5vw, 72px);
            align-items: center;
          }
          .mindbody-page .hero h1 { font-size: clamp(2.1rem, 4.2vw, 3.4rem); margin-bottom: 22px; }
          .mindbody-page .hero .lede { font-size: 1.08rem; color: #3d5262; max-width: 34em; }
          .mindbody-page .sm-print { font-size: 0.85rem; color: #4b6173; margin-top: 22px; }
          .mindbody-page .hero-visual {
            position: relative;
            background: var(--pale-sage);
            padding: 34px 28px 48px;
            clip-path: polygon(0 0, 88% 0, 100% 12%, 100% 100%, 0 100%);
          }
          .mindbody-page .ui {
            background: #fff;
            border-radius: 10px;
            padding: 16px 18px;
            box-shadow: 6px 6px 0 var(--light-sage);
            font-size: 0.85rem;
          }
          .mindbody-page .ui-title { display: flex; justify-content: space-between; font-weight: 700; margin-bottom: 12px; }
          .mindbody-page .hv-pipeline { width: 84%; }
          .mindbody-page .hv-flow { width: 72%; margin: -18px 0 0 auto; position: relative; }
          .mindbody-page .hv-revenue { width: 58%; margin-top: 16px; position: relative; }
          .mindbody-page .bar-row { display: grid; grid-template-columns: 92px 1fr 30px; gap: 10px; align-items: center; margin: 8px 0; }
          .mindbody-page .track-bar { height: 8px; background: #ecefe9; border-radius: 6px; overflow: hidden; }
          .mindbody-page .fill { display: block; height: 100%; width: var(--w); background: var(--sage); border-radius: 6px; }
          .mindbody-page .bar-row.won .fill { background: var(--coral); }
          .mindbody-page .flow-list { list-style: none; margin: 0; padding: 0; }
          .mindbody-page .flow-list li { display: flex; align-items: center; gap: 10px; padding: 5px 0; position: relative; }
          .mindbody-page .flow-list li + li:before {
            content: "";
            position: absolute;
            left: 4px;
            top: -9px;
            height: 14px;
            border-left: 2px solid var(--light-sage);
          }
          .mindbody-page .dot { width: 10px; height: 10px; border-radius: 50%; background: var(--sky); flex: none; }
          .mindbody-page .hv-caption { position: absolute; right: 24px; bottom: 12px; font-size: 0.72rem; color: var(--sage); }

          /* Tint section */
          .mindbody-page .tint2 { background: var(--pale-sage); }

          /* Scope list */
          .mindbody-page .scope {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 18px;
            margin-top: 36px;
            list-style: none;
            padding: 0;
          }
          .mindbody-page .scope li {
            background: #fff;
            border-radius: 14px;
            padding: 20px 20px 22px;
            border-left: 6px solid var(--sage);
            box-shadow: 4px 4px 0 var(--light-sage);
          }
          .mindbody-page .scope li:nth-child(3n+2) { border-left-color: var(--coral); }
          .mindbody-page .scope li:nth-child(3n) { border-left-color: var(--sky); }
          .mindbody-page .scope h3 { font-size: 1.02rem; margin-bottom: 6px; }
          .mindbody-page .scope p { font-size: 0.92rem; color: #3d5262; }
          .mindbody-page .cost-note {
            margin-top: 24px;
            max-width: 52em;
            font-size: 0.97rem;
            color: #3d5262;
          }
          .mindbody-page .cost-note a { font-weight: 700; }

          /* Fit2 */
          .mindbody-page .fit2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 34px; }
          .mindbody-page .fit2 > div {
            background: #fff;
            border-radius: 14px;
            padding: 22px 24px;
            box-shadow: 4px 4px 0 var(--light-sage);
          }
          .mindbody-page .fit2 h3 { font-size: 1.02rem; margin-bottom: 8px; }
          .mindbody-page .fit2 p { font-size: 0.94rem; color: #3d5262; }

          /* wy3 */
          .mindbody-page .wy3 {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 20px;
            margin-top: 40px;
            list-style: none;
            padding: 0;
          }
          .mindbody-page .wy3 .s {
            background: #fff;
            border-radius: 16px;
            padding: 26px 24px 28px;
            border-top: 6px solid var(--c);
            box-shadow: 5px 5px 0 var(--light-sage);
          }
          .mindbody-page .s-ico {
            width: 54px;
            height: 54px;
            border-radius: 14px;
            background: var(--c);
            color: #fff;
            display: grid;
            place-items: center;
            margin-bottom: 16px;
          }
          .mindbody-page .s.dk .s-ico { color: var(--ink); }
          .mindbody-page .wy3 .s h3 { margin: 2px 0 10px; }
          .mindbody-page .wy3 .s p { color: #3d5262; font-size: 0.96rem; }
          .mindbody-page .wy3 .choose {
            margin-top: 14px;
            padding-top: 14px;
            border-top: 1px solid var(--light-sage);
            font-size: 0.92rem;
          }
          .mindbody-page .wy3 .choose b { color: var(--dark-sage); }

          /* Process */
          .mindbody-page .proc {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 28px 24px;
            margin-top: 40px;
            list-style: none;
            padding: 0;
            counter-reset: p;
          }
          .mindbody-page .proc li {
            position: relative;
            padding-left: 52px;
            font-size: 0.95rem;
            color: #3d5262;
          }
          .mindbody-page .proc li:before {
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
          .mindbody-page .proc li b { display: block; color: var(--ink); font-size: 1.05rem; margin-bottom: 2px; }
          .mindbody-page .need2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 40px; }
          .mindbody-page .need2 div { background: var(--pale-sage); border-radius: 14px; padding: 22px 24px; }
          .mindbody-page .tint2 .need2 div { background: #fff; }
          .mindbody-page .need2 h3 { font-size: 1rem; margin-bottom: 8px; }
          .mindbody-page .need2 p { font-size: 0.94rem; color: #3d5262; }

          /* Sample tag */
          .mindbody-page .sample-tag {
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
          .mindbody-page .walk {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 34px;
            margin-top: 40px;
            list-style: none;
            padding: 0;
          }
          .mindbody-page .walk .pstep {
            position: relative;
            background: #fff;
            border-radius: 14px;
            padding: 44px 18px 22px;
            border-top: 6px solid var(--sky);
            box-shadow: 5px 5px 0 var(--light-sage);
            font-size: 0.84rem;
          }
          .mindbody-page .walk .pstep:nth-child(2) { border-top-color: var(--sage); }
          .mindbody-page .walk .pstep:nth-child(3) { border-top-color: var(--coral); }
          .mindbody-page .walk .pstep:nth-child(4) { border-top-color: var(--butter); }
          .mindbody-page .walk .num {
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
          .mindbody-page .walk .pstep:nth-child(2) .num { background: var(--sage); }
          .mindbody-page .walk .pstep:nth-child(3) .num { background: var(--coral); }
          .mindbody-page .walk .pstep:nth-child(4) .num { background: var(--butter); color: var(--ink); }
          .mindbody-page .walk .pstep:not(:last-child):after {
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
          .mindbody-page .walk .pstep h3 { font-size: 1.02rem; margin-bottom: 6px; }
          .mindbody-page .walk .pstep p { font-size: 0.9rem; color: #3d5262; }
          .mindbody-page .proof-note {
            font-size: 0.88rem;
            color: #4b6173;
            margin-top: 26px;
            max-width: 52em;
          }

          /* Costs */
          .mindbody-page .costs {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 14px 28px;
            margin-top: 34px;
            list-style: none;
            padding: 0;
          }
          .mindbody-page .costs li {
            padding: 14px 0 14px 18px;
            border-left: 5px solid var(--butter);
            font-size: 0.95rem;
            color: #3d5262;
          }
          .mindbody-page .costs li b { display: block; color: var(--ink); }

          /* FAQs */
          .mindbody-page .faqs {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 18px 36px;
            margin-top: 36px;
          }
          .mindbody-page .faqs .faq-item {
            background: #fff;
            border-radius: 14px;
            padding: 22px 24px;
            box-shadow: 4px 4px 0 var(--light-sage);
          }
          .mindbody-page .faq-item h3 { font-size: 1.08rem; margin-bottom: 8px; }
          .mindbody-page .faq-item p { font-size: 0.96rem; color: #3d5262; }
          .mindbody-page .faq-item a { font-weight: 700; }

          /* Related */
          .mindbody-page .rel {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 18px;
            margin-top: 30px;
            list-style: none;
            padding: 0;
          }
          .mindbody-page .rel a {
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
          .mindbody-page .rel a span {
            display: block;
            font-weight: 400;
            font-size: 0.9rem;
            color: #3d5262;
            margin-top: 4px;
          }

          /* Enquiry */
          .mindbody-page .enq { background: var(--dark-sage); color: #f1f3ec; }
          .mindbody-page .enq h2 { color: #fff; }
          .mindbody-page .enq .sub { color: #cfd8cc; }
          .mindbody-page .enq .label { color: var(--butter); }
          .mindbody-page .cta-final { max-width: 720px; }
          .mindbody-page .cta-final .cta-row { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 24px; }

          /* Responsive */
          @media (max-width: 1000px) {
            .mindbody-page .hero-grid { grid-template-columns: 1fr; }
            .mindbody-page .scope { grid-template-columns: 1fr 1fr; }
            .mindbody-page .wy3 { grid-template-columns: 1fr; }
            .mindbody-page .proc { grid-template-columns: 1fr 1fr; }
            .mindbody-page .need2 { grid-template-columns: 1fr; }
            .mindbody-page .walk { grid-template-columns: 1fr 1fr; gap: 34px 26px; }
            .mindbody-page .walk .pstep:nth-child(2):after { display: none; }
            .mindbody-page .costs { grid-template-columns: 1fr; }
            .mindbody-page .faqs { grid-template-columns: 1fr; }
            .mindbody-page .rel { grid-template-columns: 1fr; }
          }
          @media (max-width: 680px) {
            .mindbody-page .scope { grid-template-columns: 1fr; }
            .mindbody-page .fit2 { grid-template-columns: 1fr; }
            .mindbody-page .walk { grid-template-columns: 1fr; }
            .mindbody-page .walk .pstep:after { display: none !important; }
            .mindbody-page .proc { grid-template-columns: 1fr; }
          }
          @media (max-width: 560px) {
            .mindbody-page { font-size: 16px; }
            .mindbody-page .hero-visual { padding: 24px 16px 40px; }
            .mindbody-page .hv-pipeline { width: 100%; }
            .mindbody-page .hv-flow { width: 92%; }
            .mindbody-page .hv-revenue { width: 80%; }
            .mindbody-page .bar-row { grid-template-columns: 78px 1fr 24px; }
          }
        ` }} />

        <div className="mindbody-page">
          {/* HERO */}
          <section className="hero">
            <div className="wrap hero-grid">
              <div className="hero-copy">
                <p className="label">Mindbody setup service &middot; fitness and wellness studios</p>
                <h1>Mindbody setup and consulting services</h1>
                <p className="lede">
                  Sage Kite is a Mindbody consultant for studios, gyms and spas. We set up new Mindbody accounts, fix messy ones and move your clients and memberships across. Pricing options, online booking, intro-offer follow-up, automations, reports and staff training are all built around how your studio sells.
                </p>
                <div className="cta-row">
                  <Link href="/contact" className="btn">Discuss your project</Link>
                  <a href="#what-we-set-up" className="text-link">See what&apos;s included</a>
                </div>
                <p className="sm-print">For studios, spas and gyms in the United States, Canada, the UK and beyond.</p>
              </div>
              <div className="hero-visual" aria-hidden="true">
                <div className="ui hv-pipeline">
                  <div className="ui-title">Intro offer to member <b>Example</b></div>
                  <div className="bar-row"><span>Lead</span><div className="track-bar"><span className="fill" style={{ ['--w' as string]: '90%' }} /></div><b>01</b></div>
                  <div className="bar-row"><span>Intro offer</span><div className="track-bar"><span className="fill" style={{ ['--w' as string]: '68%' }} /></div><b>02</b></div>
                  <div className="bar-row"><span>First visit</span><div className="track-bar"><span className="fill" style={{ ['--w' as string]: '50%' }} /></div><b>03</b></div>
                  <div className="bar-row won"><span>Membership</span><div className="track-bar"><span className="fill" style={{ ['--w' as string]: '30%' }} /></div><b>04</b></div>
                </div>
                <div className="ui hv-flow">
                  <div className="ui-title">Follow-up <b>Example</b></div>
                  <ul className="flow-list">
                    <li><span className="dot" />Intro offer purchased</li>
                    <li><span className="dot" />Welcome message sent</li>
                    <li><span className="dot" />Check-in after first visit</li>
                    <li><span className="dot" />Membership offer timed</li>
                    <li><span className="dot" style={{ background: 'var(--coral)' }} />Renewal reminder set</li>
                  </ul>
                </div>
                <div className="ui hv-revenue">
                  <div className="ui-title">Reporting <b>Example</b></div>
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
                <h2>Why Mindbody studios hire a consultant</h2>
                <p className="sub">
                  Most Mindbody problems are setup problems, not software problems. Intro offers that do not convert, leads that never reach Mindbody and reports nobody reads usually trace back to how the account was configured. A Mindbody consultant fixes the setup so the software supports how you actually sell.
                </p>
              </div>
              <ul className="scope">
                <li><h3>Intro offers that do not convert</h3><p>People buy the intro offer, then nothing follows. We build the welcome and check-in journey that turns first visits into memberships.</p></li>
                <li><h3>Leads that never reach Mindbody</h3><p>Enquiries sit in inboxes or other tools. We connect lead capture to Mindbody so each lead has an owner and a next step.</p></li>
                <li><h3>Too many old pricing options</h3><p>Years of one-off offers make the front desk slow and clients confused. We retire what is outdated and structure what is left.</p></li>
                <li><h3>Members who leave quietly</h3><p>Nobody notices an attendance drop until the cancellation arrives. We set up alerts and win-back messages for slipping and expiring members.</p></li>
                <li><h3>Marketing that is one newsletter</h3><p>Every client gets the same message. We segment email and text by attendance and membership status where your plan supports it.</p></li>
                <li><h3>Reports nobody reads</h3><p>Dashboards exist but nobody trusts them. We set up the numbers you actually review, on data you can rely on.</p></li>
              </ul>
            </div>
          </section>

          {/* WHAT WE BUILD */}
          <section id="what-we-set-up">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">What setup covers</p>
                <h2>Mindbody setup service for fitness and wellness studios</h2>
                <p className="sub">
                  Our Mindbody setup service covers the parts of Mindbody that decide how clients book, pay and come back. The exact scope depends on your studio, your plan and what is already in the account. We agree the list with you before work starts.
                </p>
              </div>
              <ul className="scope">
                <li><h3>Services, pricing options and contracts</h3><p>Classes, appointments, memberships, packages and the pricing structure behind them.</p></li>
                <li><h3>Online booking</h3><p>Booking on your website and the Mindbody app, connected to your services and schedule.</p></li>
                <li><h3>Lead management</h3><p>A pipeline and follow-up tasks, where your Mindbody plan includes lead management.</p></li>
                <li><h3>Intro offer conversion</h3><p>A welcome journey, check-ins and a timed membership offer.</p></li>
                <li><h3>Automated campaigns</h3><p>Email and text segmented by attendance and membership, where your plan supports it.</p></li>
                <li><h3>Retention and win-back</h3><p>Alerts for attendance drops and expiring memberships, with a message ready to send.</p></li>
                <li><h3>Front desk assistant</h3><p>Messenger[ai] configured with your rules and limits, where your plan includes it.</p></li>
                <li><h3>Payments and membership billing</h3><p>Autopay, cancellation policies and retail items.</p></li>
                <li><h3>Reporting and staff training</h3><p>The reports you review each week, and training so your team can run the setup.</p></li>
              </ul>
              <p className="cost-note">Your website design is not part of this service. We connect Mindbody booking to the site you already have.</p>
            </div>
          </section>

          {/* NEW / FIX / MIGRATE */}
          <section className="tint2" id="new-fix-migrate">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">Where to start</p>
                <h2>New Mindbody setup, fixing an account, or moving to Mindbody</h2>
                <p className="sub">
                  Most studios start in one of three places: a new account, an existing account that has grown messy, or a move from another system. You can start with any of them, and a single broken workflow is a valid project.
                </p>
              </div>
              <ul className="wy3">
                <li className="s dk" style={c('var(--butter)')}>
                  <div className="s-ico">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 3v4M12 17v4M3 12h4M17 12h4" /><circle cx="12" cy="12" r="4" />
                    </svg>
                  </div>
                  <h3>New Mindbody setup</h3>
                  <p>For a studio opening or launching on Mindbody. We plan services and pricing, set up online booking, build intro-offer follow-up and train your front desk.</p>
                  <p className="choose"><b>Choose this if</b> you are starting from nothing and want the account to match how you sell.</p>
                </li>
                <li className="s" style={c('var(--coral)')}>
                  <div className="s-ico">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14.7 6.3a4 4 0 0 0 5 5L11 20a2.1 2.1 0 0 1-3-3l8.7-8.7z" transform="translate(-1 0)" /><path d="m5 5 3 3" />
                    </svg>
                  </div>
                  <h3>Fixing an existing account</h3>
                  <p>For an account that is in use but cluttered or underperforming. We audit it, retire old pricing, rebuild lead and retention journeys and fix the reports.</p>
                  <p className="choose"><b>Choose this if</b> people work around Mindbody instead of with it.</p>
                </li>
                <li className="s" style={c('var(--sky)')}>
                  <div className="s-ico">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3 12a9 9 0 0 1 18 0" /><rect x="3" y="12" width="4" height="7" rx="1.5" /><rect x="17" y="12" width="4" height="7" rx="1.5" /><path d="M21 19a3 3 0 0 1-3 3h-3" />
                    </svg>
                  </div>
                  <h3>Moving to Mindbody</h3>
                  <p>For studios leaving another system. We clean your data first, map pricing and memberships, check what can transfer and verify the records after import.</p>
                  <p className="choose"><b>Choose this if</b> you are switching software and need clients and memberships moved with care.</p>
                </li>
              </ul>
            </div>
          </section>

          {/* PROCESS */}
          <section id="process">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">Process</p>
                <h2>How a Mindbody implementation runs</h2>
                <p className="sub">
                  A Mindbody implementation runs in six steps, from a first conversation to a trained team. We agree the scope in writing before any build work starts, and dates depend on the size of the project.
                </p>
              </div>
              <ol className="proc">
                <li><b>Discovery</b>We learn how your studio sells, books and retains clients, and what is not working.</li>
                <li><b>Proposal</b>We agree what is included and what is not, and share the price once the scope is known.</li>
                <li><b>Journey map</b>We map the path from first enquiry to renewal.</li>
                <li><b>Build</b>We configure Mindbody, the follow-up and any data migration.</li>
                <li><b>Test</b>We run each journey end to end and fix what we find.</li>
                <li><b>Handover</b>Your team is trained and you receive documentation. Ongoing support is available if you want it.</li>
              </ol>
              <div className="need2">
                <div>
                  <h3>What we need from you</h3>
                  <p>Admin access (or your plan choice if you are new), your services and prices, exports from any old system, your current client messages and one person who signs off.</p>
                </div>
                <div>
                  <h3>What you receive</h3>
                  <p>Clean pricing and contracts, working online booking, lead capture, campaigns, reports and staff training.</p>
                </div>
              </div>
            </div>
          </section>

          {/* ONBOARDING */}
          <section className="tint2" id="onboarding">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">Mindbody onboarding</p>
                <h2>Mindbody onboarding and what a consultant adds</h2>
                <p className="sub">
                  Mindbody includes onboarding with every plan, and it helps you get the software configured, your client data in and your staff trained. A consultant works on the business decisions around that: how your pricing is structured, how intro offers turn into members, and how follow-up and reports are built.
                </p>
              </div>
              <div className="fit2">
                <div>
                  <h3>Mindbody&apos;s own onboarding</h3>
                  <p>A Mindbody onboarding specialist helps configure your account, bring in client information and train your staff before you launch. There is no onboarding fee on any plan. If you only need the software set up, start there.</p>
                </div>
                <div>
                  <h3>Where Sage Kite helps</h3>
                  <p>We start from your process rather than the settings screens. We are useful when you want an intro-offer journey that converts, a cleaner pricing structure, segmented campaigns, retention alerts or an existing account put right.</p>
                </div>
              </div>
              <p className="cost-note">
                Some Mindbody tools depend on your plan. We check what your plan includes before we design anything, and tell you if a feature needs a different plan or an add-on. For vendor pricing, see our guide to <a href="https://www.sagekite.com/blog/mindbody-pricing">what Mindbody costs</a>.
              </p>
            </div>
          </section>

          {/* FIT */}
          <section id="fit">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">Is Mindbody right for you?</p>
                <h2>Is Mindbody the right platform for your studio?</h2>
                <p className="sub">
                  Mindbody suits businesses that sell in-person classes, appointments and memberships. If you mainly sell online programmes, another platform may suit you better, and we will say so.
                </p>
              </div>
              <div className="fit2">
                <div>
                  <h3>Usually a good fit</h3>
                  <p>Studios, gyms, yoga and martial arts schools, spas and wellness centres that sell classes, appointments and memberships.</p>
                </div>
                <div>
                  <h3>Worth comparing first</h3>
                  <p>Online-only programmes and courses, where the main product is not a class or appointment at a location.</p>
                </div>
              </div>
            </div>
          </section>

          {/* PROOF / WALKTHROUGH */}
          <section className="tint2" id="proof">
            <div className="wrap">
              <div className="sec-head">
                <span className="sample-tag">Sample walkthrough &middot; sample data, not a client project</span>
                <h2>A sample Mindbody workflow: intro offer to membership</h2>
                <p className="sub">This is the kind of journey we build and test. The records below are made up.</p>
              </div>
              <ol className="walk">
                <li className="pstep"><span className="num">1</span><h3>Intro offer bought</h3><p><i>Sample Client</i> buys a first-visit offer.</p></li>
                <li className="pstep"><span className="num">2</span><h3>Welcome sent</h3><p>A confirmation and what-to-expect message go out.</p></li>
                <li className="pstep"><span className="num">3</span><h3>Check-in after visit</h3><p>A follow-up asks how it went and shows the next step.</p></li>
                <li className="pstep"><span className="num">4</span><h3>Membership offered</h3><p>A timed offer goes out and the result shows in the report.</p></li>
              </ol>
              <p className="proof-note">This illustrates how we test a workflow. It is not the result of a client project.</p>
              <div className="cta-row">
                <Link href="/contact" className="btn">Discuss your project</Link>
              </div>
            </div>
          </section>

          {/* COST */}
          <section id="cost">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">Cost</p>
                <h2>What affects the cost of Mindbody setup help</h2>
                <p className="sub">
                  The price depends on the scope of the project, and we share it once the scope is known. These are the main factors.
                </p>
              </div>
              <ul className="costs">
                <li><b>Locations</b>More locations mean more pricing, staff and reporting to design.</li>
                <li><b>Services and pricing options</b>The number of classes, appointments, memberships and packages to structure.</li>
                <li><b>Your Mindbody plan</b>Some features depend on your plan, which changes what can be built.</li>
                <li><b>Data to move or clean</b>Migration and cleanup effort depends on volume and condition.</li>
                <li><b>Follow-up and automation</b>Intro-offer journeys, campaigns and retention alerts each add scope.</li>
                <li><b>Training and support</b>Team size, training format and whether you want ongoing help.</li>
              </ul>
              <p className="cost-note">Mindbody subscription fees are paid to Mindbody and are separate from our work.</p>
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
                <h2>Mindbody consulting FAQs</h2>
              </div>
              <div className="faqs">
                <div className="faq-item">
                  <h3>What does a Mindbody consultant do?</h3>
                  <p>A Mindbody consultant sets up and improves your account around how your studio sells. We map the path from first visit to renewal, then configure pricing, booking, follow-up, campaigns and reports to match, and train your team.</p>
                </div>
                <div className="faq-item">
                  <h3>Doesn&apos;t Mindbody include onboarding?</h3>
                  <p>Yes. Mindbody includes onboarding on every plan, with a specialist who helps configure the account, bring in client information and train staff. We focus on the business side: your process, pricing structure, follow-up and reports. Many studios use both.</p>
                </div>
                <div className="faq-item">
                  <h3>Who can move our memberships and client data into Mindbody?</h3>
                  <p>We can. We clean the data first, map your pricing and memberships to Mindbody, check what can transfer and verify the records after import. Autopay transfer depends on your payment processor, so we confirm it in discovery.</p>
                </div>
                <div className="faq-item">
                  <h3>Can you set up Mindbody for more than one location?</h3>
                  <p>Multi-location accounts add decisions about shared pricing, staff and reporting. Tell us how many locations you run and how they share clients, and we will tell you how we can help and scope it once we understand the setup.</p>
                </div>
                <div className="faq-item">
                  <h3>How much does Mindbody setup help cost?</h3>
                  <p>It depends on the scope: locations, pricing options, data to move, the plan you are on and how much follow-up you want built. We share the price once the scope is known. Mindbody&apos;s own subscription fees are separate.</p>
                </div>
                <div className="faq-item">
                  <h3>Can you clean up an existing Mindbody account?</h3>
                  <p>Yes. We audit the account, retire outdated pricing and offers, rebuild lead and retention follow-up where your plan supports it, and document what we change.</p>
                </div>
                <div className="faq-item">
                  <h3>How long does a Mindbody setup take?</h3>
                  <p>It depends on the number of locations, services and the follow-up you want. We set milestones and dates in the proposal once we know the scope.</p>
                </div>
                <div className="faq-item">
                  <h3>Can you set up intro offer follow-up?</h3>
                  <p>Yes. We build the welcome message, the check-in after the first visit and the timed membership offer, then test the journey end to end.</p>
                </div>
                <div className="faq-item">
                  <h3>Which Mindbody plan do we need?</h3>
                  <p>The smallest plan that covers what you need to sell and retain clients. Some tools, such as automated campaigns and lead management, depend on the plan. We check this before we design anything. See our guide to <a href="https://www.sagekite.com/blog/mindbody-pricing">what Mindbody costs</a>.</p>
                </div>
                <div className="faq-item">
                  <h3>Can you train our staff?</h3>
                  <p>Yes. Handover includes training for your team and written documentation of the setup.</p>
                </div>
                <div className="faq-item">
                  <h3>Do I need a consultant to implement Mindbody?</h3>
                  <p>Not always. If you only need the software configured, Mindbody&apos;s onboarding may be enough. A consultant helps most when your process, pricing or follow-up needs design. Read <a href="https://www.sagekite.com/blog/do-i-need-a-consultant-to-implement-mindbody">do I need a consultant to implement Mindbody</a>.</p>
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
                  <a href="https://www.sagekite.com/blog/mindbody-pricing">
                    What Mindbody costs
                    <span>Plans and fees, separate from setup help.</span>
                  </a>
                </li>
                <li>
                  <a href="https://www.sagekite.com/blog/do-i-need-a-consultant-to-implement-mindbody">
                    Do I need a consultant to implement Mindbody?
                    <span>When onboarding is enough and when help adds value.</span>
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
              <h2>Let&apos;s Get Your Mindbody Working Better.</h2>
              <p className="sub">
                Tell us whether you are setting up, fixing or moving to Mindbody and we will take it from there.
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