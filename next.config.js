// @ts-check

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  // Wait for dynamic metadata so blog canonicals and social tags are sent in <head>.
  htmlLimitedBots: /.*/,
  // Apply the host redirect before normalizing trailing slashes.
  skipTrailingSlashRedirect: true,
  redirects() {
    /** @type {import('next/dist/lib/load-custom-routes').RouteHas[]} */
    const wwwHost = [{ type: "host", value: "www\\.mediamantraconsulting\\.com" }];
    return [
      {
        source: "/:path+/",
        has: wwwHost,
        destination: "https://mediamantraconsulting.com/:path+/",
        permanent: true,
      },
      {
        source: "/:path*",
        has: wwwHost,
        destination: "https://mediamantraconsulting.com/:path*",
        permanent: true,
      },
      ...[
        "healthcare-pr-in-the-uae",
        "pr-vs-marketing-what-actually-drives-brand-growth-in-2026",
        "top-pr-firms-in-dubai-a-january-2026-breakdown-of-the-best",
        "reputation-building-for-luxury-lifestyle-brands-in-dubai",
        "social-media-pr-vs-traditional-media-what-dubai-brands-prefer",
        "crisis-management-in-uae-how-brands-are-staying-resilient",
        "press-release-trends-in-dubai-press-release-digital-integration-trends-dubai-pr-firms-use-in-2026",
        "how-dubais-hospitality-pr-firms-can-lead-the-future-of-global-tourism",
        "the-future-of-luxury-brand-pr-in-the-uae-and-what-leading-companies-are-doing-differently",
        "leading-trends-and-innovations-shaping-the-future-of-real-estate-pr-companies-in-dubai",
        "fashion-meets-strategy-how-pr-agencies-in-dubai-are-redefining-fashion-brand-identity",
        "why-your-brand-needs-a-leading-pr-agency-in-dubai-for-success",
        "a-beginners-guide-to-understand-pr-agencies-their-services-in-dubai",
        "why-top-pr-agencies-in-dubai-are-a-must-for-expanding-into-the-middle-east-market",
        "the-rise-of-digital-pr-how-the-best-public-relations-agency-in-dubai-is-leading-the-way",
        "how-a-media-relations-agency-in-dubai-builds-trust-and-credibility-for-brands",
        "how-startups-can-leverage-dubai-pr-and-communications-services-for-market-entry",
      ].flatMap((slug) =>
        [`/${slug}`, `/${slug}/`].map((source) => ({
          source,
          destination: `/blogs/${slug}`,
          statusCode: 301,
        })),
      ),
      ...[
        "how-a-media-relations-agency-in-dubai-builds-trust-and-credibility-for-brands",
        "why-your-brand-needs-a-leading-pr-agency-in-dubai-for-success",
        "why-top-pr-agencies-in-dubai-are-a-must-for-expanding-into-the-middle-east-market",
      ].flatMap((slug) =>
        [`/blog-details/${slug}`, `/blog-details/${slug}/`].map((source) => ({
          source,
          destination: `/blogs/${slug}`,
          statusCode: 301,
        })),
      ),
      ...[
        "/pr-agencies-in-dubai-uae",
        "/pr-agency-in-dubai-uae",
      ].flatMap((path) =>
        [path, `${path}/`].map((source) => ({
          source,
          destination: "/",
          statusCode: 301,
        })),
      ),
      ...Object.entries({
        "/fashion-pr-agency-in-dubai-across-uae": "/sectors/fashion-pr",
        "/dubais-leading-luxury-lifestyle-pr-agency": "/sectors/luxury-lifestyle-pr",
        "/b2b-pr-agency-in-dubai": "/sectors/b2b-pr",
        "/event-pr-agency": "/services/event-management",
        "/healthcare-pr-agency": "/sectors/healthcare-pr",
        "/financial-pr-agency-in-dubai": "/sectors/financial-pr",
      }).flatMap(([path, destination]) =>
        [path, `${path}/`].map((source) => ({
          source,
          destination,
          permanent: true,
        })),
      ),
      { source: "/:path+/", destination: "/:path+", permanent: true },
      { source: "/about", destination: "/about-us", permanent: true },
      {
        source: "/terms-and-conditions",
        destination: "/terms-conditions",
        permanent: true,
      },
      { source: "/contact", destination: "/contact-us", permanent: true },
      { source: "/pr-agencies-in-uae", destination: "/", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      ...(process.env.CONSULTING_MEDIA_ORIGIN
        ? [new URL("/**", process.env.CONSULTING_MEDIA_ORIGIN)]
        : []),
      new URL("https://cms-dev.mediamantraglobal.com/api/uploads/**"),
      new URL("https://cms.mediamantraglobal.com/api/uploads/**"),
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
    ],
  },
  experimental: {
    agentFeedback: true,
    agentUpgrade: "security",
  },
  cacheComponents: true,
  partialPrefetching: true,
};

/** @param {string} phase */
module.exports = async (phase) => {
  if (
    phase === "phase-production-build" ||
    phase === "phase-development-server"
  ) {
    const { sitemapSourceDates } = await import("./lib/sitemaps/static-pages.mjs");
    return {
      ...nextConfig,
      env: {
        SITEMAP_SOURCE_DATES: JSON.stringify(sitemapSourceDates(__dirname)),
      },
    };
  }
  return nextConfig;
};
