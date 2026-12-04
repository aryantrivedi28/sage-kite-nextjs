import type { BlogPost } from '@/content/blog/types';
import { AUTHOR, AUTHOR_IMAGE } from '@/content/blog/authors';
import BloomerangCanadaOutsideUsArticle from './article';

const post: BlogPost = {
  slug: 'bloomerang-canada-outside-us',
  title: 'Is Bloomerang Available in Canada and Outside the United States?',
  seoTitle: 'Is Bloomerang Available in Canada and Outside the US?',
  excerpt:
    'Bloomerang works for Canadian nonprofits, but payments, currency and receipts differ outside the US. What Bloomerang confirms, country by country.',
  category: 'CRM',
  author: AUTHOR,
  authorImage: AUTHOR_IMAGE,
  publishedAt: '2026-12-03',
  updatedAt: '2026-12-03',
  readingTime: '18 min read',
  featuredImage:
    '/images/blog/bloomerang-canada-international-feature-availability.png',
  imageAlt:
    'Chart comparing Bloomerang payments, donation currency, tax receipts and privacy coverage for the United States, Canada and other countries, labeled as confirmed, inference or not published.',
  tags: [
    'Bloomerang',
    'Nonprofit CRM',
    'Canada',
    'International',
    'Payments',
    'CRA receipts',
  ],
  focusKeyword: 'bloomerang canada',
  secondaryKeywords: [
    'is bloomerang available in canada',
    'bloomerang outside the us',
    'bloomerang international',
    'bloomerang payments canada',
    'bloomerang stripe canada',
    'bloomerang cad',
    'bloomerang tax receipts canada',
  ],
  featured: false,
  relatedPlatform: 'bloomerang',
  faqs: [
    {
      q: 'Can Canadian charities issue CRA receipts from Bloomerang?',
      a: "Yes. Bloomerang's help center explains how to build an official donation receipt for Canada as a letter template, including the registration number, eligible amount, advantage and CRA website. Check how unique serial numbers will be generated, because the template maps the receipt number to the donor's account number.",
    },
    {
      q: 'Can I use Bloomerang Payments in Canada?',
      a: 'No. Bloomerang states that organizations outside the United States, including Canada, must use Stripe or Authorize.net. Bloomerang Payments pays out only to US bank accounts in US dollars.',
    },
    {
      q: 'Does Bloomerang accept donations from donors in other countries?',
      a: "Yes. Bloomerang's online forms have accepted donations from donors outside the US since 2016, with a Country field and a full address block for international addresses. That is separate from whether Bloomerang sells to organizations in those countries.",
    },
    {
      q: 'Does Bloomerang support UK Gift Aid?',
      a: 'Bloomerang has not published any Gift Aid feature or guidance as of 3 December 2026. If Gift Aid matters to you, ask Bloomerang directly and get the answer in writing.',
    },
    {
      q: 'Where does Bloomerang store donor data?',
      a: 'Bloomerang does not publish its data hosting location. Its security policy says it is SOC 2 Type 2 certified and PCI DSS compliant and offers security reports through its trust website. Ask Bloomerang for the hosting location in writing if your privacy obligations require it.',
    },
  ],
  guide: [
    {
      id: 'can-you-use-bloomerang-outside-the-us',
      title: 'Can you use Bloomerang outside the United States?',
    },
    {
      id: 'bloomerang-in-canada',
      title: 'Bloomerang in Canada: what is officially confirmed',
    },
    {
      id: 'cad-donation-forms',
      title: 'CAD donation forms with a Canadian Stripe account',
    },
    {
      id: 'cra-receipt-templates',
      title: 'CRA official donation receipt templates',
    },
    { id: 'pipeda-in-privacy-policy', title: 'PIPEDA in the privacy policy' },
    {
      id: 'canadian-payments-processors',
      title: 'Canadian payments go through Stripe or Authorize.net',
    },
    {
      id: 'what-bloomerang-has-said',
      title: 'What Bloomerang has said but not documented',
    },
    {
      id: 'payment-processing-outside-us',
      title: 'How Bloomerang payment processing works outside the US',
    },
    {
      id: 'february-2026-rule',
      title: 'The February 2026 Bloomerang Payments rule',
    },
    {
      id: 'why-non-us-cannot-use-payments',
      title: 'Why non-US organizations cannot use Bloomerang Payments',
    },
    {
      id: 'stripe-or-authorize-net',
      title: 'Stripe or Authorize.net: which is practical?',
    },
    {
      id: 'features-tied-to-payments',
      title: 'Features tied to Bloomerang Payments',
    },
    {
      id: 'recurring-gifts-and-processors',
      title: 'Recurring gifts and processors',
    },
    {
      id: 'availability-by-country',
      title: 'Bloomerang availability by country and feature',
    },
    {
      id: 'uk-australia-other-countries',
      title: 'Using Bloomerang in the UK, Australia and other countries',
    },
    {
      id: 'currency-billing-reporting',
      title: 'Currency, billing and reporting',
    },
    {
      id: 'moving-data-from-outside-us',
      title: 'Moving your data into Bloomerang from outside the US',
    },
    {
      id: 'questions-to-ask',
      title: 'Questions to ask Bloomerang before you buy or migrate',
    },
    {
      id: 'is-bloomerang-good-choice-outside-us',
      title: 'Is Bloomerang a good choice for a nonprofit outside the US?',
    },
    {
      id: 'getting-help-outside-us',
      title: 'Getting help with Bloomerang setup outside the US',
    },
    { id: 'frequently-asked-questions', title: 'Frequently asked questions' },
    { id: 'summary', title: 'Summary' },
  ],
  content: () => <BloomerangCanadaOutsideUsArticle />,
};

export default post;