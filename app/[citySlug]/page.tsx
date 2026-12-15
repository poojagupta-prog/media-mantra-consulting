import { services } from "@/components/common/data";
import { consultingMetadata } from "@/lib/consulting-metadata";
import { notFound } from "next/navigation";
import cities from "@/data/cities.json";
import caseStudies from "@/data/city-case-studies.json";
import { CityContent } from "./city-content";
import { arabicLocation, arabicStudies, serviceTitles, translateCity } from "./arabic";
import type { Metadata } from "next";

// Next.js 16.4.6 can throw an invariant while validating this dynamic segment.
export const instant = false;

export function generateStaticParams() {
  return cities.map(({ slug }) => ({ citySlug: slug }));
}

type CityProps = { params: Promise<{ citySlug: string }> };

async function resolveCity({ params }: CityProps) {
  const { citySlug } = await params;
  return cities.find(({ slug }) => slug === citySlug) ?? notFound();
}

export async function generateMetadata(props: CityProps): Promise<Metadata> {
  const city = await resolveCity(props);
  const robots = { index: false, follow: false };
  if (city.slug === "pr-agencies-in-dubai") {
    return { ...consultingMetadata("/pr-agencies-in-dubai"), robots };
  }
  const title = `PR Agencies in ${city.name}, ${city.country} | Media Mantra`;
  const url = `/${city.slug}`;
  const images = [{ url: city.hero, alt: city.heroAlt }];
  return {
    robots,
    title: { absolute: title }, description: city.intro, alternates: { canonical: url },
    keywords: [`PR agencies in ${city.name}`, `public relations ${city.name}`],
    openGraph: { title, description: city.intro, url, images },
    twitter: { card: "summary_large_image", title, description: city.intro, images },
  };
}

function cityContent(city: (typeof cities)[number], arabic: boolean) {
  const key = city.caseKey as keyof typeof caseStudies;
  return {
    city: arabic ? translateCity(city) : city,
    study: arabic ? { ...caseStudies[key], ...arabicStudies[key] } : caseStudies[key],
    services: services
      .filter(({ slug }) => slug in city.services)
      .map(({ slug, title }) => ({ slug, title: arabic ? serviceTitles[slug] : title })),
    otherCities: cities
      .filter(other => other.slug !== city.slug)
      .map(other => ({
        slug: other.slug,
        hero: other.hero,
        ...(arabic ? arabicLocation(other) : { name: other.name, country: other.country }),
      })),
  };
}

export type CityContentData = ReturnType<typeof cityContent>;

export default async function CityPage(props: CityProps) {
  const city = await resolveCity(props);
  return <CityContent key={city.slug} en={cityContent(city, false)} ar={cityContent(city, true)} />;
}
