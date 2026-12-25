import type { BlogPost } from '@/content/blog/types';
import { AUTHOR, AUTHOR_IMAGE } from '@/content/blog/authors';
import BloomerangIntegrationsOverviewArticle from './article';

const post: BlogPost = {
  slug: 'bloomerang-integrations-overview',
  title: 'Bloomerang Integrations: What Connects and What Needs a Workaround',
  seoTitle: 'Bloomerang Integrations: What Connects and What Needs a Workaround',
  excerpt:
    'Which Bloomerang integrations are built in, vendor-built, Zapier or API, what data moves and in which direction, and what to do when nothing connects directly.',
  category: 'CRM',
  author: AUTHOR,
  authorImage: AUTHOR_IMAGE,
  publishedAt: '2026-12-24',
  updatedAt: '2026-12-24',
  readingTime: '28 min read',
  featuredImage: '/images/blog/bloomerang-integrations-overview.png',
  imageAlt:
    'Diagram showing how data moves between Bloomerang CRM and Mailchimp, QuickBooks Online and Bloomerang Fundraising',
  tags: [
    'Bloomerang',
    'Integrations',
    'QuickBooks',
    'Mailchimp',
    'Zapier',
    'Nonprofit CRM',
  ],
  focusKeyword: 'bloomerang integrations',
  secondaryKeywords: [
    'bloomerang quickbooks integration',
    'bloomerang mailchimp integration',
    'bloomerang zapier',
    'bloomerang api',
    'bloomerang fundraising integrations',
    'bloomerang accounting integrations',
  ],
  featured: false,
  relatedPlatform: 'bloomerang',
  guide: [
    { id: 'which-product-you-have', title: 'First, check which Bloomerang product you have' },
    {
      id: 'what-integrations-supported',
      title: 'What Integrations Does Bloomerang Support?',
    },
    { id: 'which-way-data-moves', title: 'Which way does the data move?' },
    { id: 'built-in-crm-integrations', title: 'Bloomerang CRM Integrations' },
    {
      id: 'fundraising-and-volunteer-connections',
      title: 'Bloomerang Fundraising and Volunteer Connections',
    },
    { id: 'are-integrations-two-way', title: 'Are Bloomerang Integrations Two-Way?' },
    { id: 'email-integrations', title: 'Bloomerang Email Integrations' },
    { id: 'mailchimp-integration', title: 'Bloomerang Mailchimp Integration' },
    {
      id: 'constant-contact-integration',
      title: 'Bloomerang Constant Contact Integration',
    },
    { id: 'accounting-integrations', title: 'Bloomerang Accounting Integrations' },
    { id: 'quickbooks-integration', title: 'Bloomerang QuickBooks Integration' },
    { id: 'bloomerang-and-aplos', title: 'Bloomerang and Aplos' },
    {
      id: 'sage-intacct-xero-netsuite',
      title: 'What About Sage Intacct, Xero and NetSuite?',
    },
    {
      id: 'fundraising-donation-integrations',
      title: 'Fundraising and Donation Platform Integrations',
    },
    { id: 'bloomerang-fundraising-integration', title: 'Bloomerang Fundraising' },
    { id: 'givebutter', title: 'Givebutter' },
    { id: 'fundraise-up', title: 'Fundraise Up' },
    { id: 'donorbox-and-others', title: 'Donorbox and Other Donation Tools' },
    { id: 'website-forms-event-integrations', title: 'Website Forms and Event Integrations' },
    { id: 'embedding-giving-forms', title: 'Embedding Bloomerang Giving Forms on Your Website' },
    { id: 'eventbrite-event-workflows', title: 'Eventbrite and Other Event Workflows' },
    {
      id: 'zapier-with-bloomerang',
      title: 'Using Zapier With Bloomerang: What Can You Automate?',
    },
    { id: 'avoid-duplicate-donors', title: 'How to avoid creating duplicate donors' },
    { id: 'does-bloomerang-have-an-api', title: 'Does Bloomerang Have an API?' },
    {
      id: 'what-data-syncs',
      title: 'What Data Do Bloomerang Integrations Actually Sync?',
    },
    {
      id: 'which-method-should-you-use',
      title: 'Built-In Integration, Connector, API or Manual Import: Which Should You Use?',
    },
    {
      id: 'when-no-direct-integration',
      title: 'What to Do When There Is No Direct Bloomerang Integration',
    },
    { id: 'manual-import-workaround', title: 'When a manual import is the right workaround' },
    {
      id: 'common-integration-problems',
      title: 'Common Bloomerang Integration Problems and How to Fix Them',
    },
  ],
  content: () => <BloomerangIntegrationsOverviewArticle />,
};

export default post;