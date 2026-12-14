import type { BlogPost } from '@/content/blog/types';
import { AUTHOR, AUTHOR_IMAGE } from '@/content/blog/authors';
import BloomerangEmailIntegrationsArticle from './article';

const post: BlogPost = {
  slug: 'bloomerang-email-integrations',
  title:
    'Bloomerang Mailchimp Integration, Constant Contact and Other Email Options',
  seoTitle: 'Bloomerang Mailchimp Integration vs Constant Contact',
  excerpt:
    'How Bloomerang CRM connects with Mailchimp and Constant Contact, what syncs each way, how unsubscribes work, and where Zapier and Bloomerang email fit.',
  category: 'CRM',
  author: AUTHOR,
  authorImage: AUTHOR_IMAGE,
  publishedAt: '2026-12-14',
  updatedAt: '2026-12-14',
  readingTime: '20 min read',
  featuredImage: '/images/blog/bloomerang-email-integrations.png',
  imageAlt:
    'Diagram showing Bloomerang CRM syncing donor groups to Mailchimp and Constant Contact and receiving email activity back',
  tags: [
    'Bloomerang',
    'Mailchimp',
    'Constant Contact',
    'Email marketing',
    'Integrations',
    'Zapier',
  ],
  focusKeyword: 'bloomerang mailchimp integration',
  secondaryKeywords: [
    'bloomerang email marketing',
    'bloomerang mailchimp',
    'bloomerang constant contact integration',
    'bloomerang constant contact',
  ],
  featured: false,
  relatedPlatform: 'bloomerang',
  faqs: [
    {
      q: 'Does Bloomerang integrate with Constant Contact?',
      a: "Yes. Bloomerang CRM has a built-in Constant Contact integration. It syncs the members of one Bloomerang group to one Constant Contact list about once an hour and records Sent, Open, Bounce and Unsubscribe activity on constituent timelines in Bloomerang.",
    },
    {
      q: 'Does the Bloomerang Mailchimp integration cost extra?',
      a: "Bloomerang's help documentation and integration page don't list a separate fee for the Mailchimp or Constant Contact integration. You do need your own Mailchimp or Constant Contact account, which is billed separately. Confirm with Bloomerang if your contract or plan is unusual.",
    },
    {
      q: 'Will Mailchimp unsubscribes update Bloomerang?',
      a: 'Yes. Unsubscribes sync from Mailchimp to Bloomerang and from Bloomerang to Mailchimp. If a contact opts out of a Mailchimp group that is mapped to a Bloomerang email interest, they are unsubscribed from that email interest in Bloomerang.',
    },
    {
      q: 'Can I see Mailchimp opens and clicks in Bloomerang?',
      a: "Yes. Each Mailchimp email appears as an interaction on the constituent's Timeline, showing whether it was sent, opened and clicked, and which links were clicked. You can report on it with a constituent report filtered by the Mailchimp Mass Email channel. Activity from before you connected doesn't appear.",
    },
    {
      q: "Why isn't a constituent syncing to Mailchimp?",
      a: "Check that the record is an individual rather than an organization, is Active (not Inactive or Deceased), has a valid name and has a valid email address that isn't marked bad. Then check that the constituent is in a mapped group or email interest.",
    },
    {
      q: 'Can I use Mailchimp and Constant Contact with Bloomerang at the same time?',
      a: "Both are selected from the same Email menu in Bloomerang's integration settings, and Bloomerang's help articles don't describe running both together. Plan on one connected email platform, and confirm with Bloomerang if you have a specific reason to use two.",
    },
    {
      q: 'Is Zapier a Bloomerang email integration?',
      a: "No. Zapier is a separate automation service with its own account and plans. Bloomerang has a Zapier app, so you can connect it to email tools that don't have a built-in Bloomerang integration, but you build and maintain those connections yourself.",
    },
  ],
  guide: [
    {
      id: 'does-bloomerang-integrate-with-mailchimp',
      title: 'Does Bloomerang integrate with Mailchimp?',
    },
    {
      id: 'bloomerang-and-mailchimp-are-different-products',
      title: 'Bloomerang and Mailchimp are different products',
    },
    {
      id: 'how-the-mailchimp-integration-works',
      title: 'How the Bloomerang Mailchimp integration works',
    },
    { id: 'groups-to-tags', title: 'Groups to tags, and email interests to groups' },
    {
      id: 'unsubscribes-and-email-addresses',
      title: 'How unsubscribes and email addresses are handled',
    },
    { id: 'who-syncs-and-who-doesnt', title: "Who syncs and who doesn't" },
    {
      id: 'setting-up-the-mailchimp-integration',
      title: 'Setting up the Mailchimp integration',
    },
    {
      id: 'how-the-constant-contact-integration-works',
      title: 'How the Bloomerang Constant Contact integration works',
    },
    {
      id: 'which-constituents-sync-to-constant-contact',
      title: 'Which constituents sync to Constant Contact',
    },
    { id: 'the-duplicate-risk', title: 'The duplicate risk' },
    {
      id: 'setting-up-the-constant-contact-integration',
      title: 'Setting up the Constant Contact integration',
    },
    {
      id: 'what-bloomerang-doesnt-document-for-constant-contact',
      title: "What Bloomerang doesn't document for Constant Contact",
    },
    {
      id: 'mailchimp-vs-constant-contact',
      title: 'Bloomerang Mailchimp vs Constant Contact integration: comparison',
    },
    {
      id: 'bloomerang-built-in-email',
      title: "Bloomerang's built-in email: when you may not need either",
    },
    { id: 'where-zapier-fits', title: 'Where Zapier fits with Bloomerang' },
    {
      id: 'how-to-choose',
      title: 'How to choose the right Bloomerang email setup',
    },
    { id: 'common-mistakes', title: 'Common mistakes before switching on a sync' },
    {
      id: 'getting-help',
      title: 'Getting help with your Bloomerang email integration',
    },
    { id: 'frequently-asked-questions', title: 'Frequently asked questions' },
  ],
  content: () => <BloomerangEmailIntegrationsArticle />,
};

export default post;