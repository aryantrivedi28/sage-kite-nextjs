import type { BlogPost } from '@/content/blog/types';
import { AUTHOR, AUTHOR_IMAGE } from '@/content/blog/authors';
import MindbodyWebsiteBookingWidgetsArticle from './article';

const post: BlogPost = {
  slug: 'mindbody-website-booking-widgets',
  title:
    'Mindbody Website Booking: Branded Web Widgets, Links and Embeds',
  seoTitle: 'Mindbody Website Booking: Widgets, Links and Embeds',
  excerpt:
    'How Mindbody branded web tools add booking to your own website, which widget or link to use, how to install and test it, and what clients see at checkout.',
  category: 'CRM',
  author: AUTHOR,
  authorImage: AUTHOR_IMAGE,
  publishedAt: '2026-12-19',
  updatedAt: '2026-12-19',
  readingTime: '26 min read',
  featuredImage: '/images/blog/mindbody-website-booking-widgets.png',
  imageAlt:
    "Diagram of a studio website embedding a Mindbody booking widget that hands checkout to Mindbody's secure tab",
  tags: [
    'Mindbody',
    'Website booking',
    'Widgets',
    'Studio software',
    'Operations',
  ],
  focusKeyword: 'mindbody website booking',
  secondaryKeywords: [
    'mindbody branded web tools',
    'mindbody widgets',
    'mindbody booking widget',
    'mindbody website integration',
    'mindbody branded web manager',
    'mindbody iframe widget',
  ],
  featured: false,
  relatedPlatform: 'mindbody',
  guide: [
    {
      id: 'how-does-mindbody-website-booking-work',
      title: 'How does Mindbody website booking work?',
    },
    {
      id: 'branded-web-vs-widgets',
      title: "Branded Web vs Mindbody widgets: what's the difference?",
    },
    {
      id: 'eight-widgets',
      title: 'The eight Mindbody booking widgets and what they do',
    },
    { id: 'appointment-widget', title: 'Appointment widget' },
    { id: 'class-list-widget', title: 'Class List widget' },
    { id: 'enrollment-widget', title: 'Enrollment widget' },
    { id: 'pricing-widget', title: 'Pricing widget' },
    { id: 'prospect-widget', title: 'Prospect widget' },
    { id: 'registration-widget', title: 'Registration widget' },
    { id: 'schedule-widget', title: 'Schedule widget' },
    { id: 'staff-list-widget', title: 'Staff List widget' },
    { id: 'how-many-widgets', title: 'How many widgets can you use?' },
    {
      id: 'links-iframes-other-options',
      title: 'Mindbody booking links, iframes and other website booking options',
    },
    { id: 'branded-web-links', title: 'Branded web links' },
    { id: 'iframe-widget-urls', title: 'Iframe widget URLs' },
    { id: 'customized-websites', title: 'Mindbody Customized Websites' },
    { id: 'mindbody-app-and-web-app', title: 'Mindbody app and web app' },
    {
      id: 'website-builder-support',
      title: 'Does Mindbody work with WordPress, Wix, Squarespace and other websites?',
    },
    { id: 'wordpress', title: 'WordPress' },
    { id: 'wix', title: 'Wix' },
    { id: 'squarespace', title: 'Squarespace' },
    { id: 'webflow-other-builders', title: 'Webflow and other builders' },
    {
      id: 'how-to-set-up',
      title: 'How to set up a Mindbody booking widget on your website',
    },
    { id: 'prepare-mindbody-account', title: 'Prepare your Mindbody account' },
    { id: 'create-widget', title: 'Create a widget in Branded Web Manager' },
    { id: 'add-widget-to-website', title: 'Add the widget to your website' },
    { id: 'test-booking-experience', title: 'Test the booking experience' },
    {
      id: 'what-happens-when-customers-click-book',
      title: 'What happens when customers click Book?',
    },
    {
      id: 'how-much-can-you-customize',
      title: 'How much can you customize Mindbody website booking?',
    },
    {
      id: 'included-in-subscription',
      title: 'Is Mindbody website booking included in your subscription?',
    },
  ],
  content: () => <MindbodyWebsiteBookingWidgetsArticle />,
};

export default post;