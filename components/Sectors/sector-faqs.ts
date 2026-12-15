export type SectorFaq = { question: string; answer: string };

// Keyed by sector slug. Render on each sector page as an FAQ section,
// and optionally feed faqJsonLd(slug) into a FAQPage JSON-LD script tag.
export const sectorFaqs: Record<string, SectorFaq[]> = {
  "tech-pr-for-startups": [
    {
      question: "What does tech PR for startups in Dubai include?",
      answer:
        "We plan the launch announcement, a product demo for tech reporters and founder interviews, starting from what early customers say changed for them. The aim is to give a journalist something they can watch working, not only a description of it.",
    },
    {
      question: "How much does tech PR for a startup cost in Dubai?",
      answer:
        "There is no fixed price. It depends on how many launches or markets are involved, how much founder and spokesperson preparation is needed and how long the work runs. We set out scope and fee together after a briefing, so a startup knows what it is paying for before it commits.",
    },
    {
      question: "How do I choose a tech PR agency for my startup in Dubai?",
      answer:
        "Ask who will brief reporters, whether they have placed tech stories in UAE media, how they prepare founders for interviews and what they report back after launch. Media Mantra Consultancy FZCO, a PR agency in Business Bay, works with founders on demos, customer stories and launch announcements in Arabic and English.",
    },
    {
      question: "How long does it take to get press coverage for a startup?",
      answer:
        "Coverage depends on news value, reporter interest and access to a founder and a customer, so no agency can promise a date. What can be planned is the preparation. A demo, a customer story and confirmed launch dates usually decide how fast a reporter can say yes.",
    },
    {
      question: "Can a startup get coverage without funding news?",
      answer:
        "Yes. A problem the product solves for a real customer, or a market the team is entering first, gives a reporter a reason to cover a launch. Funding is one angle among several.",
    },
    {
      question: "Do you pitch Arabic-language media as well as English?",
      answer:
        "Yes. We pitch Arabic- and English-language newsrooms and prepare briefing material for interviews in both.",
    },
  ],
  "financial-pr": [
    {
      question: "What does financial PR in Dubai cover?",
      answer:
        "Announcements from banks, fintechs and investment firms, such as product launches, partnerships, results and policy changes. We agree the facts with product and compliance teams, then prepare spokespeople for the different questions a business editor and a customer will ask.",
    },
    {
      question: "How much does financial PR cost in Dubai?",
      answer:
        "Fees depend on how many announcements are planned, how much compliance review the material needs and how many spokespeople have to be prepared. Regulated products tend to need more review time, which shapes the plan. A look at the brief is enough for us to scope it.",
    },
    {
      question: "How do I choose a financial PR agency in Dubai?",
      answer:
        "Look for one that works with your compliance team without slowing it down, can explain a fee or a figure to both a customer and an editor, and prepares spokespeople properly. Our Business Bay team at Media Mantra Consultancy FZCO agrees approved wording before any interview.",
    },
    {
      question: "How long does it take to approve financial PR material?",
      answer:
        "That depends on your compliance process more than on PR. We ask for approved figures and wording early and agree who signs off, so an interview or announcement is not held up waiting for a reviewer.",
    },
    {
      question: "How do you handle compliance and approvals?",
      answer:
        "Approved wording is agreed before any interview or announcement, and qualifications stay beside each claim. A compliance contact is named in the briefing, so a journalist’s question about a fee or a figure gets an answer that has already been checked.",
    },
    {
      question: "Can PR help explain a complicated financial product?",
      answer:
        "Yes. We test explanations against everyday examples, such as following one payment from initiation to settlement, so customers can see where fees arise and when the money arrives.",
    },
    {
      question: "What should a fintech send you before a launch?",
      answer:
        "Approved figures with their reporting periods, a product example with its fees and conditions, and a named spokesperson. With those three, we can brief a business editor without waiting on answers.",
    },
    {
      question: "Do you cover GCC media as well as UAE titles?",
      answer:
        "Yes. Financial announcements are pitched to business editors across UAE and GCC titles, with briefing material in Arabic and English.",
    },
  ],
  "consumer-tech-publicity": [
    {
      question: "What is consumer tech publicity in Dubai?",
      answer:
        "It is the work of getting a device or app reviewed by people who will actually test it. We arrange review samples, coordinate interviews with the product team and confirm local prices and stockists before anything is published.",
    },
    {
      question: "How much does consumer tech PR cost in Dubai?",
      answer:
        "The main drivers are the number of review samples and reviewers, whether hands-on sessions or events are involved and how many markets the launch covers. A single product launch and a full range rollout are scoped differently, so we price after seeing the plan.",
    },
    {
      question: "How do I choose a consumer tech PR agency in Dubai?",
      answer:
        "Check that they can arrange real review samples, know which UAE reviewers and retail editors cover your category and confirm local prices and stockists. Media Mantra Consultancy FZCO, a Business Bay agency, builds launches around everyday tests a reviewer can run.",
    },
    {
      question: "How early should we send review samples?",
      answer:
        "Early enough for a reviewer to use the product in normal life, which takes longer than unboxing it. Allow time for the software version to be final and for prices and stockists to be confirmed before the review runs.",
    },
    {
      question: "How do you get a product reviewed?",
      answer:
        "By giving the reviewer a concrete way to test it, such as a normal commute for a pair of headphones. A walk through the controls, settings and local availability gives an editor a fair starting point for an independent review.",
    },
    {
      question: "Do you handle review samples?",
      answer:
        "Yes. We coordinate samples, software versions and returns with the launch team, so the reviewer is testing what shoppers will actually buy.",
    },
    {
      question: "Why does local availability matter for a launch?",
      answer:
        "A review that runs before readers can buy the product locally wastes the coverage. We confirm release dates, UAE prices and stockists first and time the outreach to match.",
    },
    {
      question: "Can you support an app launch as well as hardware?",
      answer:
        "Yes. For an app, the equivalent of a review sample is early access plus a task a reviewer can follow from start to finish, such as setting up an account or completing one purchase.",
    },
  ],
  "b2b-pr": [
    {
      question: "What does B2B PR in Dubai involve?",
      answer:
        "Placing a supplier’s expertise in front of business buyers through its customers’ experience. We interview technical specialists and sales teams, then turn an implementation or a procurement decision into a story for the relevant trade press.",
    },
    {
      question: "How much does B2B PR cost in Dubai?",
      answer:
        "Cost follows the number of customer stories, how many trade titles are targeted and how much interviewing and approval time each project needs. One well-documented customer story is a reasonable first scope, and more can be added once it has run.",
    },
    {
      question: "How do I choose a B2B PR agency in Dubai?",
      answer:
        "Ask how they get customers to speak, which trade titles they pitch and how they handle confidentiality. Media Mantra Consultancy FZCO, based in Business Bay, starts from the questions buyers keep asking your technical and sales teams.",
    },
    {
      question: "How long does a B2B customer story take to produce?",
      answer:
        "The slow part is usually customer approval, not writing. Starting with an outline the customer has approved, and an implementation lead who is free for an interview, shortens it.",
    },
    {
      question: "How do you get customers to take part?",
      answer:
        "We ask early, explain what will be said and agree what can be shared before anything is written. A customer-approved project outline makes the conversation easier for everyone.",
    },
    {
      question: "What if our best case studies are confidential?",
      answer:
        "That is common. We agree with the customer which details can be shared, then build the account around the original problem, the implementation and what changed for the people using it.",
    },
    {
      question: "Is B2B PR the same as thought leadership?",
      answer:
        "They overlap. Thought leadership puts a named expert’s views in the trade press, while B2B PR also covers customer stories, project results and announcements. A good plan usually uses both.",
    },
    {
      question: "How is a B2B campaign measured?",
      answer:
        "By coverage in the trade titles buyers read and the quality of the enquiries that follow. Where a project result is quoted, we ask for its baseline and measurement period so the number holds up.",
    },
  ],
  "global-international-pr": [
    {
      question: "What is global and international PR in Dubai?",
      answer:
        "Adapting an announcement made elsewhere so it makes sense to readers in the UAE and the region. We add local names, dates and examples, and brief editors on what the news means here for customers, jobs and investment.",
    },
    {
      question: "How much does international PR cost in Dubai?",
      answer:
        "Cost depends on how many markets are involved, how many languages need native review and how much local research each market needs. Each extra market adds work, because timing, spokespeople and details change, so we scope market by market.",
    },
    {
      question: "How do I choose an international PR agency in Dubai?",
      answer:
        "Choose one with a native reviewer for each language, real contacts with regional editors and a plan for each market’s timing. Media Mantra Consultancy FZCO works from Business Bay across Arabic- and English-language media in the UAE and GCC.",
    },
    {
      question: "How far ahead should we plan a regional launch?",
      answer:
        "Plan once market-by-market dates and local partners are confirmed, with time for native-language review in each market. A late change of date in one market affects the others, so confirm timing first.",
    },
    {
      question: "Can you support a market entry into the UAE?",
      answer:
        "Yes. We establish the core announcement with your central team, ask local spokespeople and editors what their readers will want to know, then adapt the brief, language and timing for the market.",
    },
    {
      question: "Do you simply translate our press releases?",
      answer:
        "No, we adapt them. A native speaker reviews the Arabic and English copy before outreach, because a literal translation can miss the meaning of an expression or title.",
    },
    {
      question: "What do you need from head office?",
      answer:
        "Market-by-market launch dates, approved local partner names and roles, and a native-language reviewer for each priority market. Without those, the announcement stays generic.",
    },
    {
      question: "Can you handle several countries at once?",
      answer:
        "We work across the UAE, Saudi Arabia, Qatar and the wider GCC from our Dubai office. Each market gets its own timing and spokesperson, so the story fits local readers.",
    },
  ],
  "retail-pr": [
    {
      question: "What does retail PR in Dubai include?",
      answer:
        "Store opening previews, buyer interviews, product edits and seasonal campaign outreach. Each outlet gets a detail specific to that store or neighbourhood, so editors have a reason to visit beyond the opening announcement.",
    },
    {
      question: "How much does retail PR cost in Dubai?",
      answer:
        "Fees depend on how many stores or collections are involved, whether there are opening events and how long the campaign runs through the retail calendar. A single opening and a seasonal programme are quoted separately.",
    },
    {
      question: "How do I choose a retail PR agency in Dubai?",
      answer:
        "Ask whether they will visit the store, check stock with the floor team and give editors a detail particular to the location. That is how Media Mantra Consultancy FZCO, from its Business Bay office, plans retail openings.",
    },
    {
      question: "When should PR start for a store opening?",
      answer:
        "Before invitations go out, once the address, hours and first stock selection are confirmed. Openings and promotions cluster around the same dates, so earlier outreach gives editors more room to plan a visit.",
    },
    {
      question: "How far ahead should we plan a store opening?",
      answer:
        "Early enough to fit the retail calendar, because openings and promotions cluster around the same dates. We plan around it and visit the store with your operations team before invitations go out.",
    },
    {
      question: "What do editors need before a store preview?",
      answer:
        "The confirmed address and opening hours, a stock-checked selection with prices, and access to the buyer or store manager. We check availability with the floor team before sharing a shopping guide.",
    },
    {
      question: "Can you promote a collection as well as a store?",
      answer:
        "Yes. A buyer’s edit of three products chosen for a location, with an explanation of how local shoppers influenced it, works well for a collection launch.",
    },
    {
      question: "What if stock or opening hours change?",
      answer:
        "We keep checking with the floor team and send editors a practical update, so a story does not send shoppers to a shelf that has moved on.",
    },
  ],
  "fashion-pr": [
    {
      question: "What does fashion PR in Dubai include?",
      answer:
        "Lookbooks with accurate credits, sample loans around editorial shoots, designer interviews and confirmed stockists. We review the collection with the designer first, so the story starts from the clothes.",
    },
    {
      question: "How much does fashion PR cost in Dubai?",
      answer:
        "Cost depends on the size of the collection, how many sample loans and designer interviews are needed and whether a lookbook has to be produced. A capsule drop and a full season are different pieces of work.",
    },
    {
      question: "How do I choose a fashion PR agency in Dubai?",
      answer:
        "Look at how they manage samples, credits and loan dates, and whether they spend time with the designer before pitching. Media Mantra Consultancy FZCO in Business Bay prepares lookbooks with accurate credits and schedules loans around editorial shoots.",
    },
    {
      question: "How early should a label start fashion PR before a launch?",
      answer:
        "Earlier than most expect, because editors may need garments months before they reach shops. Having the lookbook, credits and sample sizes ready before editorial shoots matters more than a date at the release.",
    },
    {
      question: "How do sample loans work?",
      answer:
        "We keep a dated sample schedule and give each stylist a reference sheet with the look, price, stockist and credit. That tracks where every piece is between shoots and when it has to come back.",
    },
    {
      question: "Can you help a new designer with little press history?",
      answer:
        "Yes. A designer’s own process is often the strongest material, for example tracing one piece from sketch to fitting and showing the changes made after the first sample.",
    },
    {
      question: "When should a label send garments to editors?",
      answer:
        "An editor may need a garment months before it reaches shops, so we plan around editorial shoots and launch dates. Prices and stockists are confirmed first, so a feature can point readers to the piece.",
    },
    {
      question: "Do you work with stylists as well as editors?",
      answer:
        "Yes. Stylists need sample sizes, image credits and reliable loan dates to plan a feature, so we prepare those alongside the lookbook.",
    },
  ],
  "sports-athlete-pr": [
    {
      question: "What does sports and athlete PR in Dubai involve?",
      answer:
        "Profiles, match previews, interviews and community appearances planned around an athlete’s training and recovery. Each has its own brief, agreed with the athlete and their team.",
    },
    {
      question: "How much does sports PR cost in Dubai?",
      answer:
        "Cost depends on how many athletes or teams are involved, how many events fall in the competition calendar and how much access management is needed. A season-long programme is priced differently from a single fixture.",
    },
    {
      question: "How do I choose a sports PR agency in Dubai?",
      answer:
        "Look for one that respects training and recovery, agrees access in advance and can speak to both sports desks and community media. Media Mantra Consultancy FZCO plans athlete press calendars from its Business Bay office around competition dates.",
    },
    {
      question: "How far ahead should sports PR be planned?",
      answer:
        "Around the competition calendar, working backwards from fixtures and recovery periods. Access windows are agreed before the season gets busy, so interviews do not clash with preparation.",
    },
    {
      question: "How do you manage media access to an athlete?",
      answer:
        "Access windows are agreed in advance, along with what the athlete is comfortable discussing, photography access and sponsor restrictions. One person on the team is named to pass on changes quickly.",
    },
    {
      question: "What happens if an athlete is injured or the schedule changes?",
      answer:
        "The interview moves. Reporters often want access when an athlete needs to focus or recover, so we plan around the competition calendar and tell editors promptly if something shifts.",
    },
    {
      question: "Can you promote a club or an event, not only an athlete?",
      answer:
        "Yes. A conversation at a training session with the coach, or a community appearance that shows supporters a side of the sport they rarely see, works for teams and events too.",
    },
    {
      question: "Do you work with sponsors?",
      answer:
        "We take sponsor restrictions into account when arranging photography and interviews, and we brief sponsors on the coverage that is planned.",
    },
  ],
  "artist-entertainment-pr": [
    {
      question: "What does artist and entertainment PR in Dubai cover?",
      answer:
        "Premieres, releases, exhibitions and performances. We listen to or view the work with the artist, agree what they want to discuss and prepare press materials that credit the collaborators.",
    },
    {
      question: "How much does entertainment PR cost in Dubai?",
      answer:
        "Fees depend on how many releases or performances are planned, how much rights clearance is involved and how many previews and interviews sit around each. We scope it after hearing what the artist wants to share.",
    },
    {
      question: "How do I choose an entertainment PR agency in Dubai?",
      answer:
        "Ask how they handle rights, embargoes and credits, and whether they will experience the work before pitching it. At Media Mantra Consultancy FZCO, the first step is to view or listen to the work with the artist.",
    },
    {
      question: "When should PR begin before a premiere or release?",
      answer:
        "Once the release date, embargo times and cleared excerpts are fixed. Previews and critic conversations need lead time, and rights clearance can take longer than expected.",
    },
    {
      question: "How do you handle embargoes and release dates?",
      answer:
        "Release times and embargoes are communicated clearly to editors, and the artist’s availability is set out in advance, so previews and interviews land when the work can be published.",
    },
    {
      question: "Can you arrange critic previews?",
      answer:
        "Yes. Introducing a critic to the artist and one collaborator before a premiere, with a cleared excerpt to refer to, keeps the conversation on the work itself.",
    },
    {
      question: "Who clears images and excerpts?",
      answer:
        "We clear them with rights holders before anything goes to editors, and every collaborator is credited.",
    },
    {
      question: "Do you promote ticket and venue details?",
      answer:
        "Audiences need dates, venues, ticket details and access arrangements, so those go into every press pack alongside the story.",
    },
  ],
  "luxury-lifestyle-pr": [
    {
      question: "What does luxury and lifestyle PR in Dubai involve?",
      answer:
        "Telling the story of the makers, materials and traditions behind a brand. We spend time with designers and craftspeople, document their techniques and match the story with editors who cover that specialism.",
    },
    {
      question: "How much does luxury PR cost in Dubai?",
      answer:
        "Cost depends on how much workshop documentation, photography and preview hosting is needed and how many pieces or collections are covered. Verifying provenance takes time, and that is reflected in the scope.",
    },
    {
      question: "How do I choose a luxury PR agency in Dubai?",
      answer:
        "Check that they verify provenance, document the making process and can bring editors to the maker. Media Mantra Consultancy FZCO spends time with designers and craftspeople before it writes anything.",
    },
    {
      question: "How long does it take to prepare a luxury brand story?",
      answer:
        "Documentation sets the pace: visiting the workshop, photographing the making process and verifying provenance. We start there, before any editor is contacted.",
    },
    {
      question: "How do you back up claims about provenance?",
      answer:
        "We verify them. Material and provenance notes are gathered first and the making process is photographed, so claims about rarity or heritage rest on detail an editor can check.",
    },
    {
      question: "Can editors see the work in person?",
      answer:
        "Where it can be arranged, yes: workshop access, archival material or a small preview where an editor handles the piece and asks the maker about one detail.",
    },
    {
      question: "Is luxury PR only for new launches?",
      answer:
        "No. Heritage and craft stories stay useful long after a launch, because they explain why a piece looks and feels the way it does.",
    },
    {
      question: "What do you need from the brand?",
      answer:
        "Material and provenance notes, a maker or archivist available to speak, and credited detail images, plus any preview arrangements.",
    },
  ],
  "hospitality-pr": [
    {
      question: "What does hospitality PR in Dubai include?",
      answer:
        "Press visits, chef and host introductions, menu launches and opening announcements for hotels, restaurants and travel experiences, built around what a guest can actually book.",
    },
    {
      question: "How much does hospitality PR cost in Dubai?",
      answer:
        "Cost depends on how many properties or venues are covered, how many press visits are hosted and whether the plan is a single opening, a menu launch or a year-round programme.",
    },
    {
      question: "How do I choose a hospitality PR agency in Dubai?",
      answer:
        "Look for one that visits the property, meets the chef or host and confirms bookable details with operations. From Business Bay, Media Mantra Consultancy FZCO plans media visits around what a guest can actually book.",
    },
    {
      question: "When should hospitality PR start before an opening?",
      answer:
        "As soon as bookable dates, rates and a first menu are confirmed. Previews can happen while a property is still preparing to open, so editors are updated again before their stories run.",
    },
    {
      question: "How do you plan a press visit?",
      answer:
        "We walk the property with the team, meet the chef or host and plan the visit around an experience a guest can book, such as a morning with the chef and the supplier behind a seasonal dish.",
    },
    {
      question: "What if the property is not fully open yet?",
      answer:
        "We confirm bookable experiences with operations first, then send editors a practical update on dates, menus and reservations before their story runs.",
    },
    {
      question: "What information do editors need?",
      answer:
        "Bookable dates, rates and inclusions, a current menu or guest itinerary, and access to the host, chef or local partner.",
    },
    {
      question: "Do you work with both hotels and restaurants?",
      answer:
        "Yes, as well as wider travel experiences. Each one starts with the people who host it.",
    },
  ],
  "real-estate-pr": [
    {
      question: "What does real estate PR in Dubai include?",
      answer:
        "Explaining what a development brings to its neighbourhood and how construction is progressing. We interview project leads and architects and plan coverage around milestones such as a partnership, a construction update or handover.",
    },
    {
      question: "How much does real estate PR cost in Dubai?",
      answer:
        "Cost depends on how many developments are covered, how many milestones are planned, such as launch, construction updates and handover, and how many site visits are hosted for editors.",
    },
    {
      question: "How do I choose a real estate PR agency in Dubai?",
      answer:
        "Ask how they label renderings, confirm milestones with the project team and arrange site visits. Media Mantra Consultancy FZCO has real estate case studies, including work for Dubai developers, that you can read before you decide.",
    },
    {
      question: "How early should PR start on a new development?",
      answer:
        "From the first confirmed milestone, such as a partnership or construction start. Coverage works best when a dated plan and dated photography exist from the beginning, so each later update has something to compare against.",
    },
    {
      question: "How do you present renderings honestly?",
      answer:
        "Visualisations are labelled clearly and the status of each milestone is confirmed with the project team, so readers know which features already exist and which are still planned.",
    },
    {
      question: "Can editors visit the site?",
      answer:
        "Yes. We arrange guided visits with the architect or project lead and use dated photography to document progress, comparing a dated plan with what is visible on the ground.",
    },
    {
      question: "What do you need for a handover announcement?",
      answer:
        "A dated construction or handover update, a site plan with renders identified, and access to the architect or project lead.",
    },
    {
      question: "Do you have real estate case studies?",
      answer:
        "Yes. Our case studies page includes work for Centurion Properties and BNW Developments, along with a real estate sector portfolio.",
    },
  ],
  "travel-technology-pr": [
    {
      question: "What does travel technology PR in Dubai involve?",
      answer:
        "Showing travellers how a booking, visa or trip-planning service helps them. We trace the user journey with the product team, find the step that causes confusion and offer travel editors a walkthrough or a spokesperson.",
    },
    {
      question: "How much does travel technology PR cost in Dubai?",
      answer:
        "Cost depends on how many product features need explaining, how much fact-checking against authorities is required and how many travel editors are briefed. Time-sensitive guidance needs regular updates, which we include in the scope.",
    },
    {
      question: "How do I choose a travel technology PR agency in Dubai?",
      answer:
        "Choose one that checks requirements against the relevant authority, dates its guidance and is clear about what a platform can and cannot promise. Media Mantra Consultancy FZCO, from Business Bay, traces the user journey with the product team first.",
    },
    {
      question: "How quickly can PR respond when travel rules change?",
      answer:
        "Quickly if the guidance is already dated and sourced. A specialist and a list of authoritative sources mean editors can be updated promptly when a requirement changes.",
    },
    {
      question: "How do you keep travel guidance accurate?",
      answer:
        "Time-sensitive information is dated and checked against the relevant authority, and we explain which steps the platform handles and which decisions belong to the authorities.",
    },
    {
      question: "Can PR suggest a visa will be approved?",
      answer:
        "No. Travellers may mistake help with an application for a guarantee of approval, so the message states what the service does and who decides.",
    },
    {
      question: "What do travel editors need from a platform?",
      answer:
        "A sample itinerary and product walkthrough, dated sources for travel requirements and a specialist for practical questions.",
    },
    {
      question: "Do you have a travel technology case study?",
      answer:
        "Yes. See our Atlys UAE travel technology PR case study on the case studies page.",
    },
  ],
  "education-pr": [
    {
      question: "What does education PR in Dubai include?",
      answer:
        "Stories about enrolment, teaching and graduate experiences for schools, universities and training providers, tailored to family, education and business publications.",
    },
    {
      question: "How much does education PR cost in Dubai?",
      answer:
        "Cost depends on how many programmes, campuses or intakes are covered, how many learner stories need consent and which publications are targeted. We scope it once we know the intake dates.",
    },
    {
      question: "How do I choose an education PR agency in Dubai?",
      answer:
        "Look for one that confirms accreditation details, asks learners for permission and tailors stories for families, educators and employers. From its Business Bay base, Media Mantra Consultancy FZCO supports schools, universities and training providers.",
    },
    {
      question: "When should education PR start before an intake?",
      answer:
        "Before enrolment opens, so sample lessons, timetables and accreditation details are ready when families start asking. Learner permissions take time to collect, so ask early.",
    },
    {
      question: "How do you feature learners in coverage?",
      answer:
        "Only with their permission. We seek consent before featuring a learner’s experience and confirm the qualification they are working towards.",
    },
    {
      question: "How do you explain an accreditation?",
      answer:
        "We confirm the awarding body and programme details and say plainly what the accreditation covers, because families are often unsure.",
    },
    {
      question: "Can you show what a course is really like?",
      answer:
        "Yes. A sample lesson, a weekly timetable or an assessed project gives families and employers something concrete to look at.",
    },
    {
      question: "Which publications do education stories go to?",
      answer:
        "Family, education and business titles, each given the detail that matters to its readers.",
    },
  ],
  "healthcare-pr": [
    {
      question: "What does healthcare PR in Dubai include?",
      answer:
        "Launch announcements, expert interviews and responses to media enquiries for hospitals, clinics and health technology teams, prepared with clinical and communications staff.",
    },
    {
      question: "How much does healthcare PR cost in Dubai?",
      answer:
        "Cost depends on how many services or launches are covered, how many rounds of clinical sign-off the material goes through and how much spokesperson preparation is needed.",
    },
    {
      question: "How do I choose a healthcare PR agency in Dubai?",
      answer:
        "Look for one that agrees who approves claims before starting, handles patient consent properly and prepares clinical spokespeople. The Media Mantra Consultancy FZCO team works with clinical and communications teams on launches and enquiries.",
    },
    {
      question: "How long does healthcare PR take to approve?",
      answer:
        "Clinical review sets the pace. We agree who reviews claims at the start and prepare answers in advance, so approvals do not hold up a launch.",
    },
    {
      question: "Who approves public claims?",
      answer:
        "We agree who reviews them before work starts. The clinical team signs off each claim and the evidence behind it before anything is published.",
    },
    {
      question: "Can you feature patient stories?",
      answer:
        "Only with documented consent for each patient story or image, and only after the clinical team has reviewed how it will be used.",
    },
    {
      question: "How do you prepare for difficult media questions?",
      answer:
        "A service announcement can raise questions about eligibility, access and outcomes. We prepare answers to the likely questions in advance and brief a named clinical spokesperson.",
    },
    {
      question: "What do you need before a service launch?",
      answer:
        "Confirmed service scope, locations and launch dates, sources for public claims and an approved clinical spokesperson.",
    },
  ],
};

export const faqJsonLd = (slug: string) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: (sectorFaqs[slug] ?? []).map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
});
