import type { BlogPost } from '@/content/blog/types';
import { AUTHOR, AUTHOR_IMAGE } from '@/content/blog/authors';
import MindbodyMembershipsClassPacksContractsArticle from './article';

const post: BlogPost = {
  slug: 'mindbody-memberships-class-packs-contracts',
  title: 'How to set up memberships, class packs and contracts in Mindbody',
  seoTitle:
    'Mindbody Memberships, Class Packs and Contracts: Setup Guide',
  excerpt:
    'How Mindbody pricing options, membership tiers, contracts and autopays fit together, which settings depend on your plan, and the setup mistakes to avoid.',
  category: 'CRM',
  author: AUTHOR,
  authorImage: AUTHOR_IMAGE,
  publishedAt: '2026-12-10',
  updatedAt: '2026-12-10',
  readingTime: '22 min read',
  featuredImage:
    '/images/blog/mindbody-memberships-class-packs-contracts-diagram.png',
  imageAlt:
    'Diagram of the three layers of a Mindbody membership: a pricing option for access, a contract with autopay for billing, and a membership tier for perks',
  tags: [
    'Mindbody',
    'Memberships',
    'Pricing options',
    'Contracts',
    'Studio software',
  ],
  focusKeyword: 'mindbody membership setup',
  secondaryKeywords: [
    'mindbody pricing options',
    'mindbody class pack',
    'mindbody contracts',
    'mindbody autopay',
    'mindbody packages',
    'mindbody intro offer contract',
  ],
  featured: false,
  relatedPlatform: 'mindbody',
  faqs: [
    {
      q: 'Can I pause a month-to-month membership in Mindbody?',
      a: 'No. Mindbody does not allow month-to-month contracts to be suspended. To pause one, terminate it and sell it again when the client returns. Set-number contracts can be suspended.',
    },
    {
      q: 'Do member discounts apply to contracts?',
      a: 'No. Mindbody states that membership discounts do not apply to contracts or packages. Contracts also ignore intro, early-bird and members-only discounts on the pricing options inside them. Set the price you want on the contract itself.',
    },
    {
      q: "Why didn't a contract auto-renew?",
      a: 'A common cause is a declined final autopay, which stops auto-renewal unless "Convert Declined Credit Card AutoPays to Negative Account Balances after [X] Days" is enabled. Also check that the contract was set to renew, and that Auto-renewing? was not cleared on the client\'s contract.',
    },
    {
      q: 'Can clients cancel their contract online?',
      a: 'Only if you allow it. Each contract has a setting for whether clients can terminate online. Changing it applies retroactively, including to clients who already hold the contract.',
    },
    {
      q: 'Can Starter sell packages or promo codes?',
      a: "No. On Mindbody's current breakdown, selling packages and running promotions (promo codes) need Accelerate or Ultimate. Starter can sell single, multiple and unlimited pricing options and contracts.",
    },
    {
      q: 'Can class packs roll over inside a contract?',
      a: "Yes, if you set them up that way. Mindbody describes limited rollover and ongoing rollover setups. Ongoing rollover uses a pricing option that activates on the client's first visit. If you do not want rollover, match the pass duration to the autopay.",
    },
  ],
  guide: [
    { id: 'quick-answer', title: 'Quick answer' },
    {
      id: 'how-mindbody-structures-what-you-sell',
      title: 'How Mindbody structures what you sell',
    },
    {
      id: 'which-to-use',
      title: 'Drop-in, class pack, unlimited or capped membership: which to use',
    },
    {
      id: 'decisions-before-you-build',
      title: 'Decisions to make before you build anything',
    },
    {
      id: 'service-categories',
      title: 'Service categories and pricing relationships',
    },
    { id: 'how-many-options', title: 'How many pricing options to offer' },
    { id: 'expiry-and-activation', title: 'Expiry and activation' },
    { id: 'usage-limits', title: 'Usage limits' },
    { id: 'member-perks', title: 'Member perks' },
    {
      id: 'renewal-policy',
      title: 'Renewal, suspension and cancellation policy',
    },
    { id: 'agreement-terms', title: 'Agreement terms' },
    {
      id: 'how-to-set-up-a-class-pack',
      title: 'How to set up a class pack in Mindbody',
    },
    { id: 'off-peak-packs', title: 'Off-peak and restricted packs' },
    { id: 'custom-activation', title: 'Custom activation dates' },
    {
      id: 'how-to-set-up-a-recurring-membership',
      title: 'How to set up a recurring membership with a contract',
    },
    {
      id: 'step-1-build-pricing-option',
      title: 'Step 1: build the pricing option the contract will sell',
    },
    {
      id: 'step-2-how-autopay-runs',
      title: 'Step 2: choose how autopay runs',
    },
    {
      id: 'step-3-set-or-month-to-month',
      title: 'Step 3: choose a set number of autopays or month-to-month',
    },
    {
      id: 'step-4-four-week-billing',
      title: 'Step 4: use 4-week billing if you cap weekly visits',
    },
    { id: 'step-5-start-date', title: 'Step 5: set the start date' },
    {
      id: 'step-6-after-last-payment',
      title: 'Step 6: decide what happens after the last payment',
    },
    {
      id: 'step-7-remaining-settings',
      title: 'Step 7: review the remaining contract settings',
    },
    {
      id: 'how-to-add-membership-tiers',
      title: 'How to add membership tiers and perks',
    },
    {
      id: 'intro-offers-leading-into-membership',
      title: 'Intro offers that lead into a membership',
    },
    {
      id: 'renewals-suspensions-cancellations',
      title: 'Renewals, suspensions, cancellations and failed payments',
    },
    {
      id: 'what-depends-on-your-plan',
      title: 'What depends on your Mindbody plan',
    },
    {
      id: 'common-setup-mistakes',
      title: 'Common Mindbody membership setup mistakes',
    },
    {
      id: 'how-to-fix-existing-setup',
      title: 'How to fix an existing Mindbody pricing setup',
    },
    { id: 'frequently-asked-questions', title: 'Frequently asked questions' },
    { id: 'when-to-get-help', title: 'When to get help with your Mindbody setup' },
  ],
  content: () => <MindbodyMembershipsClassPacksContractsArticle />,
};

export default post;