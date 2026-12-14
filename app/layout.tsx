import { JsonLd } from "@/components/common/json-ld";
import { configuredSiteUrl } from "@/lib/site-url.mjs";
import { siteSchema } from "@/lib/schema";
import type { Metadata } from "next";
import Image from "next/image";
import "./globals.css";
import { EntryLoader } from "@/components/common/entry-loader";
import { AnalyticsCookies } from "@/components/common/analytics-cookies";
import { Header } from "@/components/common/header";
import { Footer } from "@/components/common/footer";
import { ScrollToSection } from "@/components/ui/scroll-to-section";
import { AnchorNavigation } from "@/components/common/anchor-navigation";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import cities from "@/data/cities.json";
import { links, services } from "@/components/common/data";
import { sectors } from "@/components/Sectors/sectors-data";
import { ContactModalProvider } from "@/components/common/contact-modal";
import { offices } from "@/components/common/contact-details";

const [dubaiOffice] = offices;

const whatsappMessage = `Hi Media Mantra Consultancy FZCO Team,

I'm looking for professional PR and communications services in Dubai. I'd like to explore how your team can help my business with media relations, brand visibility, reputation management, and strategic communications.

Could someone from your team assist me with the details?`;

const breadcrumbLabels: Record<string, string> = {
  ...Object.fromEntries(links),
  "/contact-us": "Contact",
  "/privacy-policy": "Privacy Policy",
  "/terms-conditions": "Terms and Conditions",
  "/blogs": "Blogs",
  "/awards": "Awards",
  "/gallery": "Gallery",
  "/podcasts": "Podcasts",
  "/dubai-it": "Dubai-it",
  ...Object.fromEntries(cities.map(({ name, slug }) => [`/${slug}`, `PR agencies in ${name}`])),
  ...Object.fromEntries(
    services.map(({ slug, title }) => [`/services/${slug}`, title]),
  ),
  ...Object.fromEntries(sectors.map(({ slug, title }) => [`/sectors/${slug}`, title])),
};

export const metadata: Metadata = {
  verification: {
    google: "MxJTYFVK94QxyH15TyYv2FQTygF5g0N3Y4ttBpTUqfE",
  },
  metadataBase: configuredSiteUrl(),
  title: {
    default: "PR Agency in Dubai UAE | Media Mantra Consultancy FZCO",
    template: "%s | Media Mantra Consulting",
  },
  description:
    "Media Mantra is a PR agency in Dubai, UAE for media relations, reputation management, events and digital PR. Talk to our team today.",
  keywords: [
    "pr agency in dubai uae",
    "PR company in Dubai",
    "public relations agency Dubai",
    "UAE PR services",
    "media relations Dubai",
    "reputation management Dubai",
    "PR firm UAE",
    "event management Dubai",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full antialiased scroll-smooth motion-reduce:scroll-auto"
    >
      <head>
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-TX3K4QDM"
        />
        <script id="google-tag-manager-init">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          gtag('js', new Date());
        `}</script>
        <link
          rel="preload"
          href="/videos/dubai-entry-poster.jpg"
          as="image"
          fetchPriority="high"
        />
        <link
          rel="preload"
          href="/fonts/geist-4.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/geist-mono-5.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-[#b6e9df] selection:text-foreground [&_:focus-visible]:outline-[3px] [&_:focus-visible]:outline-[#37b9ad] [&_:focus-visible]:outline-offset-[5px] [&_button]:cursor-pointer [&_summary]:cursor-pointer [&_a]:[-webkit-tap-highlight-color:transparent] [&_button]:[-webkit-tap-highlight-color:transparent] motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none! motion-reduce:[&_*::before]:animate-none! motion-reduce:[&_*::before]:transition-none! motion-reduce:[&_*::after]:animate-none! motion-reduce:[&_*::after]:transition-none!">
        <JsonLd data={siteSchema} />
        <ContactModalProvider>
          <Suspense fallback={null}>
            <AnchorNavigation />
          </Suspense>
          <EntryLoader />
          <ScrollToSection
            targetId="main-content"
            focusTarget
            className="fixed left-4 top-4 z-[100] -translate-y-24 rounded bg-white px-5 py-3 focus:translate-y-0"
          >
            Skip to content
          </ScrollToSection>
          <Suspense fallback={null}>
            <Header />
          </Suspense>
          <main id="main-content" className="flex-1">
            <Suspense fallback={null}>
              <Breadcrumbs labels={breadcrumbLabels} />
            </Suspense>
            {children}
          </main>
          <Footer cities={cities.map(({ name, slug }) => ({ name, slug }))} />
        </ContactModalProvider>
        <a
          href={`https://wa.me/${dubaiOffice.telephone.slice(1)}?text=${encodeURIComponent(whatsappMessage)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Media Mantra on WhatsApp (opens in a new tab)"
          className="fixed right-[max(2rem,env(safe-area-inset-right))] bottom-[max(2rem,env(safe-area-inset-bottom))] z-40 rounded-full bg-white p-1 shadow-lg transition-transform hover:scale-105"
        >
          <Image src="/WhatsApp.svg" alt="" width={56} height={56} />
        </a>
        <AnalyticsCookies />
      </body>
    </html>
  );
}
