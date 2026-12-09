
import { NextRequest } from "next/server";

const retiredPaths = [
  "/services/consultancy",
  "/services/marketing",
  "/services/specialist-staffing",
  "/services/white-label",

  "/industries/real-estate",
  "/industries/home-services",
  "/industries/coaching",
  "/industries/law-firms",
  "/industries/other-businesses",

  "/platforms/keap",
  "/platforms/follow-up-boss",
  "/platforms/lofty",
  "/platforms/servicetitan",
  "/platforms/housecall-pro",
  "/platforms/jobber",
  "/platforms/kajabi",
  "/platforms/clio-grow",
  "/platforms/hubspot",
  "/platforms/activecampaign",

  "/blog/how-can-businesses-choose-email-marketing-software-that-converts-more-leads",
  "/blog/how-to-automate-lead-follow-ups-in-gohighlevel-without-missing-leads",
  "/blog/email-marketing-automation-how-can-activecampaign-help-automate-email-marketing-campaigns",
  "/blog/best-crm-for-coaches-and-consultants",
  "/blog/ai-marketing-automation-mistakes",
];

export function proxy(request: NextRequest) {
  const pathname =
    request.nextUrl.pathname.replace(/\/$/, "") || "/";

  if (retiredPaths.includes(pathname)) {
    return new Response("410 Gone", {
      status: 410,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "X-Robots-Tag": "noindex",
      },
    });
  }
}

export const config = {
  matcher: [
    "/services/:path*",
    "/industries/:path*",
    "/platforms/:path*",
    "/blog/:path*",
  ],
};
