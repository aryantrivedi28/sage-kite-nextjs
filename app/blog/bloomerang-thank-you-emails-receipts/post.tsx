import type { BlogPost } from '@/content/blog/types';
import { AUTHOR, AUTHOR_IMAGE } from '@/content/blog/authors';
import BloomerangThankYouEmailsReceiptsArticle from './article';

const post: BlogPost = {
  slug: 'bloomerang-thank-you-emails-receipts',
  title:
    'Bloomerang Thank-You Emails and Receipts: What Can Be Automated?',
  seoTitle:
    'Bloomerang Thank-You Emails and Receipts: What Can Be Automated?',
  excerpt:
    'Which Bloomerang thank-you emails and tax receipts are automatic, which need Journey Automation setup, which still need staff, and how CRM and Fundraising differ.',
  category: 'CRM',
  author: AUTHOR,
  authorImage: AUTHOR_IMAGE,
  publishedAt: '2026-12-26',
  updatedAt: '2026-12-26',
  readingTime: '26 min read',
  featuredImage: '/images/blog/bloomerang-thank-you-emails-receipts.png',
  imageAlt:
    'Diagram showing how Bloomerang CRM handles receipts and thank-you emails on separate paths for one gift',
  tags: [
    'Bloomerang',
    'Receipts',
    'Acknowledgements',
    'Email automation',
    'Nonprofit CRM',
  ],
  focusKeyword: 'bloomerang thank you emails',
  secondaryKeywords: [
    'bloomerang tax receipts',
    'bloomerang receipts',
    'bloomerang acknowledgements',
    'bloomerang journey automation',
    'bloomerang year end statements',
    'bloomerang fundraising receipts',
  ],
  featured: false,
  relatedPlatform: 'bloomerang',
  faqs: [
    {
      q: 'Do donors who unsubscribe still receive Bloomerang receipts?',
      a: "Generally, yes. Bloomerang CRM says constituents who unsubscribe from marketing interests continue to receive transaction emails, meaning emails with the Acknowledgement, Receipt or Pledge purpose. Year-end statements need a closer look, because Bloomerang's mailing guide says some unsubscribed donors can be skipped.",
    },
    {
      q: 'How do I resend a Bloomerang receipt?',
      a: "In Bloomerang Fundraising, go to Reporting and open the Transactions report. Set the range to All, find the gift, click its transaction ID and select Re-send Email Receipt. The donor needs an email address on file. Bloomerang CRM does not document a resend button. You can open the sent receipt from the donor's timeline and download a copy to send yourself.",
    },
    {
      q: 'Does Bloomerang send a receipt for a refunded donation?',
      a: 'Bloomerang CRM does not send a refund receipt, so staff should tell the donor. Bloomerang Fundraising has a Refund receipt for when a refund is processed. Refunding a gift in the CRM also removes the donor from the automation that the gift triggered.',
    },
  ],
  guide: [
    {
      id: 'which-emails-donor-receives',
      title: 'Which Bloomerang Emails Does a Donor Receive?',
    },
    {
      id: 'one-gift-two-emails',
      title: 'One gift, two separate emails in Bloomerang CRM',
    },
    {
      id: 'crm-vs-fundraising',
      title: 'How Bloomerang CRM and Bloomerang Fundraising differ',
    },
    {
      id: 'automatic-thank-you-emails',
      title: 'Does Bloomerang Automatically Send Thank-You Emails?',
    },
    {
      id: 'first-recurring-next',
      title: 'First gifts, new recurring gifts and next gifts',
    },
    {
      id: 'which-donors-left-out',
      title: 'Which donors and gifts are left out?',
    },
    {
      id: 'receipts-online-gifts',
      title: 'How Do Bloomerang Donation Receipts Work for Online Gifts?',
    },
    {
      id: 'what-monthly-donors-receive',
      title: 'What Do Monthly Donors Receive?',
    },
    {
      id: 'checks-cash-in-kind',
      title: 'What Happens With Checks, Cash and In-Kind Gifts?',
    },
    {
      id: 'automate-vs-staff',
      title: 'What Can Bloomerang Automate and What Still Needs Staff?',
    },
    {
      id: 'setup-customize-acknowledgements',
      title: 'How to Set Up and Customize Bloomerang Acknowledgements',
    },
    {
      id: 'choose-email-purpose',
      title: 'Choose the right email purpose',
    },
    {
      id: 'publish-automations',
      title: 'Publish thank-you automations in Journey Automation',
    },
    {
      id: 'enable-payment-receipts',
      title: 'Enable and customize payment receipts',
    },
    {
      id: 'customize-fundraising-receipts',
      title: 'Customize Bloomerang Fundraising receipts',
    },
    {
      id: 'find-unacknowledged-gifts',
      title: 'Find gifts nobody has acknowledged',
    },
    {
      id: 'year-end-tax-receipts',
      title: 'Bloomerang Year-End Tax Receipts and Giving Statements',
    },
    {
      id: 'tax-wording',
      title: 'What Bloomerang does not decide for you: tax wording',
    },
    {
      id: 'duplicate-or-missing-emails',
      title: 'Why Do Donors Receive Duplicate or Missing Emails?',
    },
    {
      id: 'outside-platforms',
      title: 'When Fundraising or an external platform also emails the donor',
    },
    {
      id: 'common-problems',
      title: 'Common Bloomerang receipt and thank-you problems',
    },
    {
      id: 'test-workflow',
      title: 'Test your workflow before relying on it',
    },
    {
      id: 'when-to-get-help',
      title: 'When Should You Get Help With Your Bloomerang Acknowledgement Setup?',
    },
    {
      id: 'frequently-asked-questions',
      title: 'Frequently Asked Questions',
    },
  ],
  content: () => <BloomerangThankYouEmailsReceiptsArticle />,
};

export default post;