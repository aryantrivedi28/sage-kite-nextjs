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
import { PlatformCards } from '../components/home/PlatformCards';
import { ProofWalkthrough } from '../components/home/ProofWalkthrough';
import { CrmServices } from '../components/home/CrmServices';
import { CrmGuides } from '../components/home/CrmGuides';
import { Founder } from '../components/home/Founder';
import { EnquirySection } from '../components/home/EnquirySection';
import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from '@/content/share-image';

export const metadata: Metadata = {
  title: 'CRM Consulting Services, Setup & Support | Sage Kite',
  description:
    'CRM consulting, setup, fixes and ongoing support. Specialist help with Bloomerang, Mindbody, Dubsado and HoneyBook. Discuss your CRM project with Sage Kite.',
  keywords: [
    'CRM Consulting',
    'CRM Setup',
    'CRM Implementation',
    'Bloomerang',
    'Mindbody',
    'Dubsado',
    'HoneyBook',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'Sage Kite',
    url: 'https://www.sagekite.com/',
    title: 'CRM Consulting Services, Setup & Support | Sage Kite',
    description:
      'CRM consulting, setup, fixes and ongoing support. Specialist help with Bloomerang, Mindbody, Dubsado and HoneyBook. Discuss your CRM project with Sage Kite.',
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CRM Consulting Services, Setup & Support | Sage Kite',
    description:
      'CRM consulting, setup, fixes and ongoing support. Specialist help with Bloomerang, Mindbody, Dubsado and HoneyBook.',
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
      name: 'CRM Consulting Services, Setup & Support | Sage Kite',
      description:
        'CRM consulting, setup, fixes and ongoing support. Specialist help with Bloomerang, Mindbody, Dubsado and HoneyBook.',
      isPartOf: { '@id': 'https://www.sagekite.com/#website' },
      about: { '@id': 'https://www.sagekite.com/#organization' },
      inLanguage: 'en',
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main>
        <Hero />
        <PlatformCards />
        <ProofWalkthrough />
        <CrmServices />
        <CrmGuides />
        <Founder />
        <EnquirySection />
      </main>
      <Footer />
    </>
  );
}