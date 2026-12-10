import type { portfolioSectors } from "@/components/CaseStudies/case-studies-data";

export type Sector = {
  slug: string;
  overview: string;
  audiences: { name: string; question: string }[];
  pitch: string;
  briefing: string[];
  approach: string;
  challenge: string;
  resolution: string;
  title: string;
  label: string;
  image: string;
  alt: string;
  description: string;
  tags: string;
  caseStudySector?: (typeof portfolioSectors)[number];
};

export const sectors: Sector[] = [
  {
    title: "Tech PR for Startups",
    slug: "tech-pr-for-startups",
    audiences: [
      { name: "Early customers", question: "Can I use it today? A short demo that follows one task from start to finish gives a prospective user something to judge." },
      { name: "Investors and potential hires", question: "Why this team? The founder’s experience, a clear market problem and evidence from early users help explain the opportunity." },
    ],
    pitch: "Invite a reporter to watch a founder and an early customer tackle the same task. The moment the customer takes over the demo often reveals what makes the product worth covering.",
    briefing: ["A working demo or a walkthrough recording", "A customer who can speak on the record", "Confirmed launch dates and markets"],
    overview: "Startup PR introduces a young company to the people who could become its first customers, investors or hires. A founder’s account of the problem that led to the product is often where that story starts.",
    approach: "We sit down with the founders, try the product and ask early users what changed for them. Those conversations shape the launch announcement, demo and founder interviews.",
    challenge: "A product can be genuinely new and still sound familiar in a pitch. Early teams also have little public evidence to draw on.",
    resolution: "We choose one problem the team can demonstrate, ask a customer for permission to tell their story and give reporters access to the people who built the solution.",
    label: "Ideas into impact",
    image: "photo-1522071820081-009f0129c71c",
    alt: "Startup team collaborating in a creative office",
    description:
      "Great idea, small megaphone? We fix that. We help founders explain what they've built in plain language, earn credibility from the right media, and get noticed by investors, customers and talent in Dubai's crowded tech scene.",
    tags: "Founder stories / Launches / Innovation",
  },
  {
    title: "Financial PR",
    slug: "financial-pr",
    audiences: [
      { name: "Customers and small businesses", question: "What will this cost me? A worked example of a transfer or payment makes charges, conditions and timing easier to understand." },
      { name: "Business editors and investors", question: "What changed in the business? They need the reporting period, the definition behind a figure and a spokesperson who can discuss it." },
    ],
    pitch: "Follow one payment from initiation to settlement. A product specialist can explain where the fees arise, who carries out each check and when the customer sees the money.",
    briefing: ["Approved figures with reporting periods", "A product example including its fees and conditions", "A spokesperson and a compliance contact"],
    overview: "Financial PR helps banks, fintech companies and investment businesses explain how they handle money, manage risk and serve customers. Its audiences range from first-time account holders to institutional investors.",
    approach: "We work with product, communications and compliance teams to agree on the facts. Then we prepare spokespeople for the different questions a business editor and a customer might ask.",
    challenge: "A term that makes sense to an analyst can confuse a customer. A small change in wording can also alter what a statement appears to promise.",
    resolution: "We test explanations against everyday examples, keep the qualifications beside each claim and agree on approved wording before an interview or announcement.",
    label: "Confidence through clarity",
    image: "photo-1486406146926-c627a92ad1ab",
    alt: "Glass towers rising in a financial district",
    description:
      "Money is serious, but your message shouldn't sound like a spreadsheet. We turn complex financial stories into clear, credible narratives and build trust through considered messaging, expert perspectives and reputation-led communications that investors actually remember.",
    tags: "Fintech / Corporate reputation / Trust",
  },
  {
    title: "Consumer Tech Publicity",
    slug: "consumer-tech-publicity",
    audiences: [
      { name: "Shoppers", question: "How will this fit into my day? A real use case, the local price and a place to try the device make a launch useful." },
      { name: "Reviewers and retail editors", question: "What can I test for myself? Access to a production sample and a clear account of how a feature works help a reviewer design a fair trial." },
    ],
    pitch: "Give a reviewer a pair of headphones for a normal commute. A walk through the controls, battery settings and local availability gives the editor a concrete starting point for an independent test.",
    briefing: ["A review sample and its software version", "Confirmed UAE prices and stockists", "An engineer or product lead for follow-up questions"],
    overview: "Consumer technology publicity helps people understand how a device, app or accessory fits into daily life. Reviews, product demonstrations and retail announcements all help customers decide whether to try it.",
    approach: "We use the product, identify a feature worth testing and build a reviewer brief around that experience. We coordinate samples, interviews and availability with the launch team.",
    challenge: "Specifications alone give editors little to test, and a review can appear before readers can buy the product locally.",
    resolution: "We set up hands-on trials and confirm pricing, release dates and stockists for the market. Reviewers get practical context and readers know where to find the product.",
    caseStudySector: "Consumer Technology PR",
    label: "Innovation meets everyday life",
    image: "photo-1511707171634-5f897ff02aa9",
    alt: "Smartphone displaying apps on a wooden surface",
    description:
      "Nobody buys specs, they buy what a gadget does for their day. We bring the human benefit into focus and connect products to people through launches, reviews and digital experiences that make everyday life feel smarter.",
    tags: "Product launches / Reviews / Digital life",
  },
  {
    title: "B2B PR",
    slug: "b2b-pr",
    audiences: [
      { name: "Procurement teams", question: "How would this work in our organisation? The people, time and systems an implementation required are often more useful than a list of features." },
      { name: "Trade editors and practitioners", question: "What can a peer learn from the project? An engineer or operations lead can describe a decision that another business might face." },
    ],
    pitch: "Bring a supplier and customer into the same interview. Ask them to reconstruct a difficult implementation decision and share what each team would do differently next time.",
    briefing: ["A customer-approved project outline", "An implementation lead available for interview", "A result with its baseline and measurement period"],
    overview: "Business-to-business PR helps companies explain their expertise to people who buy products or services for an organisation. Trade publications, customer stories and expert commentary reach different members of that buying team.",
    approach: "We interview technical specialists and sales teams about the questions buyers keep asking. With customer approval, we turn an implementation or a procurement decision into a story for the relevant trade press.",
    challenge: "The strongest examples often sit behind a confidentiality agreement. Technical detail can also bury the business reason for a purchase.",
    resolution: "We agree what can be shared with the customer and build the account around the original problem, the implementation and what changed for the people using it.",
    label: "Expertise that opens doors",
    image: "photo-1497366811353-6870744d04b2",
    alt: "Modern workplace with collaborative meeting spaces",
    description:
      "Complex doesn't have to mean boring. We translate technical know-how into stories that decision-makers trust, building your authority through thought leadership and trade media that reach the people who actually sign the contracts.",
    tags: "Thought leadership / Trade media / Authority",
  },
  {
    title: "Global & International PR",
    slug: "global-international-pr",
    audiences: [
      { name: "Local customers and partners", question: "What is available here, and who can help me? Local contacts, service details and a market-specific timetable answer the first practical questions." },
      { name: "Regional business media", question: "Why enter this market now? A local executive or partner can explain the decision in the context of customers, jobs and investment." },
    ],
    pitch: "Pair the person leading the expansion with the partner operating locally. A joint briefing can explain the first service on offer, who it serves and what customers can expect on opening day.",
    briefing: ["Market-by-market launch dates", "Approved local partner names and roles", "A native-language reviewer for each priority market"],
    overview: "International PR coordinates a company’s communications across markets. Each local audience needs to understand what a market entry, partnership or expansion means for the people and businesses already there.",
    approach: "We establish the core announcement with the central team, then ask local spokespeople and editors what their readers will want to know. We adapt the brief, language and timing for each market.",
    challenge: "A global announcement may arrive with little local evidence. Literal translations can also miss the meaning of an expression or title.",
    resolution: "We add locally verified details such as availability, partners and hiring plans, and have a native speaker review the final copy before outreach.",
    label: "Stories without borders",
    image: "photo-1512453979798-5ea266f8880c",
    alt: "Dubai skyline and its distinctive modern architecture",
    description:
      "Going global is easy to say and hard to do well. We pair international ambition with local understanding, shaping one consistent brand story that still respects the culture, context and conversations of every market you enter.",
    tags: "Market entry / Local insight / Global stories",
  },
  {
    title: "Retail PR",
    slug: "retail-pr",
    audiences: [
      { name: "Local shoppers", question: "Is the visit worth the trip? Directions, opening times, price points and what is actually in store make a preview actionable." },
      { name: "Shopping and neighbourhood editors", question: "What makes this location distinctive? A local collaboration or service gives the editor a reason to visit beyond the opening announcement." },
    ],
    pitch: "Walk a neighbourhood editor through the store before opening. Ask the buyer to choose three products selected for that location and explain how local shoppers influenced the edit.",
    briefing: ["The confirmed address and opening hours", "A stock-checked selection with prices", "Access to the buyer or store manager"],
    overview: "Retail PR gives shoppers a reason to visit a store, explore a collection or try a new service. It connects practical information about what is on sale with the people and places behind the shopping experience.",
    approach: "We plan around the retail calendar and visit the store with the operations team. A preview, local interview or product edit gives each outlet a specific way into the story.",
    challenge: "Openings and seasonal promotions cluster around the same dates. Stock levels and opening hours can change even after invitations go out.",
    resolution: "We find a detail particular to that store or neighbourhood and check availability with the floor team before sharing a shopping guide or arranging a visit.",
    label: "From discovery to desire",
    image: "photo-1441986300917-64674bd600d8",
    alt: "Clothing displayed in a contemporary retail store",
    description:
      "Footfall follows buzz. We make your brand part of the shopping conversation, giving store openings, seasonal collections and customer experiences the kind of buzz that gets people through the door and keeps them coming back.",
    tags: "Store openings / Brand experiences / Campaigns",
  },
  {
    title: "Fashion PR",
    slug: "fashion-pr",
    audiences: [
      { name: "Stylists and fashion editors", question: "Which looks can we shoot, and when? Sample sizes, image credits and reliable loan dates let a stylist plan an editorial feature." },
      { name: "Buyers and customers", question: "What distinguishes this collection? Fabric, fit, finishing and the designer’s references help a reader understand a piece before seeing it in person." },
    ],
    pitch: "Choose one piece and trace it from sketch to fitting. Invite the designer to show the pattern, fabric and changes made after the first sample so an editor can tell the story of its construction.",
    briefing: ["A credited lookbook and sample sizes", "Sample loan dates and return contacts", "Confirmed prices and collection stockists"],
    overview: "Fashion PR brings a collection, designer or label into editorial coverage. It helps stylists, buyers and customers understand the materials, references and decisions behind the clothes.",
    approach: "We review the collection with the designer, prepare a lookbook with accurate credits and arrange sample loans around editorial shoots and launch dates.",
    challenge: "An editor may need a garment months before it reaches shops. Samples also have to move between shoots without losing track of sizing, credits or availability.",
    resolution: "We maintain a dated sample schedule and give each stylist a reference sheet with the look, price, stockist and credit. Short designer interviews add context for the finished feature.",
    label: "Style with a point of view",
    image: "photo-1483985988355-763728e1935b",
    alt: "Fashion shoppers exploring clothing collections",
    description:
      "Fashion moves fast and forgets faster. We give designers and labels a distinctive voice, then connect them with the editors, creators and communities who decide what's worth wearing and what shapes the culture.",
    tags: "Collections / Designer stories / Culture",
  },
  {
    title: "Sports & Athlete PR",
    slug: "sports-athlete-pr",
    audiences: [
      { name: "Fans and grassroots clubs", question: "What goes into a performance? Training routines and community connections give supporters a way into the athlete’s life between competitions." },
      { name: "Sports desks and partners", question: "When and how can the athlete speak? Competition calendars, accreditation and agreed access help everyone plan around preparation and recovery." },
    ],
    pitch: "Arrange a conversation at a training session with the athlete and coach. A single drill can open up a story about technique, preparation and what the team is working on before its next event.",
    briefing: ["A competition and training schedule", "Interview windows agreed with the athlete", "Photography access and sponsor restrictions"],
    overview: "Sports PR connects athletes, teams and sporting organisations with fans, sponsors and the media. Training, coaching and community work can all be part of an athlete’s public story.",
    approach: "We build a press calendar around competition and recovery, then agree interview subjects with the athlete and their team. Match previews, profiles and local appearances each have their own brief.",
    challenge: "Reporters often want access when an athlete needs to focus or recover. An injury or schedule change can make a planned interview inappropriate.",
    resolution: "We agree access windows in advance, confirm what the athlete is comfortable discussing and designate someone on the team to communicate changes promptly.",
    label: "Beyond the final whistle",
    image: "photo-1461896836934-ffe607ba8211",
    alt: "Athletes competing on an outdoor running track",
    description:
      "The score is only half the story. We tell what happens behind the performance, building meaningful profiles for athletes and teams, and helping sporting brands form lasting connections with fans long after the match ends.",
    tags: "Athlete profiles / Events / Fan connection",
  },
  {
    title: "Artist & Entertainment PR",
    slug: "artist-entertainment-pr",
    audiences: [
      { name: "Arts editors and programmers", question: "What is distinctive about the work? A cleared excerpt and access to a collaborator can reveal a creative choice worth exploring." },
      { name: "Audiences and fans", question: "Where can I experience it? Release dates, venues, ticket details and access arrangements make discovery easier to act on." },
    ],
    pitch: "Introduce a critic to the artist and one collaborator before a premiere. Have them discuss the choices behind a single scene, track or work, supported by a cleared excerpt the critic can reference.",
    briefing: ["A release or performance schedule", "Cleared images or excerpts with credits", "The artist’s availability and embargo times"],
    overview: "Entertainment PR helps audiences discover creative work through the people who made it. A release, performance or exhibition gives editors a moment to explore an artist’s craft.",
    approach: "We listen to or view the work with the artist, agree what they want to discuss and prepare press materials that credit the collaborators. We time previews and interviews around the release.",
    challenge: "Embargoes, rights and tour schedules can limit what editors can publish and when. A personal profile can also move away from the work the artist wants to share.",
    resolution: "We clear excerpts and images with rights holders, communicate release times clearly and give interviewers specific creative decisions to explore with the artist.",
    label: "Talent in the spotlight",
    image: "photo-1470229722913-7c0e2dbbafd3",
    alt: "Live concert crowd beneath colourful stage lights",
    description:
      "Talent deserves an audience. We give creative work the attention it earns, shaping publicity around the artist, the craft and the personality behind it, from a first release to a defining moment on stage.",
    tags: "Releases / Talent stories / Live experiences",
  },
  {
    title: "Luxury & Lifestyle PR",
    slug: "luxury-lifestyle-pr",
    audiences: [
      { name: "Collectors and clients", question: "Where does this piece come from? Materials, makers and provenance give a buyer a way to assess the detail and work involved." },
      { name: "Design and lifestyle editors", question: "What can I see up close? Workshop access, archival material or time with a craftsperson help an editor tell a specific design story." },
    ],
    pitch: "Take an editor into the workshop to follow one material through a finishing technique. Let the maker explain why it takes that approach and how to recognise the detail in the finished piece.",
    briefing: ["Material and provenance notes", "A maker or archivist available to speak", "Credited detail images and preview arrangements"],
    overview: "Luxury and lifestyle PR introduces audiences to the craft, provenance and people behind a product or experience. An encounter with a maker can explain a piece in ways a catalogue description cannot.",
    approach: "We spend time with designers and craftspeople, document the materials and techniques they use, and match the story with editors who cover that specialism.",
    challenge: "Claims about rarity or heritage can sound interchangeable. Some of the most interesting details are difficult to see in a finished piece.",
    resolution: "We verify provenance, photograph the making process and arrange small previews where an editor can handle the piece and ask the maker about a particular detail.",
    label: "Distinctive by design",
    image: "photo-1611652022419-a9419f74343d",
    alt: "Gold jewellery arranged on a neutral background",
    description:
      "Luxury never shouts, it lingers. We communicate the details that make a brand exceptional, shaping thoughtful stories around craftsmanship, heritage and the art of living well for audiences who notice everything.",
    tags: "Craftsmanship / Heritage / Brand desire",
  },
  {
    title: "Hospitality PR",
    slug: "hospitality-pr",
    audiences: [
      { name: "Guests and diners", question: "What can I book, and what is included? Accurate rates, menus, opening times and accessibility details help someone plan a visit." },
      { name: "Travel and dining editors", question: "What makes the experience specific to this place? A conversation with a chef, host or local supplier gives a visit its editorial focus." },
    ],
    pitch: "Arrange a morning with the chef and a supplier behind a seasonal dish. Follow the ingredient into service and give the writer the dates and reservation details for the menu guests can book.",
    briefing: ["Bookable dates, rates and inclusions", "A current menu or guest itinerary", "Access to the host, chef or local partner"],
    overview: "Hospitality PR helps guests discover hotels, restaurants and experiences. It shows what a visit feels like, who looks after the guest and what connects a property to its surroundings.",
    approach: "We walk the property with the team, meet the chef or host and plan media visits around the experience a guest can actually book.",
    challenge: "A preview may take place while a property is still preparing to open. Amenities, menus and service hours can change between a press visit and publication.",
    resolution: "We confirm bookable experiences with operations, share current photography and send editors a practical update on dates, menus and reservations before their story runs.",
    label: "Places people talk about",
    image: "photo-1571896349842-33c89424de2d",
    alt: "Resort swimming pool surrounded by palm trees",
    description:
      "A great stay deserves a great story. We turn hotels, restaurants and travel experiences into places worth sharing, bringing them to life through the people, the flavours and the little moments that guests remember.",
    tags: "Hotels / Dining / Destinations",
  },
  {
    title: "Real Estate PR",
    slug: "real-estate-pr",
    audiences: [
      { name: "Buyers and residents", question: "What will daily life here look like? A site plan, transport links and the status of amenities put a development in neighbourhood context." },
      { name: "Property and business editors", question: "Which milestone can be verified? A named project lead, dated images and a clear construction update give a reporter a basis for a story." },
    ],
    pitch: "Walk the site with the project architect. Compare a dated plan with what is visible on the ground and discuss one design decision that will affect how residents use a shared space.",
    briefing: ["A dated construction or handover update", "A site plan with renders identified", "Access to the architect or project lead"],
    overview: "Real estate PR explains the plans and progress behind a development. Buyers, residents, investors and industry partners each need a clear picture of what is being built and how it fits into the neighbourhood.",
    approach: "We interview project leads and architects, review the development timeline and plan coverage around milestones such as a partnership, construction update or handover.",
    challenge: "Many launches look similar on paper, and renderings can leave readers unsure which features already exist and which are still planned.",
    resolution: "We label visualisations clearly, confirm the status of each milestone with the project team and use site photography or a guided visit to document progress.",
    caseStudySector: "Real Estate PR",
    label: "An address. A bigger story.",
    image: "photo-1600596542815-ffad4c1539a9",
    alt: "Contemporary residence with landscaped gardens and a pool",
    description:
      "Buyers don't just choose buildings, they choose a life. We tell the story behind developments, design and communities, showing what makes a place matter and why investors and residents should care about it in Dubai.",
    tags: "Developments / Architecture / Communities",
  },
  {
    title: "Travel Technology PR",
    slug: "travel-technology-pr",
    audiences: [
      { name: "Travellers", question: "Can this help with my itinerary? A worked journey shows the documents, timing and choices a traveller encounters along the way." },
      { name: "Travel desks and service journalists", question: "Which parts of the guidance can readers rely on today? Dated sources and a specialist who can explain exceptions help editors check the advice." },
    ],
    pitch: "Trace a sample trip through the planning tool. Mark the points where a traveller needs a document, an appointment or a decision from an authority and show how the service supports each step.",
    briefing: ["A sample itinerary and product walkthrough", "Dated sources for travel requirements", "A specialist available for practical questions"],
    overview: "Travel technology PR explains the digital services people use to plan, book and manage a journey. A traveller’s question about a route, document or application is often the starting point.",
    approach: "We trace the user journey with the product team, identify the step that causes confusion and offer travel editors a walkthrough or a spokesperson who can explain it.",
    challenge: "Travel requirements and availability can change quickly. Travellers may also mistake help with an application for a guarantee of approval.",
    resolution: "We date time-sensitive information, check details against the relevant authority and explain which steps the platform handles and which decisions belong to the authorities.",
    caseStudySector: "Travel Technology PR",
    label: "Making travel simpler",
    image: "photo-1436491865332-7a61a109cc05",
    alt: "View from an aeroplane window above the clouds",
    description:
      "We help travel technology brands show how their products solve practical problems for travellers, from planning a trip to navigating visa requirements.",
    tags: "Travel technology / Product awareness / Media relations",
  },
  {
    title: "Education PR",
    slug: "education-pr",
    audiences: [
      { name: "Learners and families", question: "What would a week of study look like? A sample timetable, lesson and conversation with an educator make a programme easier to picture." },
      { name: "Employers and education editors", question: "What can a learner do after the programme? A project, assessment or workplace example gives substance to a discussion of skills." },
    ],
    pitch: "Invite an editor to follow one assignment from the lesson brief through to feedback. With permission, a learner and teacher can explain what was assessed and how the work developed.",
    briefing: ["An example lesson or programme timetable", "Verified qualification and accreditation details", "Consent for learner interviews or classroom images"],
    overview: "Education PR helps schools, universities and training providers explain what learners can study, how teaching works and where a qualification can lead. Families and employers often ask different questions about the same programme.",
    approach: "We speak with educators and learners, review course information and prepare stories around enrolment, teaching or graduate experiences. We tailor the detail to family, education and business publications.",
    challenge: "Course titles alone say little about the classroom experience. Families may also be unsure what an accreditation covers or how a flexible programme fits their schedule.",
    resolution: "We confirm the awarding body and programme details, share a sample lesson or timetable and seek permission before featuring a learner’s experience.",
    caseStudySector: "Education PR",
    label: "Reaching learners and employers",
    image: "/images/sectors/education-pr.webp",
    alt: "A journalist and camera operator interview a graduate at a university commencement",
    description:
      "We help education and training providers reach learners, employers and industry partners with stories about professional skills and flexible study.",
    tags: "Education / Professional training / Workforce skills",
  },
];

export const photo = (image: string, width = 900) =>
  image.startsWith("/")
    ? image
    : `https://images.unsplash.com/${image}?auto=format&fit=crop&w=${width}&q=85`;
