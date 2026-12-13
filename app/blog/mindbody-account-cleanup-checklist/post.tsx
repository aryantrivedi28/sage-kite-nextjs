import type { BlogPost } from '@/content/blog/types';
import { AUTHOR, AUTHOR_IMAGE } from '@/content/blog/authors';
import MindbodyAccountCleanupChecklistArticle from './article';

const post: BlogPost = {
  slug: 'mindbody-account-cleanup-checklist',
  title: 'Mindbody account cleanup checklist for studios',
  seoTitle: 'Mindbody Account Cleanup Checklist for Studios',
  excerpt:
    'What to review, fix and leave alone in an existing Mindbody account, in a safe order that keeps bookings, billing and client access running.',
  category: 'CRM',
  author: AUTHOR,
  authorImage: AUTHOR_IMAGE,
  publishedAt: '2026-12-12',
  updatedAt: '2026-12-12',
  readingTime: '20 min read',
  featuredImage: '/images/blog/mindbody-account-cleanup-checklist.png',
  imageAlt:
    'Studio manager working through a Mindbody account cleanup checklist at the front desk',
  tags: [
    'Mindbody',
    'Account cleanup',
    'Studio software',
    'Data quality',
    'Operations',
  ],
  focusKeyword: 'mindbody account cleanup',
  secondaryKeywords: [
    'mindbody audit',
    'mindbody staff permissions',
    'mindbody merge duplicate clients',
    'mindbody merge accounts',
    'mindbody inactive clients',
    'mindbody booking window',
    'mindbody class cancellation policy',
    'mindbody reports',
    'revenue categories mindbody',
  ],
  featured: false,
  relatedPlatform: 'mindbody',
  faqs: [
    {
      q: 'Can a client merge in Mindbody be undone?',
      a: 'Not fully. Mindbody states that a merge cannot be completely reversed. The Unmask Merged Clients tool can separate profiles that were merged by accident, but fields that were overwritten or did not merge are not restored, so check each pair and copy across what you need before merging.',
    },
    {
      q: 'Should we delete or deactivate old clients in Mindbody?',
      a: 'Keep the history. Mindbody manages profiles as active or inactive, and lapsed clients with visit history are useful for win-back campaigns. Before making a profile inactive, clear anything still attached to it, such as an active contract, autopay, balance or unused visits.',
    },
    {
      q: 'Can instructors and front-desk staff have different permissions in Mindbody?',
      a: 'Yes. Mindbody lets you create permission groups with different levels of access and assign each staff member to one. Current plans include unlimited users, so each person can have their own login in the right group.',
    },
    {
      q: 'Does retiring a pricing option affect clients who already bought it?',
      a: 'Treat it as a separate decision. Stopping new sales is one step; deciding what happens to clients who already hold that option or contract is another. Our memberships, class packs and contracts guide covers how to handle existing members.',
    },
    {
      q: 'Should we clean up Mindbody before switching platforms?',
      a: 'Usually, yes. Merging duplicates, retiring dead pricing options and settling unpaid balances before you export data means you do not carry the same clutter into the new system. Save your baseline reports first so you have a record of the account before you leave.',
    },
  ],
  guide: [
    {
      id: 'checklist-at-a-glance',
      title: 'The Mindbody cleanup checklist at a glance',
    },
    {
      id: 'signs-you-need-cleanup',
      title: 'Signs your Mindbody account needs a cleanup',
    },
    {
      id: 'before-you-change-anything',
      title: 'Before you change anything in Mindbody',
    },
    {
      id: 'step-1-staff',
      title: 'Step 1: Clean up Mindbody staff profiles and permissions',
    },
    {
      id: 'step-2-client-records',
      title: 'Step 2: Clean up client records and merge duplicate clients in Mindbody',
    },
    {
      id: 'how-merge-works',
      title: "How Mindbody's Merge Duplicate Clients tool works",
    },
    {
      id: 'what-carries-over',
      title: 'What carries over in a Mindbody merge, and what does not',
    },
    { id: 'safer-merge', title: 'A safer way to merge duplicate client profiles' },
    {
      id: 'delete-or-deactivate',
      title: 'Should you delete or deactivate old Mindbody client profiles?',
    },
    {
      id: 'step-3-services-pricing',
      title: 'Step 3: Review services, pricing options, memberships and contracts',
    },
    {
      id: 'step-4-booking-rules',
      title: 'Step 4: Check booking rules, cancellation policies and online booking',
    },
    {
      id: 'step-5-revenue-categories',
      title: 'Step 5: Clean up revenue categories and Mindbody reports',
    },
    {
      id: 'step-6-promotions-gift-cards',
      title: 'Step 6: Tidy promotions, gift cards, products and billing loose ends',
    },
    {
      id: 'what-to-keep-deactivate',
      title: 'What to keep, deactivate, merge or leave alone in Mindbody',
    },
    {
      id: 'how-to-test',
      title: 'How to test Mindbody changes without disrupting bookings or billing',
    },
    {
      id: 'cleanup-schedule',
      title: 'A Mindbody account cleanup schedule',
    },
    {
      id: 'when-to-get-help',
      title: 'When a Mindbody cleanup is worth outside help',
    },
    { id: 'frequently-asked-questions', title: 'Frequently asked questions' },
    { id: 'the-bottom-line', title: 'The bottom line' },
  ],
  content: () => <MindbodyAccountCleanupChecklistArticle />,
};

export default post;