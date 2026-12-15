import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { randomInt } from "node:crypto";
import { Suspense } from "react";
import { ArrowDown, ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { ContactModalLink } from "@/components/common/contact-modal-link";
import { FAQ } from "@/components/common/faq";
import { BrandStar } from "@/components/ui/brand-star";
import { SectorMotion } from "./sector-motion";
import { CTA } from "@/components/Sectors/cta";
import { ServicesSlider } from "@/components/Sectors/services-slider";
import { portfolioStudies, type PortfolioStudy } from "@/components/CaseStudies/case-studies-data";
import { photo, sectors } from "@/components/Sectors/sectors-data";
import { faqJsonLd, sectorFaqs } from "@/components/Sectors/sector-faqs";

// Next.js 16.4.6 throws an invariant during dev instant validation for this route.
export const instant = false;

const shell = "mx-auto w-[min(1440px,calc(100%-2*var(--inset)))]";
const label = "inline-flex items-center gap-2.5 font-mono text-[.68rem] font-medium uppercase tracking-[.1em] text-teal";
const display = "text-[clamp(2.75rem,5.7vw,6.5rem)] leading-[.98] font-[540] tracking-[-.07em] [&_em]:font-[Georgia,serif] [&_em]:font-normal [&_em]:tracking-[-.065em]";
const copy = "text-pretty text-[clamp(1rem,1.22vw,1.25rem)] leading-[1.65]";
const rule = "absolute inset-x-0 top-0 h-px origin-left bg-current opacity-35";
const row = "relative pt-[1.8rem] pb-[2.4rem] last:pb-0";
const subheading = "mb-[.7rem] text-[clamp(1.55rem,2.65vw,2.85rem)] leading-[1.1] font-medium tracking-[-.05em]";
const step = `${row} pl-[clamp(2.5rem,4vw,5rem)] [counter-increment:step] before:absolute before:top-[1.95rem] before:left-0 before:font-mono before:text-[.85rem] before:text-[#a8e6d7] before:content-[counter(step,decimal-leading-zero)]`;
const split = `${shell} grid gap-[clamp(2.25rem,8vw,10rem)] min-[761px]:grid-cols-[1fr_1.12fr]`;

export function generateStaticParams() {
  return sectors.map(({ slug }) => ({ slug }));
}

function getSector(slug: string) {
  return sectors.find((sector) => sector.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/sectors/[slug]">): Promise<Metadata> {
  const sector = getSector((await params).slug);
  const path = `/sectors/${sector.slug}`;
  return {
    title: sector.title,
    description: sector.overview,
    robots: { index: false, follow: false },
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      title: sector.title,
      description: sector.overview,
      images: [{ url: photo(sector.image, 1200), alt: sector.alt }],
    },
  };
}

function StudyGrid({ studies }: { studies: PortfolioStudy[] }) {
  return (
    <div className={`grid gap-4 min-[761px]:grid-cols-2 ${studies.length >= 3 ? "lg:grid-cols-3" : ""}`}>
      {studies.map((study) => (
        <Link key={study.slug} href={`/case-studies/${study.slug}`} className="group flex flex-col overflow-hidden rounded-[3px] bg-background">
          <div className="relative aspect-[5/2] max-h-44 overflow-hidden">
            <Image className="object-cover transition-transform duration-700 ease-[cubic-bezier(.2,.6,.2,1)] group-hover:scale-[1.045] group-focus-visible:scale-[1.045]" src={study.image} alt={study.alt} fill sizes={studies.length >= 3 ? "(min-width: 1024px) 33vw, (min-width: 761px) 50vw, 100vw" : "(min-width: 761px) 50vw, 100vw"} />
          </div>
          <div className="flex flex-1 flex-col items-start p-[clamp(1rem,2vw,1.5rem)]">
            <span className={label}>{study.brand} · {study.sector}</span>
            <h3 className="my-2 text-[clamp(1.25rem,1.8vw,1.75rem)] leading-[1.15] font-medium tracking-[-.04em]">{study.listingTitle ?? study.title}</h3>
            <p className="max-w-[52ch] text-sm leading-relaxed text-muted">{study.listingDescription ?? study.description}</p>
            <span className="mt-auto inline-flex items-center gap-2.5 pt-3 text-[.85rem] font-semibold text-teal">Read case study <ArrowUpRight size={16} /></span>
          </div>
        </Link>
      ))}
    </div>
  );
}

async function RandomStudies() {
  await connection();
  const available = [...portfolioStudies];
  const selected = [];
  while (selected.length < 3 && available.length > 0) {
    const [study] = available.splice(randomInt(available.length), 1);
    selected.push(study);
  }
  return <StudyGrid studies={selected} />;
}

export default async function SectorPage({ params }: PageProps<"/sectors/[slug]">) {
  const sector = getSector((await params).slug);
  const faqs = sectorFaqs[sector.slug] ?? [];
  const related = portfolioStudies.filter((study) => study.sector === (sector.caseStudySector ?? sector.title));

  const titleWords = sector.title.split(" ");
  return (
    <SectorMotion key={sector.slug}>
      <header className="relative isolate overflow-hidden bg-[#103b40] text-white after:absolute after:inset-0 after:-z-1 after:bg-[linear-gradient(90deg,#07191ce0,#07191c15_88%),linear-gradient(0deg,#081a1cea,#081a1c14_76%,#081a1c77)]" data-cover>
        <div className="absolute inset-x-0 -inset-y-[6%] -z-1" data-cover-image>
          <Image
            className="object-cover"
            src={photo(sector.hero?.image ?? sector.image, 1920)}
            alt={sector.hero?.alt ?? sector.alt}
            style={{ objectPosition: sector.hero?.position }}
            fill
            preload
            unoptimized
            sizes="100vw"
          />
        </div>
        <div className={`${shell} flex min-h-[clamp(28rem,69svh,38rem)] flex-col justify-between pt-[clamp(1.4rem,3vw,3.3rem)] pb-6 min-[761px]:min-h-[clamp(32rem,76svh,57rem)]`}>
          <div className="flex items-center justify-between gap-8 text-[#d8fff6]">
            <Link href="/sectors" className="inline-flex items-center gap-2.5 font-mono text-[.68rem] font-medium uppercase tracking-[.1em] hover:text-[#a8e6d7]"><ArrowLeft size={16} /> All sectors</Link>
            <BrandStar className="max-[760px]:max-w-12" size={62} />
          </div>
          <div className="mt-[clamp(4rem,9vh,8rem)] mb-12">
            <h1 className="max-w-[16ch] text-[clamp(3.05rem,8.7vw,9rem)] leading-[.96] font-[550] tracking-[-.072em]" aria-label={sector.title}>
              {titleWords.map((word, index) => (
                <span key={index} aria-hidden="true">
                  <span className="inline-block overflow-clip align-bottom py-[.14em] pr-[.08em] -my-[.14em] -mr-[.08em]">
                    <span data-cover-word className={index === titleWords.length - 1 ? "inline-block font-[Georgia,serif] font-normal italic tracking-[-.065em] text-[#a8e6d7]" : "inline-block"}>{word}</span>
                  </span>{" "}
                </span>
              ))}
            </h1>
            <p data-cover-label className="mt-[1.4rem] text-[clamp(1.05rem,2vw,1.8rem)] tracking-[-.03em]">{sector.label}</p>
          </div>
          <div className="flex items-center justify-between gap-8 border-t border-white/40 pt-4">
            <div className="flex max-w-[82%] flex-wrap gap-x-2.5 gap-y-1 font-mono text-[.59rem] font-medium tracking-[.1em] uppercase min-[761px]:max-w-none min-[761px]:gap-x-[1.2rem] min-[761px]:text-[.68rem] [&>span+span]:before:mr-2.5 [&>span+span]:before:text-[#a8e6d7] [&>span+span]:before:content-['/'] min-[761px]:[&>span+span]:before:mr-[1.2rem]">{sector.tags.split(" / ").map((tag) => <span key={tag}>{tag}</span>)}</div>
            <a href="#overview" aria-label="Read the sector overview" className="grid aspect-square w-[3.15rem] shrink-0 place-items-center rounded-full border border-white/50 hover:text-[#a8e6d7]"><ArrowDown /></a>
          </div>
        </div>
      </header>

      <div className={shell}>
        <nav className="border-b border-foreground/20 py-[1.15rem] min-[761px]:flex min-[761px]:items-center min-[761px]:justify-between min-[761px]:gap-8 min-[761px]:py-6" aria-label="On this page">
          <span className={label}>On this page</span>
          <div className="mt-2 flex flex-wrap gap-x-[1.1rem] gap-y-1 font-mono text-[.8rem] font-medium tracking-[.025em] min-[761px]:mt-0 min-[761px]:gap-x-[1.7rem] [&_a]:py-[.35rem] [&_a:hover]:text-teal [&_a:hover]:underline">
            <a href="#overview">Overview</a><a href="#audiences">Audiences</a><a href="#approach">Approach</a>
            <a href="#challenges">Challenges</a><a href="#briefing">Briefing</a><a href="#services">Services</a><a href="#case-studies">Case studies</a>
            {faqs.length > 0 && <a href="#faq">FAQ</a>}
          </div>
        </nav>
        <section id="overview" className="grid items-start gap-5 py-(--space) min-[761px]:grid-cols-[1fr_3.2fr] min-[761px]:gap-8">
          <h2 className={`${label} pt-2.5`}><i className="h-0.5 w-[1.7rem] bg-current" /> The sector</h2>
          <div>
            <p data-reveal className="max-w-[35ch] text-pretty text-[clamp(1.95rem,3.5vw,3.9rem)] leading-[1.12] font-[450] tracking-[-.052em]">{sector.overview}</p>
            <p className={`${copy} mt-8 max-w-[62ch] text-muted`}>{sector.description}</p>
          </div>
        </section>
      </div>

      <section id="audiences" className="bg-[#e0efea] py-(--space)">
        <div className={split}>
          <div className="self-start min-[761px]:sticky min-[761px]:top-30">
            <h2 data-reveal className={display}>Who we need<br />to <em className="text-teal">reach.</em></h2>
          </div>
          <div>
            {sector.audiences.map((audience) => (
              <div key={audience.name} className={row} data-row>
                <div className={rule} data-rule />
                <h3 className={subheading}>{audience.name}</h3>
                <p className={copy}>{audience.question}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="approach" className="bg-[#172c30] py-(--space) text-white">
        <div className={shell}>
          <div className="flex flex-col items-start justify-between gap-8 min-[761px]:flex-row min-[761px]:items-end">
            <h2 className={display} data-reveal>How we <em className="text-[#a8e6d7]">work.</em></h2>
            <p className={`${copy} text-[#dce7e3] min-[761px]:w-[min(47%,54ch)]`}>{sector.approach}</p>
          </div>
          <div className="mt-[clamp(3rem,6vw,7rem)] grid items-start gap-[clamp(2rem,7vw,8rem)] min-[761px]:grid-cols-[.85fr_1fr]">
            <figure className="relative aspect-[16/10] overflow-hidden rounded-[3px] bg-[#263e40] min-[761px]:sticky min-[761px]:top-28 min-[761px]:aspect-[5/4]" data-photo-frame>
              <div data-process-image className="absolute inset-x-0 -inset-y-[8%]">
                <Image className="object-cover" src="/images/gallery/img3.jpeg" alt="A member of the Media Mantra team discussing a brief beside an open laptop" fill sizes="(max-width: 760px) 100vw, 42vw" />
              </div>
            </figure>
            <ol className="[counter-reset:step]">
              <li data-row className={step}>
                <div className={rule} data-rule />
                <h3 className={subheading}>Shape the brief</h3>
                <p className={`${copy} text-[#dce7e3]`}>We agree who needs to hear the story, what they already know and what they should understand after reading it. That conversation sets the angle and the questions our interviews need to answer.</p>
              </li>
              <li data-row className={step}>
                <div className={rule} data-rule />
                <h3 className={subheading}>Develop the pitch</h3>
                <p className={`${copy} text-[#dce7e3]`}>{sector.pitch}</p>
              </li>
              <li data-row className={step}>
                <div className={rule} data-rule />
                <h3 className={subheading}>Follow the coverage</h3>
                <p className={`${copy} text-[#dce7e3]`}>We read the published pieces alongside the brief. Which explanation made it into print? Which questions came back? We use those findings to refine the next interview and share a coverage review with your team.</p>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <section id="challenges" className="grid min-[761px]:grid-cols-2">
        <div className="flex flex-col justify-between gap-[1.7rem] px-(--inset) py-14 min-[761px]:gap-[clamp(3rem,8vw,9rem)] min-[761px]:py-(--space) bg-[#f3ddce] min-[761px]:pl-[max(var(--inset),calc((100vw-1440px)/2))]" data-panel>
          <h2 className={display} data-reveal>Challenges<br />we <em className="text-[#944324]">face.</em></h2>
          <p className={`${copy} max-w-[48ch]`}>{sector.challenge}</p>
        </div>
        <div className="flex flex-col justify-between gap-[1.7rem] px-(--inset) py-14 min-[761px]:gap-[clamp(3rem,8vw,9rem)] min-[761px]:py-(--space) bg-[#a8e6d7] min-[761px]:pr-[max(var(--inset),calc((100vw-1440px)/2))]" data-panel>
          <h2 className={display} data-reveal>How we<br /><em className="text-[#00575b]">resolve them.</em></h2>
          <p className={`${copy} max-w-[48ch]`}>{sector.resolution}</p>
        </div>
      </section>

      <section id="briefing" className="py-(--space)">
        <div className={split}>
          <div>
            <h2 className={display} data-reveal>What to bring<br />to a <em className="text-teal">briefing.</em></h2>
            <ContactModalLink href="/contact-us" className="mt-8 inline-flex items-center gap-2.5 border-b pb-[.4rem] text-[.85rem] font-semibold hover:text-teal hover:underline hover:underline-offset-4">Discuss your brief <ArrowUpRight size={18} /></ContactModalLink>
          </div>
          <div>
            <p className={`${copy} mb-6 max-w-[46ch]`}>These materials give us a starting point for a first conversation about {sector.title}.</p>
            <ul>{sector.briefing.map((item) => <li key={item} data-row className="flex items-baseline gap-4 border-t border-foreground/20 py-4 text-[clamp(1rem,1.5vw,1.35rem)] tracking-[-.025em]"><Check className="mt-1 shrink-0 self-start text-teal" size={18} aria-hidden="true" />{item}</li>)}</ul>
          </div>
        </div>
      </section>

      <section id="services" aria-labelledby="services-heading" className="scroll-mt-28 bg-[#e0efea] py-[clamp(2.5rem,5vw,4.5rem)]">
        <div className={shell}>
          <ServicesSlider />
        </div>
      </section>

      <section id="case-studies" className="bg-[#e3eae7] py-[clamp(2.5rem,5vw,4.5rem)]">
        <div className={shell}>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <h2 data-reveal className="text-[clamp(2rem,4vw,3.5rem)] leading-none font-[540] tracking-[-.07em]">{related.length ? `${sector.title}` : "Selected Case"} <em className="font-[Georgia,serif] font-normal text-teal">studies.</em></h2>
            <Link href="/case-studies" className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-foreground px-4 py-3 text-[.85rem] font-semibold text-white hover:bg-teal">View all case studies <ArrowUpRight size={16} /></Link>
          </div>
          {related.length ? <StudyGrid studies={related} /> : (
            <Suspense fallback={<p role="status">Loading case studies…</p>}>
              <RandomStudies />
            </Suspense>
          )}
        </div>
      </section>
      {faqs.length > 0 && (
        <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-28 py-(--space)">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(faqJsonLd(sector.slug)).replace(/</g, "\\u003c"),
            }}
          />
          <div className={split}>
            <h2 id="faq-heading" className={`${display} self-start min-[761px]:sticky min-[761px]:top-30`}>
              Frequently asked <em className="text-teal">questions.</em>
            </h2>
            <FAQ data={faqs.map((faq, id) => ({ ...faq, id }))} />
          </div>
        </section>
      )}
      <CTA sectorSlug={sector.slug} />
    </SectorMotion>
  );
}
