import type { BlogPost } from '@/content/blog/types';
import { AUTHOR, AUTHOR_IMAGE } from '@/content/blog/authors';
import BloomerangQuickBooksIntegrationArticle from './article';

const post: BlogPost = {
  slug: 'bloomerang-quickbooks-integration',
  title: 'Bloomerang and QuickBooks: What Syncs and How to Set It Up',
  seoTitle: 'Bloomerang QuickBooks Integration: What Syncs and Setup',
  excerpt:
    'Yes, Bloomerang integrates with QuickBooks. See which workflows sync, how to map gifts to the right accounts, and how to test the sync before your bookkeeper relies on it.',
  category: 'CRM',
  author: AUTHOR,
  authorImage: AUTHOR_IMAGE,
  publishedAt: '2026-12-21',
  updatedAt: '2026-12-21',
  readingTime: '22 min read',
  featuredImage: '/images/blog/bloomerang-quickbooks-integration.png',
  imageAlt:
    'Diagram showing Bloomerang CRM syncing donations to QuickBooks Online and QuickBooks sales receipts returning to Bloomerang',
  tags: [
    'Bloomerang',
    'QuickBooks',
    'Accounting',
    'Integrations',
    'Nonprofit CRM',
  ],
  focusKeyword: 'bloomerang quickbooks integration',
  secondaryKeywords: [
    'bloomerang quickbooks sync',
    'quickbooks online to bloomerang',
    'bloomerang quickbooks desktop',
    'bloomerang fundraising quickbooks',
    'bloomerang quickbooks mapping',
  ],
  featured: false,
  relatedPlatform: 'bloomerang',
  guide: [
    {
      id: 'does-bloomerang-integrate-with-quickbooks',
      title: 'Does Bloomerang integrate with QuickBooks?',
    },
    {
      id: 'which-combination',
      title: 'Which Bloomerang and QuickBooks combination do you have?',
    },
    {
      id: 'what-syncs-bloomerang-crm-to-quickbooks-online',
      title: 'What syncs between Bloomerang CRM and QuickBooks Online?',
    },
    {
      id: 'donations-refunds-pledges',
      title: 'Donations, refunds and pledges',
    },
    {
      id: 'donor-names-duplicate-customers',
      title: 'Donor names and duplicate customers',
    },
    { id: 'processing-fees-payouts', title: 'Processing fees and payouts' },
    { id: 'recurring-membership', title: 'Recurring donations and membership payments' },
    { id: 'what-does-not-sync', title: 'What does not sync?' },
    {
      id: 'quickbooks-to-bloomerang',
      title: 'Can QuickBooks Online send donations into Bloomerang?',
    },
    {
      id: 'timing-holds-statuses',
      title: 'How the Bloomerang and QuickBooks sync works: timing, holds and statuses',
    },
    { id: 'sync-statuses', title: 'Sync statuses' },
    { id: 'automatic-pauses', title: 'Automatic pauses' },
    {
      id: 'what-to-prepare',
      title: 'What to prepare before you connect Bloomerang to QuickBooks',
    },
    {
      id: 'how-to-connect-bloomerang-crm',
      title: 'How to connect Bloomerang CRM to QuickBooks Online',
    },
    {
      id: 'building-mapping-rules',
      title: 'Building mapping rules that put gifts in the right accounts',
    },
    {
      id: 'setting-up-quickbooks-to-bloomerang',
      title: 'Setting up the QuickBooks Online to Bloomerang sync',
    },
    {
      id: 'desktop-or-fundraising',
      title: 'What if you use QuickBooks Desktop or Bloomerang Fundraising?',
    },
    {
      id: 'how-to-test-the-first-sync',
      title: 'How to test the first sync before you rely on it',
    },
    {
      id: 'common-problems-and-fixes',
      title: 'Common Bloomerang QuickBooks sync problems and how to fix them',
    },
    {
      id: 'clearing-needs-attention',
      title: 'Clearing a Needs Attention transaction',
    },
    {
      id: 'limitations-before-switching-on',
      title: 'Limitations to know before you switch on the integration',
    },
    {
      id: 'when-should-a-nonprofit-get-help',
      title: 'When should a nonprofit get help with the integration?',
    },
  ],
  content: () => <BloomerangQuickBooksIntegrationArticle />,
};

export default post;
