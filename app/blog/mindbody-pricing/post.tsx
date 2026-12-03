import type { BlogPost } from '@/content/blog/types';
import { AUTHOR, AUTHOR_IMAGE } from '@/content/blog/authors';
import MindbodyPricingArticle from './article';

const post: BlogPost = {
  slug: 'mindbody-pricing',
  title: 'How Much Does Mindbody Cost? Plans, Fees and Setup Costs',
  seoTitle: 'Mindbody Pricing 2026: Plans, Fees and Setup Costs',
  excerpt:
    'Mindbody starts at $79 a month per location in the US. See what Mindbody publishes on plans, processing fees, app fees, contracts and onboarding, and what needs a quote.',
  category: 'CRM',
  author: AUTHOR,
  authorImage: AUTHOR_IMAGE,
  publishedAt: '2026-12-03',
  updatedAt: '2026-12-03',
  readingTime: '16 min read',
  featuredImage: '/images/blog/mindbody-pricing-first-year-cost-breakdown.png',
  imageAlt:
    'Diagram of a first-year Mindbody budget showing the subscription per location, card processing fees, app new-client fees, add-ons and optional professional services as separate cost layers.',
  tags: [
    'Mindbody',
    'Pricing',
    'Studio software',
    'Payment processing',
    'Contracts',
  ],
  focusKeyword: 'mindbody pricing',
  secondaryKeywords: [
    'mindbody cost',
    'mindbody price',
    'how much does mindbody cost',
    'how much is mindbody per month',
    'mindbody software cost',
    'mindbody pricing plans',
  ],
  featured: false,
  relatedPlatform: 'mindbody',
  faqs: [
    {
      q: 'Is Mindbody free, or is there a free trial?',
      a: "No. Mindbody has no free plan; its published pricing starts at $79 per month per location in the US. Mindbody's pricing pages do not mention a free trial as of 3 December 2026. They offer a demo and a sales conversation instead, so ask directly if a trial matters to you.",
    },
    {
      q: 'Does Mindbody charge per staff member?',
      a: 'No. Every Mindbody plan includes unlimited users. The subscription rises with the number of locations, not with staff.',
    },
    {
      q: 'Do I have to use Mindbody Payments?',
      a: 'No. Mindbody states that it does not require Mindbody Payments to run your business on its software. Check whether any promotional offer you accept is tied to using it.',
    },
  ],
  guide: [
    { id: 'mindbody-pricing-at-a-glance', title: 'Mindbody pricing at a glance' },
    {
      id: 'how-much-does-mindbody-cost-per-month',
      title: 'How much does Mindbody cost per month?',
    },
    {
      id: 'why-other-websites-show-99',
      title: 'Why other websites show $99 or more for Mindbody',
    },
    {
      id: 'mindbody-plans-compared',
      title: 'Mindbody plans compared: Starter, Accelerate, Ultimate and Enterprise',
    },
    {
      id: 'cheapest-plan-online-booking',
      title:
        'Which Mindbody plan is the cheapest with online booking and client management?',
    },
    {
      id: 'which-plan-suits-which-business',
      title:
        'Which plan suits a boutique studio, a single-location Pilates studio or a multi-location business?',
    },
    {
      id: 'payment-processing-fees',
      title: 'What does Mindbody charge for payment processing?',
    },
    {
      id: 'why-card-not-present-rates-matter',
      title: 'Why card-not-present rates matter for membership studios',
    },
    {
      id: 'how-to-estimate-processing-fees',
      title: 'How to estimate your processing fees',
    },
    {
      id: 'mindbody-vs-square',
      title: "Are Mindbody's processing fees higher than Square's?",
    },
    {
      id: 'app-fees-for-new-clients',
      title: 'Mindbody app fees for new clients',
    },
    {
      id: 'add-ons-and-extra-features',
      title: 'Add-ons and features that cost extra',
    },
    {
      id: 'mindbody-without-marketing-add-ons',
      title:
        'Can you use Mindbody without paying extra for marketing or a branded app?',
    },
    {
      id: 'is-a-branded-app-worth-it',
      title: 'Is a Mindbody branded app worth adding?',
    },
    {
      id: 'setup-onboarding-implementation-fees',
      title: 'Are there setup, onboarding or implementation fees?',
    },
    {
      id: 'what-free-onboarding-does-not-decide',
      title: 'What free onboarding does not decide for you',
    },
    {
      id: 'contract-terms-cancellation-data-export',
      title: 'Mindbody contract terms, cancellation and data export fees',
    },
    {
      id: 'what-it-costs-to-export-your-data',
      title: 'What it costs to export your data',
    },
    {
      id: 'how-to-estimate-first-year-cost',
      title: 'How to estimate your first-year Mindbody cost',
    },
    {
      id: 'questions-to-ask-before-signing',
      title: 'Questions to ask before you sign a Mindbody contract',
    },
    { id: 'is-mindbody-worth-the-price', title: 'Is Mindbody worth the price?' },
    {
      id: 'getting-help-setting-up-mindbody',
      title: 'Getting help setting up Mindbody',
    },
    {
      id: 'frequently-asked-questions-about-pricing',
      title: 'Frequently asked questions about Mindbody pricing',
    },
    {
      id: 'summary-budgeting-for-mindbody',
      title: 'Summary: budgeting for Mindbody',
    },
  ],
  content: () => <MindbodyPricingArticle />,
};

export default post;