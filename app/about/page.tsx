"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import founderPhoto from "@/public/aryan_t.jpeg";
import rishabhPhoto from "@/public/rishabh.jpg";
import radhikaPhoto from "@/public/radhika.jpg";
import kunalPhoto from "@/public/kunal.png";
import shrinidhi from "@/public/shrinidhi.jpg";
import { coverSizes } from "@/components/coverSizes";

const c = (color: string) => ({ ['--c' as string]: color } as React.CSSProperties);

const beliefs = [
  { n: "01", title: "Keep things useful", text: "A system is valuable when it makes someone's work easier or gives a business better visibility." },
  { n: "02", title: "Start with the business", text: "We start with how the business actually works, then decide what should change." },
  { n: "03", title: "Make complexity understandable", text: "We remove complexity and give people a clear view of what is happening and why." },
  { n: "04", title: "Build for real people", text: "A perfect process on paper is useless if nobody follows it." },
  { n: "05", title: "Leave things better than we found them", text: "Every project should leave you with clearer systems and stronger processes." },
];

const roles = [
  { title: "Set up", text: "Build a new account around how you work.", color: "var(--butter)" },
  { title: "Fix", text: "Repair broken workflows and clean up the data.", color: "var(--coral)" },
  { title: "Support", text: "Stay on to keep it working, with virtual assistants for day-to-day help.", color: "var(--sky)" },
];

const team = [
  {
    name: "Rishabh Shukla",
    role: "Project Manager",
    image: rishabhPhoto,
    description: "Rishabh manages communication between clients and the execution team, keeping every project on track and clients informed.",
  },
  {
    name: "Radhika",
    role: "VP Growth",
    image: radhikaPhoto,
    description: "Radhika leads client acquisition and onboarding, and is the first person most clients speak with.",
  },
  {
    name: "Kunal Sharma",
    role: "Tech Specialist",
    image: kunalPhoto,
    description: "Kunal owns system design and engineering standards, building the frameworks every client project is built on.",
  },
   {
    name: "Shrinidhi Kulkarni",
    role: "Finance and HR Manager",
    image: shrinidhi,
    description: "Shrinidhi looks after finance and HR, keeping payments, paperwork and people operations running smoothly.",
  },
];

const ahead = [
  "Platforms set up around how you work",
  "Teams spending less time on repetitive administration",
  "Clean data you can trust",
  "Reports that answer real questions",
  "Teams trained to use what we build",
  "Support when something needs to change",
];

export default function About() {
  return (
    <>
      <Header />

      <main id="main">
        <style dangerouslySetInnerHTML={{ __html: `
          .about-page {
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
          .about-page * { box-sizing: border-box; }
          .about-page h1,
          .about-page h2,
          .about-page h3 {
            line-height: 1.08;
            letter-spacing: -0.02em;
            margin: 0;
            font-weight: 800;
          }
          .about-page h2 { font-size: clamp(1.9rem, 3.6vw, 3rem); max-width: 17em; }
          .about-page h3 { font-size: 1.25rem; letter-spacing: -0.01em; }
          .about-page p { margin: 0; }
          .about-page .wrap { width: min(1120px, 100% - 48px); margin-inline: auto; }
          .about-page .label {
            font-size: 0.82rem;
            font-weight: 700;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            color: var(--sage);
            margin-bottom: 14px;
          }
          .about-page .sub {
            font-size: 1.1rem;
            color: #3d5262;
            max-width: 40em;
            margin-top: 18px;
          }
          .about-page section { padding: clamp(64px, 9vw, 112px) 0; }
          .about-page .btn {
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
          .about-page .btn:hover { transform: translateY(-2px); }
          .about-page .text-link {
            font-weight: 700;
            text-decoration: underline;
            text-decoration-thickness: 2px;
            text-underline-offset: 5px;
            color: var(--ink);
          }
          .about-page .cta-row {
            display: flex;
            flex-wrap: wrap;
            gap: 14px 26px;
            align-items: center;
            margin-top: 30px;
          }
          .about-page .sec-head { max-width: 46em; }
          .about-page .sec-head .sub { margin-top: 14px; }

          /* Hero */
          .about-page .hero { padding: clamp(48px, 7vw, 96px) 0 clamp(56px, 8vw, 104px); position: relative; overflow: hidden; }
          .about-page .hero-grid {
            display: grid;
            grid-template-columns: 1.05fr 0.95fr;
            gap: clamp(32px, 5vw, 72px);
            align-items: center;
          }
          .about-page .hero h1 { font-size: clamp(2rem, 4.3vw, 3.15rem); margin-bottom: 22px; }
          .about-page .u {
            background: linear-gradient(transparent 82%, var(--butter) 82%);
            padding: 0 0.04em;
          }
          .about-page .hero .lede { font-size: 1.08rem; color: #3d5262; max-width: 34em; }
          .about-page .hero-visual {
            position: relative;
            background: var(--pale-sage);
            padding: 34px 28px 48px;
            clip-path: polygon(0 0, 88% 0, 100% 12%, 100% 100%, 0 100%);
          }

          /* 4-platform tilt cards (hv7) */
          .about-page .hv7 {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 18px;
            padding: 34px 30px;
            align-content: center;
          }
          .about-page .hv7 .t {
            border-radius: 20px;
            padding: 20px 20px 22px;
            min-height: 132px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            box-shadow: 6px 6px 0 rgba(36, 55, 70, 0.18);
          }
          .about-page .hv7 .t b { font-size: 1.35rem; letter-spacing: -0.01em; }
          .about-page .hv7 .t1 { background: var(--sky); color: #fff; transform: rotate(-2deg); }
          .about-page .hv7 .t2 { background: var(--coral); color: #fff; transform: translateY(18px) rotate(1.5deg); }
          .about-page .hv7 .t3 { background: var(--sage); color: #fff; transform: rotate(1.5deg); }
          .about-page .hv7 .t4 { background: var(--butter); color: var(--ink); transform: translateY(18px) rotate(-1.5deg); }
          .about-page .chips {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
            margin-top: 14px;
          }
          .about-page .chips i {
            font-style: normal;
            font-size: 0.74rem;
            font-weight: 700;
            background: rgba(255, 255, 255, 0.22);
            border-radius: 99px;
            padding: 3px 10px;
          }
          .about-page .t4 .chips i { background: rgba(36, 55, 70, 0.12); }

          .about-page .tint2 { background: var(--pale-sage); }

          /* Our Story (narrow7) */
          .about-page .narrow7 { max-width: 820px; }
          .about-page .narrow7 p { font-size: 1.08rem; color: #2f4352; }
          .about-page .flow7 {
            display: flex;
            gap: 10px;
            flex-wrap: wrap;
            list-style: none;
            padding: 0;
            margin: 26px 0 0;
          }
          .about-page .flow7 li {
            background: #fff;
            border-radius: 99px;
            padding: 10px 20px;
            font-weight: 700;
            box-shadow: 3px 3px 0 var(--light-sage);
            display: flex;
            align-items: center;
          }
          .about-page .flow7 li + li:before {
            content: "\\2192";
            margin-right: 10px;
            color: var(--coral);
          }

          /* Beliefs (bl7s) */
          .about-page .bl7s {
            list-style: none;
            padding: 0;
            margin: 34px 0 0;
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 18px;
          }
          .about-page .bl7 {
            background: #fff;
            border-radius: 18px;
            padding: 22px;
            box-shadow: 5px 5px 0 var(--light-sage);
          }
          .about-page .bl7 span { font-weight: 800; color: var(--coral); }
          .about-page .bl7 h3 { margin: 6px 0; font-size: 1.15rem; }
          .about-page .bl7 p { margin: 0; color: #3d5262; font-size: 0.95rem; }

          /* Role (rl7s) */
          .about-page .rl7s {
            list-style: none;
            padding: 0;
            margin: 34px 0 0;
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 18px;
          }
          .about-page .rl7s li {
            background: #fff;
            border-radius: 18px;
            padding: 24px;
            border-top: 8px solid var(--c);
            box-shadow: 5px 5px 0 var(--light-sage);
          }
          .about-page .rl7s b { font-size: 1.3rem; display: block; margin-bottom: 6px; }
          .about-page .rl7s p { margin: 0; color: #3d5262; }

          /* Founder (fd7) */
          .about-page .fd7 {
            display: grid;
            grid-template-columns: 320px 1fr;
            gap: clamp(24px, 4vw, 56px);
            align-items: start;
            margin-top: 30px;
          }
          .about-page .fd7 .img-wrap {
            width: 100%;
            border-radius: 22px;
            box-shadow: 8px 8px 0 var(--light-sage);
            aspect-ratio: 1 / 1;
            overflow: hidden;
            position: relative;
          }
          .about-page .fd7 .img-wrap img { width: 100%; height: 100%; object-fit: cover; }
          .about-page .fd7 p { margin: 0 0 14px; line-height: 1.6; }
          .about-page .fd7 h3 { font-size: 1.8rem; margin: 0; }
          .about-page .role7 { color: var(--sky); font-weight: 700; margin: 2px 0; }
          .about-page .role7 a { color: var(--sky); text-decoration: underline; }
          .about-page .loc7 { color: #3d5262; margin: 0 0 14px; }
          .about-page .links7 { display: flex; gap: 18px; flex-wrap: wrap; font-weight: 700; }
          .about-page .links7 a {
            border-bottom: 2px solid var(--butter);
            color: var(--ink);
            text-decoration: none;
          }

          /* Team (tm7s) */
          .about-page .tm7s {
            list-style: none;
            padding: 0;
            margin: 34px 0 0;
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 18px;
          }
          .about-page .tm7 {
            background: #fff;
            border-radius: 18px;
            padding: 0 0 22px;
            box-shadow: 5px 5px 0 var(--light-sage);
            text-align: center;
            overflow: hidden;
          }
          .about-page .tm7 .img-wrap {
            width: 100%;
            aspect-ratio: 4 / 5;
            overflow: hidden;
            position: relative;
          }
          .about-page .tm7 .img-wrap img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            object-position: center 20%;
          }
          .about-page .tm7 h3 { margin: 16px 16px 0; font-size: 1.15rem; }
          .about-page .tm7 p { margin: 8px 18px 0; font-size: 0.9rem; color: #3d5262; }
          .about-page .tm7 .role7 { margin: 2px 18px 0; font-size: 0.95rem; }

          /* FOUNDER QUOTE (q7 + sig7) */
          .about-page .quote-section { background: var(--warm-white); }
          .about-page .q7 {
            font-size: clamp(1.4rem, 2.6vw, 1.9rem);
            font-weight: 700;
            line-height: 1.35;
            margin: 10px 0 20px;
            border-left: 6px solid var(--butter);
            padding-left: 22px;
          }
          .about-page .sig7 { font-weight: 700; font-size: 0.9rem; margin-top: 16px; color: var(--ink); }
          .about-page .sig7 a { border-bottom: 1px solid var(--butter); color: var(--ink); text-decoration: none; }

          /* LOOKING AHEAD (ah7 + end block) */
          .about-page .ahead-section { background: var(--pale-sage); }
          .about-page .ah7 {
            list-style: none;
            padding: 0;
            margin: 30px 0;
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 14px;
          }
          .about-page .ah7 li {
            background: #fff;
            border-radius: 16px;
            padding: 18px 20px;
            font-weight: 600;
            font-size: 0.95rem;
            box-shadow: 4px 4px 0 var(--light-sage);
            color: var(--ink);
          }
          .about-page .ah7 span {
            display: block;
            color: var(--coral);
            font-size: 0.75rem;
            font-weight: 700;
            margin-bottom: 6px;
          }
          .about-page .end7 {
            text-align: center;
            font-size: 1.1rem;
            font-weight: 700;
            margin: 40px 0 24px;
            color: var(--ink);
            line-height: 1.5;
          }
          .about-page .ahead-actions {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 24px;
            flex-wrap: wrap;
          }
          .about-page .ahead-actions .text-link {
            font-size: 0.95rem;
            font-weight: 700;
            text-decoration: underline;
            text-underline-offset: 4px;
          }

          /* Responsive */
          @media (max-width: 1000px) {
            .about-page .hero-grid { grid-template-columns: 1fr; }
            .about-page .bl7s,
            .about-page .rl7s { grid-template-columns: 1fr 1fr; }
            .about-page .fd7 { grid-template-columns: 1fr; }
            .about-page .fd7 .img-wrap { max-width: 360px; }
            .about-page .tm7s { grid-template-columns: 1fr 1fr; }
            .about-page .ah7 { grid-template-columns: 1fr 1fr; }
            .about-page .hv7 { padding: 24px 6px; }
          }
          @media (max-width: 600px) {
            .about-page { font-size: 16px; }
            .about-page .tm7s,
            .about-page .bl7s,
            .about-page .rl7s,
            .about-page .ah7 { grid-template-columns: 1fr; }
            .about-page .hv7 .t { min-height: 110px; padding: 16px; }
            .about-page .hv7 .t b { font-size: 1.1rem; }
            .about-page .fd7 .img-wrap { max-width: 300px; }
            .about-page .ahead-actions { flex-direction: column; gap: 16px; }
          }
        ` }} />

        <div className="about-page">
          {/* HERO */}
          <section className="hero" id="top">
            <div className="wrap hero-grid">
              <div className="hero-copy">
                <p className="label">About Sage Kite</p>
                <h1>
                  <span className="u">We set up, fix and support</span> Bloomerang, Mindbody, Dubsado and HoneyBook
                </h1>
                <p className="lede">
                  Sage Kite helps businesses get these four platforms working the way they actually run, and keeps them working as they grow.
                </p>
                <div className="cta-row">
                  <Link href="/contact" className="btn">Discuss Your Project</Link>
                  <a href="#team" className="text-link">Meet the team</a>
                </div>
              </div>
              <div className="hero-visual hv7" aria-hidden="true">
                <div className="t t1">
                  <b>Bloomerang</b>
                  <span className="chips"><i>Setup</i><i>Migration</i></span>
                </div>
                <div className="t t2">
                  <b>Mindbody</b>
                  <span className="chips"><i>Fixes</i><i>Training</i></span>
                </div>
                <div className="t t3">
                  <b>Dubsado</b>
                  <span className="chips"><i>Workflows</i><i>Support</i></span>
                </div>
                <div className="t t4">
                  <b>HoneyBook</b>
                  <span className="chips"><i>Setup</i><i>Virtual assistant</i></span>
                </div>
              </div>
            </div>
          </section>

          {/* OUR STORY */}
          <section className="tint2" id="story">
            <div className="wrap narrow7">
              <p className="label">Our story</p>
              <h2>A good platform only helps when it is set up around your business.</h2>
              <p>
                Bloomerang, Mindbody, Dubsado and HoneyBook are powerful, but most of the value is in how they are set up. We do that work properly, and stay on hand when something needs to change.
              </p>
              <ol className="flow7">
                <li>Your process</li>
                <li>Your platform</li>
                <li>Your data</li>
                <li>Your team</li>
              </ol>
            </div>
          </section>

          {/* BELIEFS */}
          <section className="tint2" id="believe">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">What we believe</p>
                <h2>Technology changes quickly. Good business principles don&apos;t.</h2>
              </div>
              <ul className="bl7s">
                {beliefs.map((b) => (
                  <li className="bl7" key={b.n}>
                    <span>{b.n}</span>
                    <h3>{b.title}</h3>
                    <p>{b.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* ROLE */}
          <section id="role">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">Our role</p>
                <h2>Sometimes we set up. Sometimes we fix. Sometimes we stay and help run it.</h2>
              </div>
              <ul className="rl7s">
                {roles.map((r) => (
                  <li key={r.title} style={c(r.color)}>
                    <b>{r.title}</b>
                    <p>{r.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* FOUNDER */}
          <section id="founder">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">Leadership</p>
                <h2>Meet the Founder</h2>
              </div>
              <div className="fd7">
                <div className="img-wrap">
                  <Image
                    src={founderPhoto}
                    alt="Aryan Trivedi, Founder of Sage Kite and GHL Scale Up"
                    sizes={coverSizes(founderPhoto, 1, [['(max-width: 1000px)', '360px'], [null, '320px']])}
                  />
                </div>
                <div>
                  <h3>Aryan Trivedi</h3>
                  <p className="role7">
                    Founder, Sage Kite and{" "}
                    <a href="https://www.ghlscaleup.com/" target="_blank" rel="noopener noreferrer">GHL Scale Up</a>
                  </p>
                  <p className="loc7">Gurugram, India</p>
                  <p>
                    Aryan Trivedi is an entrepreneur and the founder of Sage Kite. A graduate of BITS Pilani and a semi-professional footballer, he is interested in how AI will reshape business operations and the future of work.
                  </p>
                  <p>
                    Through Sage Kite, he sets up, fixes and supports Bloomerang, Mindbody, Dubsado and HoneyBook for the businesses that rely on them.
                  </p>
                  <p>
                    He also founded{" "}
                    <a href="https://www.ghlscaleup.com/" target="_blank" rel="noopener noreferrer">GHL Scale Up</a>, a CRM implementation brand for GoHighLevel systems, and has personally overseen 200+ projects in six countries.
                  </p>
                  <p className="links7">
                    <a href="https://www.linkedin.com/in/aryantrivedi" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                    <a href="mailto:aryan@sagekite.com">aryan@sagekite.com</a>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* TEAM */}
          <section className="tint2" id="team">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">The team</p>
                <h2>Meet the Team</h2>
              </div>
              <ul className="tm7s">
                {team.map((m) => (
                  <li className="tm7" key={m.name}>
                    <div className="img-wrap">
                      <Image
                        src={m.image}
                        alt={`${m.name}, ${m.role} at Sage Kite`}
                        sizes={coverSizes(m.image, 4 / 5, [['(max-width: 1000px)', '50vw'], [null, '250px']])}
                      />
                    </div>
                    <h3>{m.name}</h3>
                    <p className="role7">{m.role}</p>
                    <p>{m.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* FOUNDER QUOTE */}
          <section className="quote-section" id="quote">
            <div className="wrap narrow7">
              <p className="label">From the Founder</p>
              <p className="q7">
                &ldquo;Businesses are surrounded by more technology, more channels and more possibilities than ever before. That should make growth easier. Sometimes it does the opposite.&rdquo;
              </p>
              <p className="sig7">
                Aryan Trivedi, Founder, Sage Kite and <a href="https://www.ghlscaleup.com/" target="_blank" rel="noopener noreferrer">GHL Scale Up</a>
              </p>
            </div>
          </section>

          {/* LOOKING AHEAD */}
          <section className="ahead-section" id="looking-ahead">
            <div className="wrap">
              <div className="sec-head">
                <p className="label">Looking ahead</p>
                <h2>A better way to run on your platform</h2>
              </div>
              <ol className="ah7">
                {ahead.map((text, i) => (
                  <li key={text}>
                    <span>0{i + 1}</span>
                    {text}
                  </li>
                ))}
              </ol>
              <div className="end7">
                Better systems. Better supported people. Better businesses.<br />
                That is what Sage Kite is here to build.
              </div>
              <div className="ahead-actions">
                <Link href="/contact" className="btn">Discuss Your Project</Link>
                <Link href="/book" className="text-link">Book a Discovery Call</Link>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}