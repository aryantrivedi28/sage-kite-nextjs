import type { BlogPost } from '@/content/blog/types';
import { AUTHOR, AUTHOR_IMAGE } from '@/content/blog/authors';
import BloomerangConsultantVsBloomerangServicesArticle from './article';

const post: BlogPost = {
  slug: 'bloomerang-consultant-vs-bloomerang-services',
  title:
    "Bloomerang Consultant or Bloomerang's Own Services: What Each Covers",
  seoTitle: "Bloomerang Consultant vs Bloomerang's Own Services",
  excerpt:
    "What Bloomerang's onboarding, conversion, support and coaching cover, what an independent consultant adds, and how to decide which you need.",
  category: 'CRM',
  author: AUTHOR,
  authorImage: AUTHOR_IMAGE,
  publishedAt: '2026-12-07',
  updatedAt: '2026-12-07',
  readingTime: '15 min read',
  featuredImage:
    '/images/blog/bloomerang-consultant-vs-bloomerang-services.png',
  imageAlt:
    "Comparison of what Bloomerang's own team covers and what an independent Bloomerang consultant covers, from onboarding and data conversion to setup, reporting, training and ongoing support.",
  tags: [
    'Bloomerang',
    'CRM',
    'Consulting',
    'Nonprofit CRM',
    'Onboarding',
  ],
  focusKeyword: 'bloomerang consultant',
  secondaryKeywords: [
    'bloomerang onboarding',
    'bloomerang support',
    'bloomerang training',
    'bloomerang implementation',
    'bloomerang data migration',
    'bloomerang partner program',
    'nonprofit crm consultant',
  ],
  featured: false,
  relatedPlatform: 'bloomerang',
  faqs: [
    {
      q: 'Does Bloomerang charge for onboarding or data conversion?',
      a: 'Bloomerang does not publish this. Its FAQ ties conversion support to "if data conversion is included in the plan," and its pricing page says proposals pair products with "training and onboarding" without listing a separate fee. Ask Bloomerang to confirm in writing what your quote includes.',
    },
    {
      q: 'Is Bloomerang coaching free?',
      a: 'No. Bloomerang says, "Coaching services are an additional cost based on the customer\'s needs." It does not publish coaching prices, so ask for a quote.',
    },
    {
      q: 'Is Bloomerang support included?',
      a: 'Yes, for live chat and email. Bloomerang says both are "included for all customers," and its help center gives support hours of 9am to 8pm Eastern, Monday to Friday. Phone is listed as a channel, but Bloomerang does not state that it is included for everyone.',
    },
    {
      q: "Can a consultant work alongside Bloomerang's onboarding team?",
      a: 'Yes. Agree before onboarding starts who owns each task, particularly data preparation and checking converted records, and ask Bloomerang to confirm its team will coordinate with your consultant.',
    },
    {
      q: 'Can I hire a consultant just to fix one workflow or audit my setup?',
      a: "Yes. Independent consultants often take on single fixes or audits. If you only want a review, compare an independent audit with Bloomerang's own Database Healthcheck, which is an annual review with a report; Bloomerang does not publish its price.",
    },
    {
      q: 'What access does a consultant need to my Bloomerang account?',
      a: 'A consultant normally needs their own user login rather than a shared one. Bloomerang includes unlimited users with customizable permissions, so give the consultant only the access the work needs, and remove the login when the project ends.',
    },
  ],
  guide: [
    {
      id: 'what-bloomerang-own-services-provide',
      title: "What Bloomerang's own services provide",
    },
    { id: 'onboarding-specialist', title: 'Onboarding specialist' },
    {
      id: 'data-conversion-included',
      title: 'Data conversion, and what "if included in the plan" means',
    },
    {
      id: 'customer-support',
      title: 'Customer support: channels and hours',
    },
    { id: 'bloomerang-learning', title: 'Bloomerang Learning training' },
    { id: 'paid-coaching-consulting', title: 'Paid coaching and consulting' },
    {
      id: 'what-bloomerang-does-not-publish',
      title: 'What Bloomerang does not publish',
    },
    {
      id: 'what-independent-consultant-provides',
      title: 'What an independent Bloomerang consultant provides',
    },
    {
      id: 'setup-and-configuration',
      title: 'Setup and configuration around your fundraising process',
    },
    {
      id: 'data-cleanup',
      title: 'Data cleanup before and after conversion',
    },
    {
      id: 'integrations-reports-journeys',
      title: 'Integrations, reports and Journey Automation',
    },
    { id: 'training-and-handover', title: 'Training and handover' },
    { id: 'ongoing-support', title: 'Ongoing support and administration' },
    {
      id: 'side-by-side',
      title: "Bloomerang's services vs an independent consultant: side by side",
    },
    { id: 'is-partner-certified', title: 'Is a Bloomerang partner certified?' },
    {
      id: 'when-own-team-is-enough',
      title: "When Bloomerang's own team is enough",
    },
    {
      id: 'when-consultant-is-better-fit',
      title: 'When an independent consultant is the better fit',
    },
    { id: 'when-to-use-both', title: 'When to use both' },
    {
      id: 'questions-to-ask-before-you-hire',
      title: 'Questions to ask before you hire',
    },
    { id: 'how-sage-kite-works', title: 'How Sage Kite works with Bloomerang' },
    { id: 'frequently-asked-questions', title: 'Frequently asked questions' },
    { id: 'summary', title: 'Summary' },
  ],
  content: () => <BloomerangConsultantVsBloomerangServicesArticle />,
};

export default post;