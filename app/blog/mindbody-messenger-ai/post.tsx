import type { BlogPost } from '@/content/blog/types';
import { AUTHOR, AUTHOR_IMAGE } from '@/content/blog/authors';
import MindbodyMessengerAiArticle from './article';

const post: BlogPost = {
  slug: 'mindbody-messenger-ai',
  title: 'Mindbody Messenger AI: What It Does, What It Needs and Whether to Use It',
  seoTitle: 'Mindbody Messenger[ai]: Features, Requirements & Fit',
  excerpt:
    'What Mindbody Messenger[ai] does, which plans can add it, setup needs and limits, and how it compares with AI Concierge.',
  category: 'CRM',
  author: AUTHOR,
  authorImage: AUTHOR_IMAGE,
  publishedAt: '2026-12-05',
  updatedAt: '2026-12-05',
  readingTime: '18 min read',
  featuredImage: '/images/blog/mindbody-messenger-ai-missed-call-to-booking.png',
  imageAlt:
    'Diagram of how Mindbody Messenger[ai] turns a missed call into a booking: the call is forwarded, the client gets a text, replies to book, and the booking appears in the Mindbody schedule, with unclear requests passed to staff.',
  tags: [
    'Mindbody',
    'AI',
    'Messenger AI',
    'Studio software',
    'Front desk',
  ],
  focusKeyword: 'mindbody messenger ai',
  secondaryKeywords: [
    'mindbody ai concierge',
    'mindbody messenger',
    'mindbody ai',
    'mindbody ai receptionist',
    'mindbody ai assistant',
  ],
  featured: false,
  relatedPlatform: 'mindbody',
  faqs: [
    {
      q: 'Is Messenger[ai] included in my Mindbody plan?',
      a: 'No. Messenger[ai] is an optional add-on on Accelerate and Ultimate and is not available on Starter. On Ultimate, the AI product Mindbody lists as included is AI Concierge, not Messenger[ai].',
    },
    {
      q: 'How much does Mindbody Messenger[ai] cost?',
      a: "Mindbody does not publish a price for Messenger[ai]. It is quoted through Mindbody's sales team, so ask for the monthly price and contract term in writing.",
    },
    {
      q: 'Is there a free trial of Messenger[ai]?',
      a: "No. Mindbody's documentation says there is no free trial.",
    },
    {
      q: 'Is AI Concierge the same as Messenger[ai]?',
      a: 'No. Mindbody describes AI Concierge as "a new, rebuilt experience, not a rename of Messenger[ai]". Messenger[ai] remains available, and AI Concierge is still labelled a beta in Mindbody\'s support documents.',
    },
    {
      q: 'Do I have to change my business phone number?',
      a: 'No. Your business number forwards unanswered calls to Messenger[ai] using conditional call forwarding, and Messenger[ai] adds a separate texting number.',
    },
    {
      q: 'Does Messenger[ai] work with Google Voice?',
      a: "No. Mindbody's documentation says forwarding from Google Voice is not supported, and Ooma is not compatible either.",
    },
    {
      q: 'Can clients book intro offers through Messenger[ai]?',
      a: 'Yes, but only for class bookings. Intro offers are not available for appointments through Messenger[ai].',
    },
    {
      q: "What happens when Messenger[ai] can't answer a question?",
      a: 'It tells the client it has passed them to the front desk and moves the conversation into the live staff queue. Staff are alerted by email, text, push or browser notification.',
    },
    {
      q: 'Does Messenger[ai] speak languages other than English?',
      a: 'No. Messenger[ai] works in English only.',
    },
    {
      q: 'Is Messenger[ai] HIPAA compliant?',
      a: 'No. Businesses that may receive health information by text, such as med spas or therapy practices, should take this into account.',
    },
    {
      q: 'How do I cancel Messenger[ai]?',
      a: "Mindbody's support centre does not publish a cancellation process for the add-on that we could find. Contact Mindbody directly and check the terms of your agreement for any notice period.",
    },
    {
      q: 'How do I log in to Messenger[ai]?',
      a: 'Go to messenger.mindbodyonline.com or open the Messenger[ai] app, and sign in with your Messenger credentials or your Mindbody staff or owner login.',
    },
  ],
  guide: [
    {
      id: 'what-is-mindbody-messenger-ai',
      title: 'What is Mindbody Messenger[ai]?',
    },
    {
      id: 'how-a-missed-call-becomes-a-booking',
      title: 'How a missed call becomes a booking',
    },
    {
      id: 'what-messenger-reads-from-mindbody',
      title: 'What Messenger[ai] reads from your Mindbody account',
    },
    {
      id: 'what-can-messenger-do',
      title: 'What can Mindbody Messenger[ai] do?',
    },
    { id: 'booking', title: 'Booking' },
    { id: 'sales-and-payments', title: 'Sales and payments' },
    { id: 'automated-texts', title: 'Automated texts' },
    { id: 'website-chat-inbox-team', title: 'Website chat, inbox and team' },
    {
      id: 'how-messenger-hands-conversations',
      title: 'How Messenger[ai] hands conversations to your team',
    },
    {
      id: 'what-messenger-cant-do',
      title: "What Mindbody Messenger[ai] can't do",
    },
    {
      id: 'what-do-you-need-to-use-messenger',
      title: 'What do you need to use Mindbody Messenger[ai]?',
    },
    { id: 'mindbody-plan-and-cost', title: 'Mindbody plan and cost' },
    { id: 'phone-and-texting-setup', title: 'Phone and texting setup' },
    {
      id: 'mindbody-configuration-messenger-depends-on',
      title: 'Mindbody configuration Messenger[ai] depends on',
    },
    { id: 'website-webchat', title: 'Website webchat' },
    {
      id: 'countries-language-compliance',
      title: 'Countries, language and compliance',
    },
    {
      id: 'practical-setup-checklist',
      title: 'A practical Messenger[ai] setup checklist',
    },
    {
      id: 'messenger-vs-ai-concierge-vs-messenger',
      title: 'Messenger[ai] vs AI Concierge vs Messenger',
    },
    {
      id: 'what-ai-concierge-does-differently',
      title: 'What AI Concierge does differently',
    },
    { id: 'which-one-should-you-look-at', title: 'Which one should you look at?' },
    {
      id: 'should-your-business-use-messenger',
      title: 'Should your business use Mindbody Messenger[ai]?',
    },
    {
      id: 'questions-to-ask-before-you-buy',
      title: 'Questions to ask Mindbody before you buy',
    },
    { id: 'alternatives', title: 'Alternatives to Mindbody Messenger[ai]' },
    {
      id: 'getting-messenger-set-up-properly',
      title: 'Getting Mindbody Messenger[ai] set up properly',
    },
    {
      id: 'frequently-asked-questions',
      title: 'Frequently asked questions about Mindbody Messenger[ai]',
    },
    { id: 'the-short-version', title: 'The short version' },
  ],
  content: () => <MindbodyMessengerAiArticle />,
};

export default post;