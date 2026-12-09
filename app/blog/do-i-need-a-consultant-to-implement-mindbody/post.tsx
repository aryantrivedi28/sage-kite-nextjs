import type { BlogPost } from '@/content/blog/types';
import { AUTHOR, AUTHOR_IMAGE } from '@/content/blog/authors';
import DoINeedAConsultantToImplementMindbodyArticle from './article';

const post: BlogPost = {
  slug: 'do-i-need-a-consultant-to-implement-mindbody',
  title: 'What setup help does Mindbody include, and when is paid help worth it?',
  seoTitle: 'What Setup Help Does Mindbody Include? When a Consultant Is Worth It',
  excerpt:
    'Mindbody includes 1:1 onboarding, training and 24/7 support on every plan. See what costs extra, what you still do yourself, and when outside help pays off.',
  category: 'CRM',
  author: AUTHOR,
  authorImage: AUTHOR_IMAGE,
  publishedAt: '2026-11-11',
  updatedAt: '2026-12-08',
  readingTime: '20 min read',
  featuredImage: '/images/blog/mindbody-onboarding-setup-help-timeline.png',
  imageAlt:
    'Four-stage Mindbody onboarding timeline from planning to go-live beside a studio setup checklist',
  tags: [
    'Mindbody',
    'Onboarding',
    'Consulting',
    'Studio software',
    'Setup',
  ],
  focusKeyword: 'mindbody consultant',
  secondaryKeywords: [
    'mindbody onboarding',
    'mindbody support',
    'mindbody training',
    'mindbody certified consultant',
    'mindbody setup service',
  ],
  featured: false,
  relatedPlatform: 'mindbody',
  faqs: [
    {
      q: 'Does Mindbody charge an implementation or onboarding fee?',
      a: 'No. Mindbody says there is no onboarding fee on any plan. Premium implementation, custom data conversion and Technical Account Management are priced separately, and Mindbody does not publish those prices.',
    },
    {
      q: 'Does Mindbody charge to transfer my data?',
      a: 'It can. Mindbody says it helps move your information, but its pricing page also says "we offer a data transfer service (fees may apply)." It does not publish the fee or say exactly which data is covered, so ask for this in your quote.',
    },
    {
      q: 'Is Mindbody support really 24/7?',
      a: "Mindbody's pricing page says you can reach its team by phone, chat or email 24/7, and its AI Assistant gives instant answers inside the software. The depth of support, such as priority queues or account managers, can vary by plan and business type.",
    },
    {
      q: 'What is a Mindbody Certified Consultant?',
      a: "It is a consultant listed in Mindbody's public Certified Consultants directory. Mindbody does not publish how they are selected or whether they hold its Learning Center certificate, which is earned through open-book knowledge checks and lasts one year. Their fees are set by each consultant.",
    },
    {
      q: 'What is Mindbody Technical Account Management?',
      a: "It is a paid service in which Mindbody's own Technical Account Managers help with strategy, staff training, software audits and reporting projects. It is sold in hourly packages or by individual quote, and rates are not published.",
    },
    {
      q: 'How long does Mindbody setup take?',
      a: 'Mindbody says a single location typically takes about 30 days to fully migrate. Multi-location businesses can take longer, and the pace depends on how quickly you provide data and decisions.',
    },
    {
      q: 'Can I set up Mindbody without a consultant?',
      a: "Yes. Many single-location studios with simple pricing launch successfully with Mindbody's included onboarding, as long as someone in the business has time to make decisions, supply data and attend training.",
    },
    {
      q: 'Can a consultant fix an existing Mindbody account?',
      a: "Yes. Cleaning up pricing options, intro offers, permissions, booking rules and reports in an established account is common work for Mindbody's TAM team and for independent consultants. Mindbody's included onboarding is aimed at new customers.",
    },
  ],
  guide: [
    { id: 'quick-answer', title: 'Quick answer' },
    {
      id: 'what-setup-help-does-mindbody-include',
      title: 'What setup help does Mindbody include?',
    },
    {
      id: 'how-mindbody-onboarding-works',
      title: 'How Mindbody onboarding works, step by step',
    },
    {
      id: 'what-costs-extra',
      title: 'What costs extra or depends on your Mindbody plan?',
    },
    {
      id: 'two-grey-areas',
      title: 'Two grey areas to clarify before you sign',
    },
    {
      id: 'some-setup-goals-need-a-different-plan',
      title: 'Some setup goals need a different plan, not more onboarding',
    },
    {
      id: 'what-you-still-have-to-do-yourself',
      title: 'What you still have to do yourself',
    },
    {
      id: 'paid-help-options',
      title:
        'Your paid help options: Mindbody TAM, Certified Consultants and independent specialists',
    },
    {
      id: 'what-does-certified-consultant-mean',
      title: 'What does "Mindbody Certified Consultant" mean?',
    },
    {
      id: 'what-does-an-independent-consultant-do',
      title: 'What does an independent Mindbody consultant do?',
    },
    {
      id: 'when-is-included-onboarding-enough',
      title: "When is Mindbody's included onboarding enough?",
    },
    {
      id: 'when-is-paid-help-worth-it',
      title: 'When is paid Mindbody help worth it?',
    },
    {
      id: 'middle-path',
      title: 'A middle path: included onboarding plus targeted help',
    },
    {
      id: 'what-can-go-wrong',
      title: 'What can go wrong without implementation planning?',
    },
    {
      id: 'how-much-does-paid-help-cost',
      title: 'How much does paid Mindbody help cost?',
    },
    {
      id: 'questions-to-ask',
      title: 'Questions to ask before you pay for Mindbody help',
    },
    { id: 'frequently-asked-questions', title: 'Frequently asked questions' },
    { id: 'the-bottom-line', title: 'The bottom line' },
  ],
  content: () => <DoINeedAConsultantToImplementMindbodyArticle />,
};

export default post;