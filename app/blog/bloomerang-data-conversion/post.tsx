import type { BlogPost } from '@/content/blog/types';
import { AUTHOR, AUTHOR_IMAGE } from '@/content/blog/authors';
import BloomerangDataConversionArticle from './article';

const post: BlogPost = {
  slug: 'bloomerang-data-conversion',
  title: 'Bloomerang Data Conversion: Your Options and What to Clean Up First',
  seoTitle: 'Bloomerang Data Conversion: Options and What to Clean First',
  excerpt:
    'Moving to Bloomerang? See which records convert or import, what must be entered by hand, and what to clean before your data moves.',
  category: 'CRM',
  author: AUTHOR,
  authorImage: AUTHOR_IMAGE,
  publishedAt: '2026-12-11',
  updatedAt: '2026-12-11',
  readingTime: '24 min read',
  featuredImage: '/images/blog/bloomerang-data-conversion-cleanup.png',
  imageAlt:
    'Diagram showing messy donor spreadsheet records being cleaned and checked before moving into Bloomerang',
  tags: [
    'Bloomerang',
    'Data migration',
    'Nonprofit CRM',
    'Data cleanup',
    'Imports',
  ],
  focusKeyword: 'bloomerang data conversion',
  secondaryKeywords: [
    'bloomerang data migration',
    'bloomerang import',
    'bloomerang data import',
    'bloomerang import template',
    'bloomerang import fields',
    'donor data migration',
    'donor database cleanup',
  ],
  featured: false,
  relatedPlatform: 'bloomerang',
  faqs: [
    {
      q: 'Does Bloomerang charge for data conversion?',
      a: "Bloomerang doesn't publish which plans include data conversion or whether it carries a separate fee. Its pricing page lists onboarding and data conversion among its resources but gives no conversion price. Ask your Bloomerang representative before signing. Our Bloomerang pricing guide covers what Bloomerang does and doesn't publish about costs.",
    },
    {
      q: 'How long does Bloomerang data conversion take?',
      a: 'Bloomerang gives a standard conversion timeline of 12 to 14 weeks, and says most nonprofits are up and running in as little as five weeks. How long your project takes also depends on how much cleanup and review your team does. The full Bloomerang implementation timeline explains how conversion fits with the other stages.',
    },
    {
      q: 'Can I import data into Bloomerang myself?',
      a: "Yes. Data Tools > Import accepts CSV files of up to 10,000 rows and 2 MB for constituents, groups, donations, interactions and notes. Pledges, recurring donations, tasks and refunds must be entered manually, and households can't be created by import.",
    },
    {
      q: 'Will importing old gifts send thank-you emails?',
      a: 'It can. Bloomerang says a donation imported with a date in the last 30 days can qualify a constituent for a donation automation, and imported birthdays can trigger a birthday automation. Review active Journey Automations before importing.',
    },
    {
      q: 'Can I undo a Bloomerang import or a duplicate merge?',
      a: 'Not easily. Bloomerang describes imports as largely irreversible and states that merges are permanent. Test with a few rows first, and keep a backup of the old data.',
    },
    {
      q: 'Which databases can Bloomerang convert from?',
      a: "Bloomerang doesn't publish a list of supported source systems. If you are moving from another donor database or from spreadsheets, ask the conversion team what they can take and in what format.",
    },
  ],
  guide: [
    {
      id: 'conversion-or-import',
      title: "Conversion or import: what's the difference in Bloomerang?",
    },
    {
      id: 'your-options',
      title: 'Your options for getting data into Bloomerang',
    },
    {
      id: 'what-data-can-move',
      title: 'What data can move to Bloomerang?',
    },
    {
      id: 'what-to-clean-up-first',
      title: 'What to clean up first, in order',
    },
    {
      id: 'cleanup-1-duplicates',
      title: '1. Duplicates and joint records',
    },
    {
      id: 'cleanup-2-names',
      title: '2. Names, record types and status flags',
    },
    {
      id: 'cleanup-3-contact',
      title: '3. Addresses, emails and phone numbers',
    },
    {
      id: 'cleanup-4-households',
      title: '4. Households and relationships',
    },
    {
      id: 'cleanup-5-coding',
      title: '5. Fund, campaign and appeal coding',
    },
    {
      id: 'cleanup-6-recurring',
      title: '6. Recurring gifts and pledge status',
    },
    {
      id: 'cleanup-7-custom-fields',
      title: '7. Custom fields and free-text notes',
    },
    {
      id: 'cleanup-8-archive',
      title: '8. Old and lapsed records you may archive',
    },
    {
      id: 'decisions-before-you-export',
      title: 'Decisions to make before you export',
    },
    {
      id: 'how-to-prepare-import-files',
      title: 'How to prepare Bloomerang import files',
    },
    {
      id: 'field-mapping',
      title: 'Field mapping and data relationships',
    },
    {
      id: 'testing-and-checks',
      title: 'Testing and post-conversion checks',
    },
    {
      id: 'reviewing-converted-data',
      title: 'Reviewing a converted test database',
    },
    {
      id: 'testing-import',
      title: 'Testing a self-service import',
    },
    {
      id: 'reconciling',
      title: 'Reconciling gift totals',
    },
    {
      id: 'checking-journeys',
      title: 'Checking Journey Automation before go-live',
    },
    {
      id: 'what-needs-manual-work',
      title: 'What usually needs manual work or extra help',
    },
    {
      id: 'pre-migration-checklist',
      title: 'Printable pre-migration checklist',
    },
    {
      id: 'frequently-asked-questions',
      title: 'Frequently asked questions about Bloomerang data conversion',
    },
    {
      id: 'getting-help',
      title: 'Getting help with your Bloomerang data migration',
    },
  ],
  content: () => <BloomerangDataConversionArticle />,
};

export default post;