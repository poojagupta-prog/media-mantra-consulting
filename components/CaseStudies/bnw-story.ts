import { getPortfolioStudy } from "./case-studies-data";
import type { CaseStudyStory } from "./story-types";

const bnw = getPortfolioStudy("bnw-developments-taj-wellington-mews")!;

export const bnwStory: CaseStudyStory = {
  theme: "alliance",
  hero: "immersive",
  heroLines: ["BNW Developments", "Taj Wellington Mews"],
  heroKicker: "UAE real estate / Branded residences",
  heroImage: {
    src: bnw.image,
    alt: bnw.alt,
    caption: "AI-generated illustration of a fictional residential interior",
    width: 1536,
    height: 1024,
  },
  period: "Ras Al Khaimah, UAE",
  seoTitle: "BNW Developments | Taj Wellington Mews PR Case Study",
  sections: [
    {
      id: "objective",
      kind: "narrative",
      layout: "split",
      eyebrow: "Campaign objective",
      title: "Introducing Taj to Al Marjan Island",
      paragraphs: [
        "BNW Developments wanted UAE investors and homebuyers to understand what made Taj Wellington Mews distinctive from the first announcement. The development brought the Taj name to Al Marjan Island through BNW’s partnership with IHCL.",
        "Media Mantra Consultancy FZCO connected the launch to a story property buyers were already following, the growth of Ras Al Khaimah as a destination. The team set out to reach those buyers in the business and property publications they read in English and Arabic.",
      ],
    },
    {
      id: "strategy",
      kind: "topics",
      eyebrow: "PR strategy and execution",
      title: "How the team approached UAE newsrooms",
      items: [
        {
          title: "Business and property coverage",
          copy: "Media Mantra pitched the launch to established business and property desks to reach investors who follow the UAE market.",
        },
        {
          title: "Construction and design coverage",
          copy: "The team also approached trade editors whose readers design, build and advise on residential developments.",
        },
        {
          title: "English and Arabic outreach",
          copy: "Arabic newspapers carried the announcement alongside English-language business titles, giving residents a choice of where to read about the project.",
        },
        {
          title: "A consistent launch story",
          copy: "Across both languages, the team highlighted the IHCL partnership, the Al Marjan Island location and early demand for the residences.",
        },
      ],
    },
    {
      id: "coverage",
      kind: "press",
      eyebrow: "Media coverage",
      title: "From national papers to community news",
      copy: "Media Mantra grouped placements into three tiers. Arabic coverage included Al Khaleej, Al Wahda News, Al Watan and Ya Watan.",
      items: [
        {
          publication: "Tier 1",
          title: "National and trade publications",
          copy: "Khaleej Times and Al Khaleej covered the launch alongside Construction Week Online, Design Middle East and Construction Business News Middle East.",
        },
        {
          publication: "Tier 2",
          title: "Business, lifestyle and regional media",
          copy: "Coverage appeared in One Arabia, International Business Magazine, The Finance 360, Business News This Week, Gulf Time, WOW RAK and Dubai Magazine.",
        },
        {
          publication: "Tier 3",
          title: "Community and syndicated news",
          copy: "Observer Dubai, Pan Time Arabia, UAE News 247, Hashtag Dubai, MENA News 247 and Integrator Media helped circulate the news across the region.",
        },
      ],
    },
    {
      id: "results",
      kind: "metrics",
      eyebrow: "Campaign impact",
      title: "33 placements in English and Arabic",
      metrics: bnw.metrics,
      copy: "National coverage introduced BNW Developments to prospective buyers in Ras Al Khaimah. Trade publications brought the same announcement to construction and design professionals. Across these audiences, readers could connect the developer with the Taj partnership and the island location.",
      note: "The wider real estate portfolio includes this campaign.",
    },
    {
      id: "faqs",
      kind: "faq",
      eyebrow: "FAQs",
      title: "Frequently asked questions",
      items: [
        {
          title: "Who was the client in this case study?",
          copy: "The client was BNW Developments, the developer behind Taj Wellington Mews on Al Marjan Island.",
        },
        {
          title: "Which agency handled the PR campaign?",
          copy: "The campaign was handled by Media Mantra Consultancy FZCO.",
        },
        {
          title: "What was the main objective of the campaign?",
          copy: "The objective was to announce the Taj Wellington Mews launch and build awareness among UAE investors and homebuyers through credible media coverage.",
        },
        {
          title: "What was the campaign's core message?",
          copy: "The message focused on Ras Al Khaimah's growth, the IHCL partnership and the strong early demand for the project.",
        },
        {
          title: "How many media placements did the campaign secure?",
          copy: "The campaign secured 33 placements across English and Arabic media.",
        },
        {
          title: "Which publications covered the launch?",
          copy: "Coverage appeared in Khaleej Times, Construction Week Online, Design Middle East, CBNME, Al Khaleej, One Arabia, Observer Dubai, Pan Time Arabia and many other UAE outlets.",
        },
        {
          title: "Was the campaign covered in Arabic as well as English?",
          copy: "Yes. Al Khaleej, Al Wahda News, Al Watan and Ya Watan published the story in Arabic, so it reached readers across the UAE's language groups.",
        },
        {
          title: "How important were the Tier 1 placements?",
          copy: "They gave the launch its credibility. Five leading business, design and construction titles covered the project, which set the tone for the wider coverage.",
        },
        {
          title: "What early result did the coverage highlight?",
          copy: "Several articles reported that 97 Taj Wellington Mews units were reserved within 24 hours of launch.",
        },
        {
          title: "What impact did the campaign have for BNW Developments?",
          copy: "It introduced the project to UAE buyers and investors through trusted English and Arabic media. Every placement carried the same core message, which gave BNW Developments a consistent and credible launch.",
        },
      ],
    },
  ],
};
