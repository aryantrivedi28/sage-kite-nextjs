import type { BlogPost } from '@/content/blog/types';
import { AUTHOR, AUTHOR_IMAGE } from '@/content/blog/authors';
import BloomerangFundsCampaignsAppealsArticle from './article';

const post: BlogPost = {
  slug: 'bloomerang-funds-campaigns-appeals',
  title: 'Funds, Campaigns and Appeals in Bloomerang: A Coding Guide',
  seoTitle: 'Funds, Campaigns and Appeals in Bloomerang: A Coding Guide',
  excerpt:
    'How to use funds, campaigns and appeals in Bloomerang CRM: a planning method, gift-entry walk-through, worked examples, common mistakes and how to fix them.',
  category: 'CRM',
  author: AUTHOR,
  authorImage: AUTHOR_IMAGE,
  publishedAt: '2026-11-28',
  updatedAt: '2026-11-28',
  readingTime: '14 min read',
  featuredImage: '/images/blog/bloomerang-funds-campaigns-appeals.png',
  imageAlt:
    'Bloomerang funds, campaigns and appeals coding guide for nonprofits',
  tags: [
    'Bloomerang',
    'Nonprofit CRM',
    'Gift coding',
    'Fundraising',
    'Reporting',
  ],
  focusKeyword: 'bloomerang funds campaigns appeals',
  secondaryKeywords: ['bloomerang gift entry', 'bloomerang gift coding'],
  featured: false,
  relatedPlatform: 'bloomerang',
  faqs: [
    {
      q: 'What is the difference between a fund, a campaign and an appeal in Bloomerang?',
      a: 'A fund shows where the money will be used. A campaign tracks a larger fundraising effort with a target. An appeal records how the donor was asked. All three are fields on a transaction.',
    },
    {
      q: 'How do you code a donation in Bloomerang?',
      a: 'Enter the donation, choose a fund (required), then the campaign and appeal that apply, then the other details. Follow your coding policy for blank values.',
    },
    {
      q: 'What is gift coding for a nonprofit?',
      a: 'It is tagging each gift with consistent information about its purpose, source and ask, so you can analyze fundraising later. In Bloomerang, that mainly means fund, campaign and appeal.',
    },
    {
      q: 'Can a donation be assigned to more than one fund?',
      a: 'Yes, by entering it as a split payment. A payment can have up to 10 parts, each with its own amount and, for a standard donation, its own fund, campaign and appeal.',
    },
    {
      q: 'How should nonprofits name funds and campaigns?',
      a: 'Match fund names to your accounting system, make appeal names specific, include the year, and use one format. Bloomerang does not allow duplicate names.',
    },
    {
      q: 'Why is consistent gift coding important?',
      a: 'Reports can only group what was entered the same way. Inconsistent coding splits one effort into several lines and hides gifts from analysis.',
    },
  ],
  guide: [
    {
      id: 'understanding-funds-campaigns-appeals',
      title: 'Understanding funds, campaigns and appeals in Bloomerang',
    },
    { id: 'fund', title: 'Fund: what is the money for?' },
    { id: 'campaign', title: 'Campaign: how is this effort doing?' },
    { id: 'appeal', title: 'Appeal: which ask worked?' },
    {
      id: 'how-they-work-together',
      title: 'How funds, campaigns and appeals work together on one gift',
    },
    {
      id: 'how-to-plan-your-coding-structure',
      title: 'How to plan your coding structure before entering gifts',
    },
    { id: 'how-to-code-a-gift', title: 'How to code a gift in Bloomerang' },
    {
      id: 'practical-gift-coding-examples',
      title: 'Practical gift-coding examples',
    },
    {
      id: 'common-gift-coding-mistakes',
      title: 'Common Bloomerang gift-coding mistakes',
    },
    {
      id: 'how-to-check-your-coding-structure',
      title: 'How to check whether your coding structure is working',
    },
    { id: 'best-practices', title: 'Best practices for clean gift coding' },
    {
      id: 'when-a-nonprofit-may-need-help',
      title: 'When a nonprofit may need help with Bloomerang setup',
    },
    { id: 'frequently-asked-questions', title: 'Frequently asked questions' },
    { id: 'conclusion', title: 'Conclusion' },
  ],
  content: () => <BloomerangFundsCampaignsAppealsArticle />,
};

export default post;