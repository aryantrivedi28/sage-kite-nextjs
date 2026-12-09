/**
 * The platforms Sage Kite implements, in homepage order.
 *
 * Used by the homepage "Platforms" grid (components/home/PlatformsAndIndustries.tsx),
 * the /platforms directory (app/platforms/page.tsx), app/sitemap.ts, the header's
 * Platforms dropdown (components/Header.tsx: slugged platforms only; the cross-industry
 * group under "General CRMs", the rest under "By industry", each row labelled with its
 * group's `navLabel`, else `label`) and the /services hero strip (components/services/PlatformStrip.tsx:
 * every platform, in this order).
 * When a platform page is published at app/platforms/<slug>/page.tsx, add its
 * `slug` here: the name becomes a link on the homepage, the directory, the header
 * dropdown and the /services strip, and the page is added to the sitemap. Leave
 * `slug` off until the page exists.
 */
export type PlatformGroupId =
  | 'cross-industry'
  | 'service-businesses'
  | 'fitness-wellness'
  | 'nonprofits';

export interface Platform {
  name: string;
  /** Folder name under app/platforms/. Lowercase. Only set once the page exists. */
  slug?: string;
  /** Directory group on /platforms. */
  group: PlatformGroupId;
  /** One line for the /platforms directory card. Plain text. */
  summary: string;
}

export interface PlatformGroup {
  id: PlatformGroupId;
  label: string;
  /** Short label for the header Platforms menu, shown under each platform name. Defaults to `label`. */
  navLabel?: string;
  description: string;
  /** Brand colour token for the group's accent, e.g. 'var(--sage)'. */
  color: string;
}

/** Directory groups on /platforms, in display order. Groupings are positioning, not limits. */
export const PLATFORM_GROUPS: PlatformGroup[] = [
  { id: 'cross-industry', label: 'Cross-industry', navLabel: 'Any industry', color: 'var(--sage)', description: 'CRM and marketing automation platforms that suit many kinds of business.' },
  { id: 'service-businesses', label: 'Service businesses', color: 'var(--sage)', description: 'Enquiries, proposals, contracts and onboarding for client-based service businesses.' },
  { id: 'fitness-wellness', label: 'Fitness and wellness', color: 'var(--coral)', description: 'Intro offers, memberships and retention for studios, gyms and wellness centres.' },
  { id: 'nonprofits', label: 'Nonprofits', color: 'var(--sky)', description: 'Donor records, gift entry, thank-yous and retention for fundraising teams.' },
];

export const PLATFORMS: Platform[] = [
  { name: 'GoHighLevel', group: 'cross-industry', summary: 'Lead management, follow-up and marketing operations in one place. Delivered with GHL Scale Up.' },
  { name: 'Housecall Pro', slug: 'housecall-pro', group: 'cross-industry', summary: 'Booking, estimate follow-up, service plans and reviews for home service businesses.' },
  { name: 'Clio Grow', slug: 'clio-grow', group: 'nonprofits', summary: 'Intake forms, consultation booking and follow-up, handed off to Clio Manage.' },
  { name: 'Dubsado', slug: 'dubsado', group: 'service-businesses', summary: 'Enquiries, proposals, contracts and client onboarding in repeatable workflows.' },
  { name: 'Mindbody', slug: 'mindbody', group: 'fitness-wellness', summary: 'Intro offers, memberships, campaigns and retention for studios and gyms.' },
  { name: 'Bloomerang', slug: 'bloomerang', group: 'nonprofits', summary: 'Donor records, gift entry, acknowledgements and retention for nonprofits.' },
  { name: 'HoneyBook', slug: 'honeybook', group: 'service-businesses', summary: 'The client flow from enquiry to payment for creative and service businesses.' },
  { name: 'HubSpot', slug: 'hubspot', group: 'cross-industry', summary: 'CRM architecture, pipelines, workflows and reporting for sales and marketing teams.' },
  { name: 'ActiveCampaign', slug: 'activecampaign', group: 'cross-industry', summary: 'Email marketing and automation built around your customer journey.' },
];

/** Slugs of every platform that has a published page. */
export const PLATFORM_PAGE_SLUGS = PLATFORMS.flatMap((p) => (p.slug ? [p.slug] : []));
