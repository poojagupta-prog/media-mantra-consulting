import { getPortfolioStudy } from "./case-studies-data";
import type { CaseStudyStory } from "./story-types";

const armaf = getPortfolioStudy("armaf-influencer-campaign")!;

export const armafStory: CaseStudyStory = {
  theme: "alliance",
  hero: "immersive",
  heroLines: ["How ARMAF brought", "fragrance to Reels"],
  heroKicker: "ARMAF / Influencer campaign",
  heroImage: {
    src: armaf.image,
    alt: armaf.alt,
    caption: "AI-generated fragrance illustration",
    width: 1672,
    height: 941,
  },
  period: "MENA / Instagram Reels",
  seoTitle: "ARMAF Influencer Campaign Case Study | Media Mantra",
  sections: [
    {
      id: "objective",
      kind: "narrative",
      layout: "split",
      eyebrow: "Campaign objective",
      title: "How do you describe a scent on screen?",
      paragraphs: [
        "ARMAF wanted more people across the Middle East and North Africa to recognise its fragrances and want to try them. A video could show the bottle, but viewers had to rely on someone else to describe the scent.",
        "Media Mantra Consulting turned to creators whose opinions their followers already trusted. Each creator could choose how to describe the experience of wearing an ARMAF fragrance in a short Instagram Reel.",
        "The campaign focused on the GCC and the Levant, with creators from Europe, South Asia and beyond also taking part. Reels in Arabic, Farsi, Urdu and French helped ARMAF reach communities that larger accounts alone had missed.",
      ],
    },
    {
      id: "strategy",
      kind: "topics",
      eyebrow: "Creator strategy",
      title: "Who introduced ARMAF to their followers?",
      introduction:
        "Media Mantra vetted creators across four audience sizes. Nano and micro creators made up 77% of the group, giving local and specialist voices the largest role in the campaign.",
      items: [
        {
          title: "Nano creators (35%)",
          copy: "With 1,000 to 10,000 followers, these creators brought the trust they had built within close local communities.",
        },
        {
          title: "Micro creators (42%)",
          copy: "The largest group had 10,000 to 100,000 followers each. They brought ARMAF to wider audiences who followed them for their expertise in a particular subject.",
        },
        {
          title: "Mid-tier creators (18%)",
          copy: "Creators with 100,000 to 500,000 followers gave the campaign a familiar voice across several markets.",
        },
        {
          title: "Macro creators (5%)",
          copy: "With at least 500,000 followers each, these creators could introduce the fragrances to a broad audience in a single Reel.",
        },
      ],
    },
    {
      id: "results",
      kind: "metrics",
      eyebrow: "Campaign results",
      title: "112+ creators shared their impressions of ARMAF",
      metrics: armaf.metrics,
      copy: "Nano and micro creators accounted for 78% of all engagement. Their cost per thousand impressions was a fraction of what the campaign paid for macro creators.",
      note: "ARMAF’s campaign figures cover all four creator tiers on Instagram Reels.",
    },
    {
      id: "creators",
      kind: "evidence",
      eyebrow: "Creator results",
      title: "The eight most viewed creators",
      copy: "Charlotte Briggs led with 412,000 views. Esraa Hesham drew about half as many views but recorded the campaign’s highest engagement relative to reach at 12.1%.",
      rows: [
        {
          label: "Charlotte Briggs",
          value: "412K views",
          context: "6.2% engagement",
        },
        {
          label: "Sara Al-Abdullah",
          value: "388K views",
          context: "9.1% engagement",
        },
        {
          label: "Nargess Dubai",
          value: "326K views",
          context: "5.4% engagement",
        },
        {
          label: "Dr. Eman Hussein",
          value: "289K views",
          context: "11.8% engagement",
        },
        {
          label: "Mariam Shaher",
          value: "264K views",
          context: "7.6% engagement",
        },
        {
          label: "Sheza Razzaqi",
          value: "241K views",
          context: "8.3% engagement",
        },
        {
          label: "Tanaz Koushkestani",
          value: "218K views",
          context: "10.4% engagement",
        },
        {
          label: "Esraa Hesham",
          value: "203K views",
          context: "12.1% engagement",
        },
      ],
      note: "The ranking follows total views. Each percentage shows the individual creator’s engagement rate.",
    },
    {
      id: "impact",
      kind: "narrative",
      eyebrow: "Overall impact",
      title: "Creative freedom made a measurable difference",
      aside:
        "Creators who told the story their own way generated 2.3 times as much engagement as those who followed a tight brief.",
      paragraphs: [
        "Sara Al-Abdullah reached a large Gulf lifestyle audience, while Dr. Eman Hussein drew on her expertise in health and beauty. Tanaz Koushkestani’s Persian-speaking audience saved her content at a particularly high rate.",
        "In North Africa, Mouna Ouni stood out for the quality of the comments she received, with an engagement rate of 8.9%. Layali Al Qasmi brought an Emirati perspective on luxury and recorded 8.7% engagement.",
        "Interest carried beyond the Reels themselves. The campaign recorded increases in searches for ARMAF and in direct messages across markets.",
      ],
    },
    {
      id: "faq",
      kind: "faq",
      eyebrow: "Campaign details",
      title: "Frequently asked questions",
      items: [
        {
          title: "Who was the client?",
          copy: "ARMAF commissioned the campaign to promote its fragrances.",
        },
        {
          title: "Which agency ran the campaign?",
          copy: "Media Mantra Consulting managed the influencer campaign for ARMAF.",
        },
        { title: "What was the main objective?", copy: armaf.challenge },
        {
          title: "Which markets did the campaign cover?",
          copy: "The campaign focused on MENA, particularly the GCC and the Levant. Creators from Europe, South Asia and other regions also took part.",
        },
        {
          title: "Which platform and format did the creators use?",
          copy: "They used Instagram Reels to describe the fragrances in short videos tailored to their followers.",
        },
        {
          title: "How many influencers took part?",
          copy: "More than 112 influencers collaborated with ARMAF.",
        },
        { title: "What results did the campaign achieve?", copy: armaf.result },
        {
          title: "Which creators received the most views?",
          copy: "Charlotte Briggs led with 412K views, followed by Sara Al-Abdullah with 388K and Nargess Dubai with 326K.",
        },
        {
          title: "Why work with creators of different sizes?",
          copy: "Local and specialist creators brought trust and expertise. Larger accounts extended the campaign’s reach across markets while the mix reduced reliance on any one audience.",
        },
        {
          title: "What did ARMAF learn from the campaign?",
          copy: "Giving creators freedom to describe a scent in their own language helped engage their communities. Nano and micro creators together generated 78% of total engagement.",
        },
      ],
    },
  ],
};
