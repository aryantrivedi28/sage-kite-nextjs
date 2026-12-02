import type { BlogPost } from '@/content/blog/types';
import { AUTHOR, AUTHOR_IMAGE } from '@/content/blog/authors';
import BloomerangPricingArticle from './article';

const post: BlogPost = {
  slug: 'bloomerang-pricing',
  title:
    'How Much Does Bloomerang Cost? Pricing, Onboarding and Data Conversion Costs',
  seoTitle:
    'Bloomerang Pricing: Costs, Onboarding and Data Conversion (Dec 2026)',
  excerpt:
    'What Bloomerang costs in 2026, what onboarding and data conversion include, and the payment fees to budget for. A first-year cost worksheet for nonprofits.',
  category: 'CRM',
  author: AUTHOR,
  authorImage: AUTHOR_IMAGE,
  publishedAt: '2026-12-02',
  updatedAt: '2026-12-02',
  readingTime: '13 min read',
  featuredImage: '/images/blog/bloomerang-first-year-cost-breakdown.png',
  imageAlt:
    'Diagram of a first-year Bloomerang budget showing subscription, onboarding, data conversion, payment processing fees and internal staff time as separate cost layers.',
  tags: [
    'Bloomerang',
    'Pricing',
    'Nonprofit CRM',
    'Payment processing',
    'Data conversion',
  ],
  focusKeyword: 'bloomerang pricing',
  secondaryKeywords: [
    'bloomerang cost',
    'how much does bloomerang cost',
    'bloomerang crm pricing',
    'bloomerang pricing tiers',
    'bloomerang fees',
  ],
  featured: false,
  relatedPlatform: 'bloomerang',
  faqs: [
    {
      q: 'Is Bloomerang billed monthly or annually?',
      a: 'Bloomerang lists its prices per month, but its pricing page states that all three products are billed annually. Budget for the yearly amount.',
    },
    {
      q: 'Does Bloomerang have a free trial or free plan?',
      a: "Bloomerang's pricing page and FAQ do not mention a free trial or a free plan as of 2 December 2026. The pricing page offers a demo, a product tour and a quote request instead. Some third-party sites say otherwise, so ask Bloomerang directly if a trial matters to you.",
    },
    {
      q: 'Can I buy Bloomerang Fundraising without Bloomerang CRM?',
      a: "No. Bloomerang's pricing page states that Bloomerang Fundraising must be purchased as part of a bundle with Bloomerang CRM.",
    },
    {
      q: 'Does the price change as our database grows?',
      a: 'Bloomerang prices by record count, so a larger database generally means a higher tier. Bloomerang does not publish how or when prices change during a contract, so confirm this in your quote.',
    },
  ],
  guide: [
    { id: 'bloomerang-pricing-at-a-glance', title: 'Bloomerang pricing at a glance' },
    {
      id: 'why-other-websites-show-different-prices',
      title: 'Why other websites show different Bloomerang prices',
    },
    {
      id: 'what-makes-your-price-go-up',
      title: 'What makes your Bloomerang price go up?',
    },
    {
      id: 'is-onboarding-included',
      title: 'Is onboarding included in Bloomerang pricing?',
    },
    {
      id: 'what-standard-onboarding-does-not-decide',
      title: 'What standard onboarding does not decide for you',
    },
    { id: 'extra-consulting-services', title: 'Extra consulting services' },
    {
      id: 'what-does-data-conversion-cost',
      title: 'What does Bloomerang data conversion cost?',
    },
    {
      id: 'what-affects-conversion-scope',
      title: 'What affects data conversion scope and cost',
    },
    {
      id: 'third-party-conversion-estimates',
      title: 'Third-party conversion estimates',
    },
    {
      id: 'payment-processing-fees',
      title: "What are Bloomerang's payment processing fees?",
    },
    {
      id: 'how-to-estimate-payment-fees',
      title: 'How to estimate payment fees for your budget',
    },
    {
      id: 'costs-not-on-the-invoice',
      title: 'Costs that will not appear on your Bloomerang invoice',
    },
    {
      id: 'first-year-cost-worksheet',
      title: 'First-year Bloomerang cost worksheet',
    },
    {
      id: 'questions-to-ask-in-your-quote',
      title: 'Questions to ask in your Bloomerang quote',
    },
    {
      id: 'when-is-outside-help-worth-it',
      title: 'When is outside help worth the cost?',
    },
    {
      id: 'frequently-asked-questions-about-pricing',
      title: 'Frequently asked questions about Bloomerang pricing',
    },
    {
      id: 'summary-budgeting-for-bloomerang',
      title: 'Summary: budgeting for Bloomerang',
    },
  ],
  content: () => <BloomerangPricingArticle />,
};

export default post;