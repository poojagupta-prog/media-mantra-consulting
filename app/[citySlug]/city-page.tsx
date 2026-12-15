import { services } from "@/components/common/data";
import { consultingMetadata, siteOrigin } from "@/lib/consulting-metadata";
import { notFound } from "next/navigation";
import cities from "@/data/cities.json";
import caseStudies from "@/data/city-case-studies.json";
import { CityContent } from "./city-content";
import { arabicLocation, arabicStudies, serviceTitles, translateCity } from "./arabic";
import type { Metadata } from "next";

export function generateStaticParams() {
  return cities.map(({ slug }) => ({ citySlug: slug }));
}

export type CityProps = { params: Promise<{ citySlug: string }> };

async function resolveCity({ params }: CityProps) {
  const { citySlug } = await params;
  return cities.find(({ slug }) => slug === citySlug) ?? notFound();
}

export async function cityMetadata(props: CityProps, arabic: boolean): Promise<Metadata> {
  const source = await resolveCity(props);
  const englishPath = `/${source.slug}`;
  const englishUrl = new URL(englishPath, siteOrigin).href;
  const arabicUrl = new URL(`/ae${englishPath}`, siteOrigin).href;
  const url = arabic ? arabicUrl : englishUrl;
  const alternates = {
    canonical: url,
    languages: { en: englishUrl, "ar-AE": arabicUrl, "x-default": englishUrl },
  };
  if (!arabic && source.slug === "pr-agencies-in-dubai") {
    return { ...consultingMetadata(englishPath), alternates };
  }
  const city = arabic ? translateCity(source) : source;
  const title = arabic
    ? `وكالات العلاقات العامة في ${city.name}، ${city.country} | ميديا مانترا`
    : `PR Agencies in ${city.name}, ${city.country} | Media Mantra`;
  const images = [{ url: city.hero, alt: city.heroAlt }];
  return {
    title: { absolute: title }, description: city.intro, alternates,
    keywords: arabic
      ? [`وكالات العلاقات العامة في ${city.name}`, `العلاقات العامة في ${city.name}`]
      : [`PR agencies in ${city.name}`, `public relations ${city.name}`],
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

export async function renderCityPage(props: CityProps, arabic: boolean) {
  const city = await resolveCity(props);
  return <CityContent data={cityContent(city, arabic)} arabic={arabic} />;
}
