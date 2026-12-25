import type { BlogPost } from '@/content/blog/types';
import { AUTHOR, AUTHOR_IMAGE } from '@/content/blog/authors';
import MindbodyDataMigrationChecklistArticle from './article';

const post: BlogPost = {
  slug: 'mindbody-data-migration-checklist',
  title:
    'Moving to Mindbody From Another Platform: Data Migration and Go-Live Checklist',
  seoTitle: 'Mindbody Data Migration: Moving and Go-Live Checklist',
  excerpt:
    'Mindbody data migration explained: what transfers, what needs manual setup, how to handle autopays and cards, and a go-live checklist for studios.',
  category: 'CRM',
  author: AUTHOR,
  authorImage: AUTHOR_IMAGE,
  publishedAt: '2026-12-25',
  updatedAt: '2026-12-25',
  readingTime: '28 min read',
  featuredImage: '/images/blog/mindbody-data-migration-checklist.png',
  imageAlt:
    'Studio manager working through a software migration checklist at the front desk',
  tags: [
    'Mindbody',
    'Data migration',
    'Studio software',
    'Onboarding',
    'Operations',
  ],
  focusKeyword: 'mindbody data migration',
  secondaryKeywords: [
    'switch to Mindbody',
    'Mindbody data conversion',
    'Mindbody data import',
    'Mindbody import',
    'Mindbody data transfer',
    'Mindbody implementation',
    'Mindbody onboarding',
    'Mindbody consultant',
  ],
  featured: false,
  relatedPlatform: 'mindbody',
  guide: [
    {
      id: 'what-to-know-before-you-switch',
      title: 'What to know before you switch to Mindbody',
    },
    {
      id: 'what-data-can-you-transfer',
      title: 'What data can you transfer to Mindbody?',
    },
    {
      id: 'client-records',
      title: 'Client records and contact details',
    },
    {
      id: 'memberships-and-class-packs',
      title: 'Memberships and class packs',
    },
    {
      id: 'bookings-and-attendance',
      title: 'Bookings and attendance history',
    },
    {
      id: 'staff-services-settings',
      title: 'Staff, services and business settings',
    },
    {
      id: 'what-mindbody-does-not-import',
      title: 'What Mindbody does not import',
    },
    {
      id: 'recurring-payments-and-saved-cards',
      title: 'What happens to recurring payments and saved cards?',
    },
    {
      id: 'can-saved-cards-be-moved',
      title: 'Can saved cards be moved to Mindbody?',
    },
    {
      id: 'move-autopay-members',
      title: 'How to move autopay members without double billing',
    },
    {
      id: 'prepare-current-platform',
      title: 'Prepare your current platform for the move',
    },
    {
      id: 'what-you-can-export',
      title: 'What you can export from common studio platforms',
    },
    {
      id: 'clean-up-data',
      title: 'Clean up your data before the export',
    },
    {
      id: 'how-the-process-works',
      title: 'How the Mindbody data migration process works',
    },
    {
      id: 'configure-mindbody-first',
      title: 'Configure Mindbody first',
    },
    {
      id: 'send-data-log-changes',
      title: 'Send your data and log every change',
    },
    {
      id: 'check-imported-data',
      title: 'Check the imported data',
    },
    {
      id: 'how-long-does-it-take',
      title: 'How long does moving to Mindbody take?',
    },
  ],
  content: () => <MindbodyDataMigrationChecklistArticle />,
};

export default post;