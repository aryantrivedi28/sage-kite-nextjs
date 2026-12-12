// import { Header } from '../components/Header';
// import { Footer } from '../components/Footer';
// import { Hero } from '../components/home/Hero';
// import { Problem } from '../components/home/Problem';
// import { GrowthOperations } from '../components/home/GrowthOperations';
// import { Systems } from '../components/home/Systems';
// import { Services } from '../components/home/Services';
// import { HowItWorks } from '../components/home/HowItWorks';
// import { SpecialistCapability } from '../components/home/SpecialistCapability';
// import { MarketingEngine } from '../components/home/MarketingEngine';
// import { PlatformsAndIndustries } from '../components/home/PlatformsAndIndustries';
// import { Work } from '../components/home/Work';
// import { Founder } from '../components/home/Founder';
// import { Library } from '../components/home/Library';
// import { Agency } from '../components/home/Agency';
// import { FAQ } from '../components/home/FAQ';
// import { HOME_FAQ_GROUPS } from '../components/home/faqData';
// import { FinalCTA } from '../components/home/FinalCTA';
// import type { Metadata } from 'next';
// import { DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from '@/content/share-image';
// import { CrmPlatforms } from '@/components/home/CrmPlatforms';
// import { AutomationLanes } from '@/components/home/AutomationLanes';
// import { ProblemPipeline } from '@/components/home/ProblemPipeline';
// import { ImplementationJourney } from '@/components/home/ImplementationJourney';
// import { ServicesSplit } from '@/components/home/ServicesSplit';
// import { ThreeWays } from '@/components/home/ThreeWays';
// import { OtherPlatformsRow } from '@/components/home/OtherPlatformsRow';
// import { FaqCrm } from '@/components/home/FaqCrm';
// import { FinalCtaCrm } from '@/components/home/FinalCtaCrm';

// export const metadata: Metadata = {
//   title: 'CRM Consulting Services, Setup & Support | Sage Kite',
//   description:
//     'Get CRM consulting, setup, fixes and ongoing support for Bloomerang, Mindbody, Dubsado and HoneyBook. Discuss your CRM project with Sage Kite.',
//   keywords: ["Business Growth Consulting", "Business Consulting Services", "CRM Implementation Services", "Digital Marketing Services", "Business Growth Strategy", "Specialist Staffing Services", "White Label Services"],
//   alternates: { canonical: '/' },
//   openGraph: {
//     type: 'website',
//     siteName: 'Sage Kite',
//     url: 'https://www.sagekite.com/',
//     title: 'CRM Consulting Services, Setup & Support | Sage Kite',
//     description:
//       'Get CRM consulting, setup, fixes and ongoing support for Bloomerang, Mindbody, Dubsado and HoneyBook. Discuss your CRM project with Sage Kite.',
//     images: DEFAULT_OG_IMAGES,
//   },
//   // Same text as the root layout's twitter block except the title, which now matches the page title.
//   // A page-level twitter block replaces the root one, so the rest is repeated here.
//   twitter: {
//     card: 'summary_large_image',
//     title: 'CRM Consulting Services, Setup & Support | Sage Kite',
//     description:
//       'Get CRM consulting, setup, fixes and ongoing support for Bloomerang, Mindbody, Dubsado and HoneyBook. Discuss your CRM project with Sage Kite.',
//     images: DEFAULT_TWITTER_IMAGES,
//   },
// };

// const jsonLd = {
//   '@context': 'https://schema.org',
//   '@graph': [
//     {
//       '@type': 'WebPage',
//       '@id': 'https://www.sagekite.com/#webpage',
//       url: 'https://www.sagekite.com/',
//       name: 'CRM Consulting Services, Setup & Support | Sage Kite',
//       description:
//         'Get CRM consulting, setup, fixes and ongoing support for Bloomerang, Mindbody, Dubsado and HoneyBook. Discuss your CRM project with Sage Kite.',
//       isPartOf: { '@id': 'https://www.sagekite.com/#website' },
//       about: { '@id': 'https://www.sagekite.com/#organization' },
//       inLanguage: 'en',
//     },
//     {
//       '@type': 'FAQPage',
//       '@id': 'https://www.sagekite.com/#faq',
//       isPartOf: { '@id': 'https://www.sagekite.com/#website' },
//       about: { '@id': 'https://www.sagekite.com/#organization' },
//       inLanguage: 'en',
//       mainEntity: HOME_FAQ_GROUPS.flatMap((group) => group.items).map((item) => ({
//         '@type': 'Question',
//         name: item.q,
//         acceptedAnswer: { '@type': 'Answer', text: item.a },
//       })),
//     },
//   ],
// };

// export default function Home() {
//   return (
//     <>
//       <script
//         type="application/ld+json"
//         dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
//       />
//       <Header />
//       <main>
//         <Hero />
//         <CrmPlatforms />
//         <AutomationLanes />
//         <ProblemPipeline />
//         <ImplementationJourney />
//         <ServicesSplit />
//         <ThreeWays />
//         {/* <OtherPlatformsRow /> */}
//         <Problem />
//         <GrowthOperations />
//         <Systems />
//         {/* <Services /> */}
//         <HowItWorks />
//         {/* <SpecialistCapability /> */}
//         {/* <MarketingEngine /> */}
//         {/* <PlatformsAndIndustries /> */}
//         {/* <Work /> */}
//         <Founder />
//         <Library />
//         <Agency />
//         <FAQ />
//         <FaqCrm />
//         <FinalCTA />
//         <FinalCtaCrm />      
//         </main>
//       <Footer />
//     </>
//   );
// }

import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Hero } from '../components/home/Hero';
import { Capabilities } from '../components/home/Capabilities';
import { PlatformCards } from '../components/home/PlatformCards';
import { HowItWorks } from '../components/home/HowItWorks';
import { VirtualAssistants } from '../components/home/VirtualAssistants';
import { ProofWalkthrough } from '../components/home/ProofWalkthrough';
import { CrmGuides } from '../components/home/CrmGuides';
import { FaqHome } from '../components/home/FaqHome';
import { Founder } from '../components/home/Founder';
import { EnquirySection } from '../components/home/EnquirySection';
import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from '@/content/share-image';

export const metadata: Metadata = {
  title: 'Bloomerang, Mindbody, Dubsado & HoneyBook Specialists | Sage Kite',
  description:
    'Setup, migration and support for Bloomerang, Mindbody, Dubsado and HoneyBook, with virtual assistants. Specialist CRM help. Discuss your project.',
  keywords: ['Bloomerang', 'Mindbody', 'Dubsado', 'HoneyBook', 'CRM setup', 'CRM migration', 'CRM support', 'CRM virtual assistant'],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'Sage Kite',
    url: 'https://www.sagekite.com/',
    title: 'Bloomerang, Mindbody, Dubsado & HoneyBook Specialists | Sage Kite',
    description:
      'Setup, migration and support for Bloomerang, Mindbody, Dubsado and HoneyBook, with virtual assistants. Specialist CRM help. Discuss your project.',
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bloomerang, Mindbody, Dubsado & HoneyBook Specialists | Sage Kite',
    description:
      'Setup, migration and support for Bloomerang, Mindbody, Dubsado and HoneyBook, with virtual assistants.',
    images: DEFAULT_TWITTER_IMAGES,
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.sagekite.com/#webpage',
      url: 'https://www.sagekite.com/',
      name: 'Bloomerang, Mindbody, Dubsado & HoneyBook Specialists | Sage Kite',
      description:
        'Setup, migration and support for Bloomerang, Mindbody, Dubsado and HoneyBook, with virtual assistants. Specialist CRM help.',
      isPartOf: { '@id': 'https://www.sagekite.com/#website' },
      about: { '@id': 'https://www.sagekite.com/#organization' },
      inLanguage: 'en',
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://www.sagekite.com/#faq',
      isPartOf: { '@id': 'https://www.sagekite.com/#website' },
      about: { '@id': 'https://www.sagekite.com/#organization' },
      inLanguage: 'en',
      mainEntity: [
        { '@type': 'Question', name: 'Which platforms do you set up and support?', acceptedAnswer: { '@type': 'Answer', text: 'Bloomerang, Mindbody, Dubsado and HoneyBook. That is all we do, so we know each one well.' } },
        { '@type': 'Question', name: 'Can you do the complete setup?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. We build the forms, workflows and settings around how you work, test everything and train your team.' } },
        { '@type': 'Question', name: 'Can you migrate our data from another system?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. We prepare and clean your data, move it across and check the records afterwards. What is possible depends on what your current system can export.' } },
        { '@type': 'Question', name: 'How much does it cost?', acceptedAnswer: { '@type': 'Answer', text: 'It depends on the scope of the project. We share the price once we know the scope. Your platform subscription is paid to the platform and is separate.' } },
        { '@type': 'Question', name: 'How long does a project take?', acceptedAnswer: { '@type': 'Answer', text: 'It depends on the scope. We agree milestones with you before work starts.' } },
        { '@type': 'Question', name: 'Do you offer virtual assistants?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, for all four platforms. A virtual assistant helps with the day-to-day work in your account. We agree what that covers when we talk.' } },
        { '@type': 'Question', name: 'Can you fix an account we already have?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. We review it, repair broken workflows, clean up data and document what we changed.' } },
        { '@type': 'Question', name: 'Do we need a specialist, or can we do it ourselves?', acceptedAnswer: { '@type': 'Answer', text: "If your needs are simple, the platform's own onboarding may be enough. A specialist helps when you have a lot to build, data to move or little time." } },
        { '@type': 'Question', name: 'Will you train our team?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Handover includes training and a written guide.' } },
        { '@type': 'Question', name: 'How do we get started?', acceptedAnswer: { '@type': 'Answer', text: 'Tell us about your project and we will reply with next steps, or book a discovery call.' } },
      ],
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main>
        <Hero />
        <Capabilities />
        <PlatformCards />
        <HowItWorks />
        <VirtualAssistants />
        <ProofWalkthrough />
        <CrmGuides />
        <FaqHome />
        <Founder />
        <EnquirySection />
      </main>
      <Footer />
    </>
  );
}