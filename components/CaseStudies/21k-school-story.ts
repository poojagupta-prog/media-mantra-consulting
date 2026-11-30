import { getPortfolioStudy } from "./case-studies-data";
import type { CaseStudyStory } from "./story-types";

const school = getPortfolioStudy("21k-school")!;

export const schoolLaunchStory: CaseStudyStory = {
  theme: "academy",
  hero: "editorial",
  heroLines: ["Introducing 21K School", "to families in the UAE"],
  heroKicker: "21K School / UAE market entry",
  heroImage: {
    src: school.image,
    alt: school.alt,
    caption: "Learning from home in the UAE · AI-generated illustration",
    width: 1672,
    height: 941,
  },
  period: "UAE / Global North Cohort launch",
  seoTitle: "21K School UAE Launch | Education PR Case Study",
  sections: [
    {
      id: "objective", kind: "narrative", eyebrow: "Campaign objective",
      image: {
        src: "/images/case-studies/21k-school/lesson-preparation.webp",
        alt: "A teacher arranges wooden geometric solids beside a laptop.",
        caption: "AI-generated illustration",
      },
      title: "What should parents know about a school entering the UAE?",
      paragraphs: [
        "When 21K School prepared to launch its Global North Cohort, it faced a question familiar to parents considering a new school. Who would teach their children, and why should they trust the model?",
        "Media Mantra Consultancy FZCO set out to introduce the school to GCC and expat families through publications they already read. The announcement connected the widening education gap in the GCC with the school’s proposed response, a borderless, Cambridge-accredited schooling model.",
      ],
    },
    {
      id: "strategy", kind: "chapters", eyebrow: "PR strategy",
      title: "Choosing where families would encounter the story",
      items: [
        { title: "Start with the national dailies", copy: "The team prioritised leading English-language newspapers to introduce the school through familiar sources from the outset." },
        { title: "Reach beyond the education pages", copy: "Business platforms and regional digital outlets brought the announcement to readers following developments across the UAE." },
        { title: "Publish in both languages", copy: "Arabic coverage gave Arabic-speaking families access to the same launch news as readers of the English-language press." },
        { title: "Keep the school’s proposition clear", copy: "Across publications, the message paired the education gap in the GCC with the Cambridge-accredited model that 21K School was bringing to the region." },
      ],
    },
    {
      id: "coverage", kind: "press", eyebrow: "Media coverage",
      image: {
        src: "/images/case-studies/21k-school/newsroom.webp",
        alt: "Folded newspapers and a tablet on a sunlit newsroom desk.",
        caption: "AI-generated illustration",
      },
      title: "Where the launch appeared",
      copy: "The campaign organised its outreach into three tiers by readership.",
      items: [
        { publication: "Tier 1 · National dailies", title: "Khaleej Times and Gulf News", copy: "Both English-language dailies carried the announcement. Together they contributed over 90% of the estimated reach." },
        { publication: "Tier 2 · Business and digital news", title: "Zawya and UAE News 24/7", copy: "These placements introduced the Global North Cohort to business and regional news readers." },
        { publication: "Tier 3 · Community outlets", title: "Pan Time Arabia and One Ville News", copy: "Pan Time Arabia published separate English and Arabic articles. Together with One Ville News, these accounted for three placements." },
      ],
    },
    {
      id: "results", kind: "metrics", eyebrow: "Campaign results",
      title: "Every planned placement went live",
      metrics: school.metrics,
      copy: school.result,
      note: "The campaign report estimates potential viewership across the publications. Actual article readership was not measured in the report.",
    },
    {
      id: "impact", kind: "narrative", eyebrow: "Overall impact", tone: "tint",
      image: {
        src: "/images/case-studies/21k-school/family-reading.webp",
        alt: "A father and son read together on a tablet at home.",
        caption: "AI-generated illustration",
      },
      title: "A consistent introduction in English and Arabic",
      paragraphs: [
        "Whether a parent encountered the launch in Gulf News or in Pan Time Arabia’s Arabic edition, the central story was the same. Families learned why 21K School was entering the UAE, which cohort it was launching and how its schooling model aimed to address a regional education gap.",
      ],
    },
    {
      id: "faq", kind: "faq", eyebrow: "Campaign details",
      title: "Frequently asked questions",
      items: [
        { title: "Who was the client?", copy: "21K School launched its Global North Cohort in the UAE." },
        { title: "Which agency handled the campaign?", copy: "Media Mantra Consultancy FZCO led the PR campaign." },
        { title: "What was the objective?", copy: "Announce the UAE launch and build awareness among GCC and expatriate families through trusted publications." },
        { title: "What was the core message?", copy: school.strategy },
        { title: "How many placements went live?", copy: "All seven planned placements were published, a 100% publication rate." },
        { title: "Which publications covered the launch?", copy: "Khaleej Times, Gulf News, Zawya, UAE News 24/7, Pan Time Arabia and One Ville News." },
        { title: "What was the estimated reach?", copy: "The campaign report puts potential viewership across all placements at 6.27 million to 20.2 million." },
        { title: "Was the launch covered in Arabic?", copy: "Yes. Pan Time Arabia published the announcement in both Arabic and English." },
        { title: "How much did the national dailies contribute?", copy: "Khaleej Times and Gulf News accounted for over 90% of the total estimated reach." },
        { title: "What did the campaign achieve for the school?", copy: "It introduced the Global North Cohort to GCC and expat families through a consistent explanation of the school’s model across English and Arabic media." },
      ],
    },
  ],
};
