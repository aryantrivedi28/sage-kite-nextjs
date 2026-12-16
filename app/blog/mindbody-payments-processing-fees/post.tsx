import type { BlogPost } from '@/content/blog/types';
import { AUTHOR, AUTHOR_IMAGE } from '@/content/blog/authors';
import MindbodyPaymentsProcessingFeesArticle from './article';

const post: BlogPost = {
  slug: 'mindbody-payments-processing-fees',
  title: 'Mindbody Payments and Processing Fees: What Studios Actually Pay',
  seoTitle: 'Mindbody Processing Fees (2026): What Studios Actually Pay',
  excerpt:
    "Mindbody doesn't publish US card rates. See which payment fees are published, how autopay, refunds and chargebacks change your cost, and what to confirm.",
  category: 'CRM',
  author: AUTHOR,
  authorImage: AUTHOR_IMAGE,
  publishedAt: '2026-12-15',
  updatedAt: '2026-12-15',
  readingTime: '24 min read',
  featuredImage:
    '/images/blog/mindbody-processing-fees-card-present-vs-autopay.png',
  imageAlt:
    'Studio front desk card reader and phone autopay with a breakdown of sale, processing fee and payout',
  tags: [
    'Mindbody',
    'Payments',
    'Processing fees',
    'Studio software',
    'Operations',
  ],
  focusKeyword: 'mindbody processing fees',
  secondaryKeywords: [
    'mindbody credit card processing',
    'mindbody payment processing',
    'mindbody payments',
    'mindbody card reader',
    'mindbody transaction fees',
    'mindbody payment processor',
  ],
  featured: false,
  relatedPlatform: 'mindbody',
  faqs: [
    {
      q: 'Is payment processing included in the $79 Mindbody Starter plan?',
      a: "No. Mindbody Payments is available on every plan, including Starter, but processing is charged per transaction on top of the subscription. Mindbody's fees guide lists \"Integrated payment processing (transaction fees apply)\" separately from plan pricing.",
    },
    {
      q: 'Do I pay processing fees on declined cards?',
      a: 'Not with Mindbody Payments. Mindbody says declined, failed and dishonored credit card transactions are not charged fees. That differs from some older processors, which charge for declines.',
    },
    {
      q: 'Do I get the processing fee back when I refund a client?',
      a: "No. Mindbody doesn't charge an extra fee for a refund, but it doesn't return the original processing fee either. The refunded amount is deducted from your pending payout.",
    },
    {
      q: 'How long does it take to get paid with Mindbody Payments?',
      a: 'On daily payouts, US card payments take a minimum of one to two business days and ACH payments two to five business days after the daily batch. Your very first daily payout takes at least seven business days.',
    },
    {
      q: 'Does Mindbody charge for chargebacks?',
      a: "Yes, $15 per US credit card chargeback, refunded if you win the dispute. Mindbody lists no chargeback fee for US ACH, but the disputed funds go back to the client's bank and can't be recovered through the dispute process.",
    },
  ],
  guide: [
    {
      id: 'mindbody-processing-fees-at-a-glance',
      title: 'Mindbody processing fees at a glance',
    },
    { id: 'how-mindbody-payments-works', title: 'How Mindbody Payments works' },
    {
      id: 'what-mindbody-publishes',
      title: "What Mindbody publishes about processing fees, and what it doesn't",
    },
    {
      id: 'why-you-may-see-299-quoted',
      title: 'Why you may see 2.99% or 3.60% quoted elsewhere',
    },
    {
      id: 'card-present-vs-card-not-present',
      title: 'Card-present vs card-not-present: the split that sets your cost',
    },
    {
      id: 'payment-methods-available',
      title: 'Payment methods available to US studios',
    },
    {
      id: 'other-payment-costs',
      title: 'Other Mindbody payment costs to budget for',
    },
    { id: 'card-updater', title: 'Card Updater: worth knowing about before the invoice arrives' },
    { id: 'mindbody-app-marketing-fees', title: 'Mindbody app marketing-tool fees' },
    {
      id: 'illustrative-calculations',
      title: 'What studios actually pay: illustrative calculations',
    },
    {
      id: 'small-transactions-cost-more',
      title: 'Why small transactions cost more in percentage terms',
    },
    { id: 'monthly-bill', title: 'How the percentage changes a monthly bill' },
    {
      id: 'membership-studios-cnp',
      title: 'Why membership studios should focus on the card-not-present rate',
    },
    {
      id: 'canada-example',
      title: 'A published example of the card-present gap: Canada',
    },
    {
      id: 'payouts-refunds-reconciliation',
      title: 'Mindbody payouts, refunds and reconciliation',
    },
    { id: 'when-do-you-get-paid', title: 'When do you get paid?' },
    { id: 'why-deposit-lower', title: 'Why your deposit is lower than your sales' },
    { id: 'how-to-reconcile', title: 'How to reconcile Mindbody Payments' },
    {
      id: 'failed-ach-autopays',
      title: "Failed ACH autopays don't look like failures",
    },
    {
      id: 'surcharging',
      title: 'Surcharging and passing Mindbody fees to clients',
    },
    {
      id: 'different-processor',
      title: 'Can you use a different payment processor with Mindbody?',
    },
    {
      id: 'switching-from-older-processor',
      title: 'Switching to Mindbody Payments from an older processor',
    },
    {
      id: 'questions-to-ask',
      title: 'Questions to ask Mindbody before you sign or switch',
    },
    {
      id: 'when-professional-setup-help-is-worthwhile',
      title: 'When professional setup help is worthwhile',
    },
    { id: 'frequently-asked-questions', title: 'Frequently asked questions' },
    { id: 'the-bottom-line', title: 'The bottom line' },
  ],
  content: () => <MindbodyPaymentsProcessingFeesArticle />,
};

export default post;