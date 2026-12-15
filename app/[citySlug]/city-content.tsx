"use client";

import { useState, useSyncExternalStore } from "react";
import { offices } from "@/components/common/contact-details";
import { CityMotion } from "./city-motion";
import type { CityContentData } from "./page";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Globe, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ArrowText } from "@/components/ui/arrow-text";

const sectionWidth = "mx-auto max-w-[1552px] px-[clamp(1.25rem,4.5vw,6rem)]";
const kicker = "flex items-center gap-3 font-mono text-[.78rem] font-[550] tracking-[.12em] uppercase";
const rule = "h-0.5 w-8 bg-current";
const heading = "text-[clamp(2.65rem,5.1vw,5.5rem)] leading-[1.04] font-[520] tracking-[-.065em]";
const serif = "font-[Georgia,serif] font-normal italic";
const bodyCopy = "text-[clamp(1rem,1.35vw,1.22rem)] leading-[1.65]";
const textLink = "text-[.9rem] font-[550] underline decoration-[#85a39e] underline-offset-[.35em] hover:decoration-current";

const languageKey = "city-language";

function subscribeToLanguage(notify: () => void) {
  window.addEventListener("storage", notify);
  return () => window.removeEventListener("storage", notify);
}

function savedArabic() {
  try {
    return localStorage.getItem(languageKey) === "ar";
  } catch {
    return false;
  }
}

export function CityContent({ en, ar }: { en: CityContentData; ar: CityContentData }) {
  const saved = useSyncExternalStore(subscribeToLanguage, savedArabic, () => false);
  const [selection, setSelection] = useState<boolean>();
  const arabic = selection ?? saved;

  function changeLanguage(language: string) {
    setSelection(language === "ar");
    try {
      localStorage.setItem(languageKey, language);
    } catch {
      // The dropdown still works when browser storage is disabled.
    }
  }

  const { city, study, services, otherCities } = arabic ? ar : en;
  const descriptions: Record<string, string> = city.services;
  const servicesId = city.slug.replace("pr-agencies-in-", "") + "-services";
  const office = offices[0];
  return (
    <CityMotion arabic={arabic}>
      <section
        aria-labelledby="city-title"
        className="relative isolate overflow-hidden bg-[#103b40] text-background"
        data-city-hero
      >
        <Image
          src={city.hero}
          alt={city.heroAlt}
          fill
          preload
          sizes="100vw"
          className="pointer-events-none object-cover object-[56%_20%] md:object-top"
          data-skyline
        />
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r rtl:bg-linear-to-l from-[#052e32]/95 via-[#082f35]/45 to-[#082f35]/15" />
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-[#072327]/80 via-transparent to-[#092b31]/25" />

        <div className={`${sectionWidth} relative flex min-h-[clamp(34rem,77svh,56rem)] flex-col justify-between gap-16 pt-5 pb-[clamp(1.5rem,3vw,3rem)]`}>
          <div>
            <label className="relative mb-5 ml-auto flex w-fit items-center rounded-full border border-white/50 bg-[#072327]/70 text-sm text-white hover:bg-[#072327]">
              <Globe size={16} aria-hidden="true" className="pointer-events-none absolute start-4" />
              <select
                aria-label={arabic ? "اختيار اللغة" : "Language"}
                value={arabic ? "ar" : "en"}
                onChange={event => changeLanguage(event.target.value)}
                className="h-11 cursor-pointer appearance-none rounded-full bg-transparent ps-10 pe-9 font-medium [&_option]:text-black [&_option]:bg-white"
              >
                <option value="en" lang="en" dir="ltr">English</option>
                <option value="ar" lang="ar" dir="rtl">العربية</option>
              </select>
              <ChevronDown size={16} aria-hidden="true" className="pointer-events-none absolute end-3" />
            </label>
            <div className="flex items-start justify-between gap-4">
              <div className="max-w-[30rem]">
                <h1 id="city-title" className="text-[clamp(1.5rem,2.8vw,2.75rem)] leading-[1.06] font-medium tracking-[-.045em]" data-intro-copy>
                  {arabic ? `وكالات العلاقات العامة في ${city.name}، ${city.country}` : `PR agencies in ${city.name}, ${city.country}`}
                </h1>
                <p className="mt-5 max-w-[39ch] text-base leading-relaxed text-white md:text-lg" data-intro-copy>
                  {city.intro}
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4" data-intro-copy>
                  <Button light>{arabic ? "تحدّثوا مع فريقنا" : "Talk to our team"}</Button>
                  <a href={`#${servicesId}`} className="text-sm font-medium underline decoration-white/60 underline-offset-4 hover:decoration-white">{arabic ? "استكشفوا خدماتنا" : "Explore services"}</a>
                </div>
              </div>
              <span lang="ar" dir="rtl" aria-hidden="true" className="shrink-0 text-[clamp(2.25rem,5.2vw,5.5rem)] leading-none text-[#d2efe5]" data-arabic-city hidden={arabic}>{city.arabic}</span>
            </div>
          </div>

          <div aria-hidden="true">
            <div className="overflow-hidden">
              <span className="-ml-[.05em] block w-fit whitespace-nowrap leading-[.9] rtl:leading-[1.4] font-semibold tracking-[-.085em]" style={{ fontSize: `min(${arabic ? 20 : Math.min(25, 125 / city.name.length)}vw, 26rem)` }} data-title-line>{city.name}</span>
            </div>
            <div className="mt-5 h-px origin-left rtl:origin-right bg-white/60" data-hero-rule />
          </div>
        </div>
      </section>

      <section aria-labelledby="overview-title" className="bg-[#edf3ef]">
        <div className={`${sectionWidth} grid items-center gap-8 py-[clamp(4rem,8vw,8rem)] md:grid-cols-2 md:gap-[clamp(3rem,7vw,7rem)]`}>
          <div>
            <p className={`${kicker} text-teal`}><span className={rule} /> {arabic ? "لمحة عامة" : "Overview"}</p>
            <h2 id="overview-title" className={`${heading} mt-5 mb-6`}>{arabic ? "العلاقات العامة" : "Public relations"} <em className={`${serif} block text-teal`}>{arabic ? `في ${city.name}` : `in ${city.name}.`}</em></h2>
            <p className={`${bodyCopy} max-w-[48ch] text-[#4d5553]`}>{city.overview.copy}</p>
          </div>
          <div className="relative aspect-[3/2] overflow-hidden">
            <Image src={city.overview.image} alt={city.overview.alt} fill sizes="(min-width: 1552px) 650px, (min-width: 768px) 42vw, 92vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section id={servicesId} aria-labelledby="services-title" className="bg-background">
        <div className={`${sectionWidth} grid items-start gap-8 py-[clamp(4rem,8vw,8rem)] lg:grid-cols-[.85fr_1.5fr] lg:gap-[clamp(3rem,7vw,7rem)]`}>
          <div className="lg:sticky lg:top-10">
            <p className={`${kicker} text-teal`}><span className={rule} /> {arabic ? "خدماتنا" : "Our services"}</p>
            <h2 id="services-title" className={`${heading} mt-5`}>{arabic ? "خدمات العلاقات العامة" : "PR services"} <em className={`${serif} block text-teal`}>{arabic ? `في ${city.name}` : `in ${city.name}.`}</em></h2>
          </div>
          <ul className="border-b border-foreground/20">
            {services.map(({ slug, title }) => (
              <li key={slug} className="border-t border-foreground/20" data-city-service>
                <Link
                  href={`/services/${slug}`}
                  className="group grid grid-cols-[1fr_auto] items-start gap-x-5 gap-y-2 py-6 sm:grid-cols-[.95fr_1.3fr_auto] sm:gap-x-6"
                >
                  <h3 className="text-xl leading-tight font-medium tracking-[-.035em] group-hover:text-teal md:text-2xl">{title}</h3>
                  <p className="col-start-1 text-base leading-relaxed text-[#4d5553] sm:col-start-2">{descriptions[slug]}</p>
                  <ArrowUpRight aria-hidden="true" size={20} className="col-start-2 row-start-1 text-teal transition-transform group-hover:translate-x-0.5 sm:col-start-3" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="districts" className="bg-[#102f30] text-background" aria-labelledby="district-title">
        <div className={`${sectionWidth} grid grid-cols-1 items-start gap-[clamp(3rem,9vw,9rem)] py-[clamp(4rem,8vw,8rem)] min-[761px]:grid-cols-2`}>
          <div className="min-[761px]:sticky min-[761px]:top-10 [@media(max-height:620px)]:static">
            <p className={`${kicker} text-[#b5e5d8]`}><span className={rule} /> {arabic ? "دليل الأحياء" : "District guide"}</p>
            <h2 id="district-title" className={`${heading} mt-[1.4rem] mb-[1.8rem]`}>
              {city.name}{arabic ? "،" : ","} <em className={`${serif} block text-[#b5e5d8]`}>{arabic ? "حيّاً حيّاً" : "district by district."}</em>
            </h2>
            <div className="relative aspect-[1.85] overflow-hidden border border-white/25">
              <Image src={city.districtImage} alt={city.districtAlt} fill sizes="(max-width: 760px) 90vw, 40vw" className="object-cover" data-map />
            </div>
          </div>
          <div>
            {city.districts.map((district) => (
              <article key={district.name} className="relative pt-[1.35rem] pb-[2.4rem] last:pb-0" data-district>
                <div className="absolute top-0 h-px w-full origin-left rtl:origin-right bg-[#9fd1c478]" data-divider />
                <span className="inline-block text-[#a4cfc5]" hidden={arabic} lang="ar" dir="rtl">{district.arabic}</span>
                <h3 className="mt-[.3rem] mb-[.6rem] text-[clamp(1.55rem,2.8vw,3rem)] font-medium tracking-[-.055em]">{district.name}</h3>
                <p className={`${bodyCopy} mb-[.85rem] text-[#e0e9e4]`}>{district.story}</p>
                <Link href={`/services/${district.slug}`} className={`${textLink} text-[#b5e5d8] hover:text-white`}>{district.service}</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${sectionWidth} grid grid-cols-1 gap-[1.8rem] py-[clamp(4rem,8vw,8rem)] min-[761px]:grid-cols-[1.05fr_1fr] min-[761px]:gap-[clamp(2.5rem,6vw,6rem)]`} aria-labelledby="work-title">
        <div className="relative aspect-[1.45] [clip-path:inset(0)] min-[761px]:aspect-auto min-[761px]:min-h-96" data-case-image>
          <Image src={study.image} alt={study.alt} fill sizes="(max-width: 760px) 100vw, 52vw" className="object-cover" />
        </div>
        <div className="self-center min-[761px]:py-6">
          <p className={`${kicker} text-teal`}><span className={rule} /> {city.workLabel}</p>
          <h2 id="work-title" className={`${heading} mt-[1.4rem] mb-[1.8rem]`}>{study.title} <em className={`${serif} block text-teal`}>{study.accent}</em></h2>
          <p className={`${bodyCopy} max-w-[35rem] text-[#4d5553]`}>{study.copy}</p>
          <div className="my-6 flex items-center gap-4 border-y border-[#b7c7be] py-4">
            <strong dir="ltr" className={`${serif} text-[clamp(2.8rem,5vw,5.2rem)] leading-none tracking-[-.055em] text-teal`}>{study.stat}</strong>
            <span className="text-[.9rem] leading-[1.45]">{study.label}</span>
          </div>
          <ArrowText href={study.href}>{arabic ? "اقرؤوا دراسة الحالة" : "Read the case study"}</ArrowText>
        </div>
      </section>

      <section className="bg-[#00696c] text-white" aria-labelledby="city-contact">
        <div className={`${sectionWidth} flex flex-col items-start justify-between gap-8 py-[clamp(3.5rem,6vw,6rem)] min-[761px]:flex-row min-[761px]:items-center`}>
          <div>
            <p className={`${kicker} text-[#b5e5d8]`}><MapPin size={16} aria-hidden="true" /> {city.officeLabel}</p>
            <h2 id="city-contact" className={`${heading} my-4`}>{city.contactLead} <em className={serif}>{city.contactHeading}</em></h2>
            <address className="text-base leading-[1.7] not-italic">
              {arabic ? "برج تشرشل، الطابق السادس، مكتب 615، الخليج التجاري، دبي" : `${office.address}, Dubai`}<br />
              <a dir="ltr" className="underline underline-offset-[.25em]" href={`tel:${office.telephone}`}>{office.phone}</a>
            </address>
          </div>
          <Button light>{arabic ? "ناقشوا معنا احتياجاتكم في العلاقات العامة" : "Discuss your PR brief"}</Button>
        </div>
      </section>

      <nav aria-labelledby="other-cities-title" className={`${sectionWidth} py-[clamp(3.5rem,6vw,6rem)]`}>
        <h2 id="other-cities-title" className={heading}>{arabic ? "استكشفوا" : "Explore"} <em className={`${serif} text-teal`}>{arabic ? "مدناً أخرى" : "other cities"}</em></h2>
        <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-6 lg:grid-cols-4">
          {otherCities.map(({ slug, name, hero, country }) => (
            <li key={slug}>
              <Link href={`/${slug}`} className="group block">
                <div className="relative aspect-[3/2] overflow-hidden">
                  <Image src={hero} alt="" fill sizes="(min-width: 1552px) 340px, (min-width: 1024px) 22vw, 45vw" className="object-cover transition-transform duration-300 group-hover:scale-105" />
                </div>
                <div className="mt-3 flex items-center justify-between gap-2 text-xl font-medium group-hover:text-teal">
                  {name}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </div>
                <span className="text-sm text-[#4d5553]">{country}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </CityMotion>
  );
}
