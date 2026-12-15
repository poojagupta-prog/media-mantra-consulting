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
  hero?: { image: string; alt: string; position: string };
  description: string;
  tags: string;
  caseStudySector?: (typeof portfolioSectors)[number];
};

export const sectors: Sector[] = [
  {
    title: "Tech PR for Startups",
    slug: "tech-pr-for-startups",
    audiences: [
      {
        name: "Early customers",
        question:
          "Can I use it today? A short demo that follows one task from start to finish gives a prospective user something to judge.",
      },
      {
        name: "Investors and potential hires",
        question:
          "Why this team? The founder’s experience, a clear market problem and evidence from early users help explain the opportunity.",
      },
    ],
    pitch:
      "Invite a reporter to watch a founder and an early customer tackle the same task. The moment the customer takes over the demo often reveals what makes the product worth covering.",
    briefing: [
      "A working demo or a walkthrough recording",
      "A customer who can speak on the record",
      "Confirmed launch dates and markets",
    ],
    overview:
      "We help founders introduce their product to early customers, investors and hires.",
    approach:
      "We sit down with the founders, try the product and ask early users what changed for them. Those conversations shape the launch announcement, demo and founder interviews.",
    challenge:
      "A product can be genuinely new and still sound familiar in a pitch. Early teams also have little public evidence to draw on.",
    resolution:
      "We choose one problem the team can demonstrate, ask a customer for permission to tell their story and give reporters access to the people who built the solution.",
    label: "Ideas into impact",
    image: "photo-1522071820081-009f0129c71c",
    alt: "Startup team collaborating in a creative office",
    description:
      "For a startup launching in Dubai, the first customer often has a story worth telling. We ask what they were trying to do, how they managed before and what changed when they tried the product. We use their experience to plan a demo for tech reporters and help the founder explain the decisions behind it. Prospective users get to see the product at work, while investors and potential hires get to know the team building it.",
    tags: "Founder stories / Launches / Innovation",
  },
  {
    title: "Financial PR",
    slug: "financial-pr",
    audiences: [
      {
        name: "Customers and small businesses",
        question:
          "What will this cost me? A worked example of a transfer or payment makes charges, conditions and timing easier to understand.",
      },
      {
        name: "Business editors and investors",
        question:
          "What changed in the business? They need the reporting period, the definition behind a figure and a spokesperson who can discuss it.",
      },
    ],
    pitch:
      "Follow one payment from initiation to settlement. A product specialist can explain where the fees arise, who carries out each check and when the customer sees the money.",
    briefing: [
      "Approved figures with reporting periods",
      "A product example including its fees and conditions",
      "A spokesperson and a compliance contact",
    ],
    overview:
      "We help banks, fintechs and investment firms explain what financial decisions mean for customers and investors.",
    approach:
      "We work with product, communications and compliance teams to agree on the facts. Then we prepare spokespeople for the different questions a business editor and a customer might ask.",
    challenge:
      "A term that makes sense to an analyst can confuse a customer. A small change in wording can also alter what a statement appears to promise.",
    resolution:
      "We test explanations against everyday examples, keep the qualifications beside each claim and agree on approved wording before an interview or announcement.",
    label: "Confidence through clarity",
    image: "photo-1486406146926-c627a92ad1ab",
    alt: "Glass towers rising in a financial district",
    description:
      "A customer sending money overseas wants to know how much will arrive and when. A business editor covering the same service may want to know how fees affect the company’s revenue. We work with product and compliance teams to answer both questions, using a worked example for customers and figures from the relevant reporting period for editors. We also prepare spokespeople to explain the assumptions behind those numbers in an interview.",
    tags: "Fintech / Corporate reputation / Trust",
  },
  {
    title: "Consumer Tech Publicity",
    slug: "consumer-tech-publicity",
    audiences: [
      {
        name: "Shoppers",
        question:
          "How will this fit into my day? A real use case, the local price and a place to try the device make a launch useful.",
      },
      {
        name: "Reviewers and retail editors",
        question:
          "What can I test for myself? Access to a production sample and a clear account of how a feature works help a reviewer design a fair trial.",
      },
    ],
    pitch:
      "Give a reviewer a pair of headphones for a normal commute. A walk through the controls, battery settings and local availability gives the editor a concrete starting point for an independent test.",
    briefing: [
      "A review sample and its software version",
      "Confirmed UAE prices and stockists",
      "An engineer or product lead for follow-up questions",
    ],
    overview:
      "We show shoppers how a device or app fits into everyday life.",
    approach:
      "We use the product, identify a feature worth testing and build a reviewer brief around that experience. We coordinate samples, interviews and availability with the launch team.",
    challenge:
      "Specifications alone give editors little to test, and a review can appear before readers can buy the product locally.",
    resolution:
      "We set up hands-on trials and confirm pricing, release dates and stockists for the market. Reviewers get practical context and readers know where to find the product.",
    caseStudySector: "Consumer Technology PR",
    label: "Innovation meets everyday life",
    image: "photo-1511707171634-5f897ff02aa9",
    alt: "Smartphone displaying apps on a wooden surface",
    description:
      "A pair of headphones can sound impressive on paper. A reviewer who wears them on a busy commute can describe whether the controls are easy to find and how much traffic noise gets through. We build launches around everyday tests like these, arrange review samples and put editors in touch with the people who designed the product. We also confirm UAE prices and stockists so readers know where they can try it themselves.",
    tags: "Product launches / Reviews / Digital life",
  },
  {
    title: "B2B PR",
    slug: "b2b-pr",
    audiences: [
      {
        name: "Procurement teams",
        question:
          "How would this work in our organisation? The people, time and systems an implementation required are often more useful than a list of features.",
      },
      {
        name: "Trade editors and practitioners",
        question:
          "What can a peer learn from the project? An engineer or operations lead can describe a decision that another business might face.",
      },
    ],
    pitch:
      "Bring a supplier and customer into the same interview. Ask them to reconstruct a difficult implementation decision and share what each team would do differently next time.",
    briefing: [
      "A customer-approved project outline",
      "An implementation lead available for interview",
      "A result with its baseline and measurement period",
    ],
    overview:
      "We help business buyers understand a supplier’s expertise through the experience of its customers.",
    approach:
      "We interview technical specialists and sales teams about the questions buyers keep asking. With customer approval, we turn an implementation or a procurement decision into a story for the relevant trade press.",
    challenge:
      "The strongest examples often sit behind a confidentiality agreement. Technical detail can also bury the business reason for a purchase.",
    resolution:
      "We agree what can be shared with the customer and build the account around the original problem, the implementation and what changed for the people using it.",
    label: "Expertise that opens doors",
    image: "photo-1497366811353-6870744d04b2",
    alt: "Modern workplace with collaborative meeting spaces",
    description:
      "Before choosing a supplier, a buying team may want to hear from someone who has already made the switch. We bring the customer and the technical lead together to talk through the decision, the work it took and the result they can document. With the customer’s approval, we develop that account for trade publications and give the specialists involved a chance to answer questions from others in the industry.",
    tags: "Thought leadership / Trade media / Authority",
  },
  {
    title: "Global & International PR",
    slug: "global-international-pr",
    audiences: [
      {
        name: "Local customers and partners",
        question:
          "What is available here, and who can help me? Local contacts, service details and a market-specific timetable answer the first practical questions.",
      },
      {
        name: "Regional business media",
        question:
          "Why enter this market now? A local executive or partner can explain the decision in the context of customers, jobs and investment.",
      },
    ],
    pitch:
      "Pair the person leading the expansion with the partner operating locally. A joint briefing can explain the first service on offer, who it serves and what customers can expect on opening day.",
    briefing: [
      "Market-by-market launch dates",
      "Approved local partner names and roles",
      "A native-language reviewer for each priority market",
    ],
    overview:
      "We make international announcements relevant to the people in each market they reach.",
    approach:
      "We establish the core announcement with the central team, then ask local spokespeople and editors what their readers will want to know. We adapt the brief, language and timing for each market.",
    challenge:
      "A global announcement may arrive with little local evidence. Literal translations can also miss the meaning of an expression or title.",
    resolution:
      "We add locally verified details such as availability, partners and hiring plans, and have a native speaker review the final copy before outreach.",
    label: "Stories without borders",
    image: "photo-1512453979798-5ea266f8880c",
    alt: "Dubai skyline and its distinctive modern architecture",
    description:
      "An expansion announcement from head office can leave local readers with basic questions. When does the service open here? Who will run it? We work with regional teams and partners to put names, dates and local examples behind the announcement. A native speaker reviews the wording before we brief editors, so each market hears a consistent account of the business and gets the details its readers need.",
    tags: "Market entry / Local insight / Global stories",
  },
  {
    title: "Retail PR",
    slug: "retail-pr",
    audiences: [
      {
        name: "Local shoppers",
        question:
          "Is the visit worth the trip? Directions, opening times, price points and what is actually in store make a preview actionable.",
      },
      {
        name: "Shopping and neighbourhood editors",
        question:
          "What makes this location distinctive? A local collaboration or service gives the editor a reason to visit beyond the opening announcement.",
      },
    ],
    pitch:
      "Walk a neighbourhood editor through the store before opening. Ask the buyer to choose three products selected for that location and explain how local shoppers influenced the edit.",
    briefing: [
      "The confirmed address and opening hours",
      "A stock-checked selection with prices",
      "Access to the buyer or store manager",
    ],
    overview:
      "We give local shoppers a reason to visit a store or discover a collection.",
    approach:
      "We plan around the retail calendar and visit the store with the operations team. A preview, local interview or product edit gives each outlet a specific way into the story.",
    challenge:
      "Openings and seasonal promotions cluster around the same dates. Stock levels and opening hours can change even after invitations go out.",
    resolution:
      "We find a detail particular to that store or neighbourhood and check availability with the floor team before sharing a shopping guide or arranging a visit.",
    label: "From discovery to desire",
    image: "photo-1441986300917-64674bd600d8",
    alt: "Clothing displayed in a contemporary retail store",
    description:
      "A buyer who chose the range for a new shop can often explain why it belongs in that neighbourhood. We bring shopping editors in to meet the buyer, see the pieces and hear how local tastes shaped the selection. For openings and seasonal campaigns, we check prices, stock and opening hours with the floor team so shoppers can plan a visit around something they actually want to see.",
    tags: "Store openings / Brand experiences / Campaigns",
  },
  {
    title: "Fashion PR",
    slug: "fashion-pr",
    audiences: [
      {
        name: "Stylists and fashion editors",
        question:
          "Which looks can we shoot, and when? Sample sizes, image credits and reliable loan dates let a stylist plan an editorial feature.",
      },
      {
        name: "Buyers and customers",
        question:
          "What distinguishes this collection? Fabric, fit, finishing and the designer’s references help a reader understand a piece before seeing it in person.",
      },
    ],
    pitch:
      "Choose one piece and trace it from sketch to fitting. Invite the designer to show the pattern, fabric and changes made after the first sample so an editor can tell the story of its construction.",
    briefing: [
      "A credited lookbook and sample sizes",
      "Sample loan dates and return contacts",
      "Confirmed prices and collection stockists",
    ],
    overview:
      "We bring designers and their collections to the attention of editors, stylists and buyers.",
    approach:
      "We review the collection with the designer, prepare a lookbook with accurate credits and arrange sample loans around editorial shoots and launch dates.",
    challenge:
      "An editor may need a garment months before it reaches shops. Samples also have to move between shoots without losing track of sizing, credits or availability.",
    resolution:
      "We maintain a dated sample schedule and give each stylist a reference sheet with the look, price, stockist and credit. Short designer interviews add context for the finished feature.",
    label: "Style with a point of view",
    image: "photo-1483985988355-763728e1935b",
    alt: "Fashion shoppers exploring clothing collections",
    description:
      "The cut of a sleeve or the weight of a fabric can tell an editor where a collection began. We spend time with the designer to find those details and give stylists the lookbook, credits and sample dates they need to plan a shoot. Around the release, we arrange interviews and confirm which pieces will reach stockists, so readers can find a look they remember from a feature.",
    tags: "Collections / Designer stories / Culture",
  },
  {
    title: "Sports & Athlete PR",
    slug: "sports-athlete-pr",
    audiences: [
      {
        name: "Fans and grassroots clubs",
        question:
          "What goes into a performance? Training routines and community connections give supporters a way into the athlete’s life between competitions.",
      },
      {
        name: "Sports desks and partners",
        question:
          "When and how can the athlete speak? Competition calendars, accreditation and agreed access help everyone plan around preparation and recovery.",
      },
    ],
    pitch:
      "Arrange a conversation at a training session with the athlete and coach. A single drill can open up a story about technique, preparation and what the team is working on before its next event.",
    briefing: [
      "A competition and training schedule",
      "Interview windows agreed with the athlete",
      "Photography access and sponsor restrictions",
    ],
    overview:
      "We connect athletes and teams with fans through stories from training, competition and community life.",
    approach:
      "We build a press calendar around competition and recovery, then agree interview subjects with the athlete and their team. Match previews, profiles and local appearances each have their own brief.",
    challenge:
      "Reporters often want access when an athlete needs to focus or recover. An injury or schedule change can make a planned interview inappropriate.",
    resolution:
      "We agree access windows in advance, confirm what the athlete is comfortable discussing and designate someone on the team to communicate changes promptly.",
    label: "Beyond the final whistle",
    image: "photo-1461896836934-ffe607ba8211",
    alt: "Athletes competing on an outdoor running track",
    description:
      "Fans see the result on match day. A conversation with a coach about one training drill can show them the weeks of preparation behind it. We arrange profiles, previews and community appearances around the athlete’s training and recovery schedule. Before a reporter arrives, we agree on access with the team and on interview topics with the athlete, giving both room for a candid conversation about the sport.",
    tags: "Athlete profiles / Events / Fan connection",
  },
  {
    title: "Artist & Entertainment PR",
    slug: "artist-entertainment-pr",
    audiences: [
      {
        name: "Arts editors and programmers",
        question:
          "What is distinctive about the work? A cleared excerpt and access to a collaborator can reveal a creative choice worth exploring.",
      },
      {
        name: "Audiences and fans",
        question:
          "Where can I experience it? Release dates, venues, ticket details and access arrangements make discovery easier to act on.",
      },
    ],
    pitch:
      "Introduce a critic to the artist and one collaborator before a premiere. Have them discuss the choices behind a single scene, track or work, supported by a cleared excerpt the critic can reference.",
    briefing: [
      "A release or performance schedule",
      "Cleared images or excerpts with credits",
      "The artist’s availability and embargo times",
    ],
    overview:
      "We help audiences discover new work through the artists and collaborators who made it.",
    approach:
      "We listen to or view the work with the artist, agree what they want to discuss and prepare press materials that credit the collaborators. We time previews and interviews around the release.",
    challenge:
      "Embargoes, rights and tour schedules can limit what editors can publish and when. A personal profile can also move away from the work the artist wants to share.",
    resolution:
      "We clear excerpts and images with rights holders, communicate release times clearly and give interviewers specific creative decisions to explore with the artist.",
    label: "Talent in the spotlight",
    image: "photo-1470229722913-7c0e2dbbafd3",
    alt: "Live concert crowd beneath colourful stage lights",
    description:
      "For a premiere, a release or an exhibition, we start by asking the artist which part of the work they would like people to look at or listen to closely. It might be a scene shaped in rehearsal or a track that changed when another musician joined. We arrange conversations around those choices, clear material for editors to share and make sure audiences know when and where they can experience the finished work.",
    tags: "Releases / Talent stories / Live experiences",
  },
  {
    title: "Luxury & Lifestyle PR",
    slug: "luxury-lifestyle-pr",
    audiences: [
      {
        name: "Collectors and clients",
        question:
          "Where does this piece come from? Materials, makers and provenance give a buyer a way to assess the detail and work involved.",
      },
      {
        name: "Design and lifestyle editors",
        question:
          "What can I see up close? Workshop access, archival material or time with a craftsperson help an editor tell a specific design story.",
      },
    ],
    pitch:
      "Take an editor into the workshop to follow one material through a finishing technique. Let the maker explain why it takes that approach and how to recognise the detail in the finished piece.",
    briefing: [
      "Material and provenance notes",
      "A maker or archivist available to speak",
      "Credited detail images and preview arrangements",
    ],
    overview:
      "We tell the stories of the makers, materials and traditions behind luxury brands.",
    approach:
      "We spend time with designers and craftspeople, document the materials and techniques they use, and match the story with editors who cover that specialism.",
    challenge:
      "Claims about rarity or heritage can sound interchangeable. Some of the most interesting details are difficult to see in a finished piece.",
    resolution:
      "We verify provenance, photograph the making process and arrange small previews where an editor can handle the piece and ask the maker about a particular detail.",
    label: "Distinctive by design",
    image: "photo-1611652022419-a9419f74343d",
    alt: "Gold jewellery arranged on a neutral background",
    description:
      "A collector looking at a finished piece may never see the handwork inside a setting or the stages it took to achieve a particular finish. We arrange time with the maker so a design editor can examine the piece and ask about those decisions. Workshop photographs, archive material and verified details about where the materials came from give the editor a way to share that experience with readers.",
    tags: "Craftsmanship / Heritage / Brand desire",
  },
  {
    title: "Hospitality PR",
    slug: "hospitality-pr",
    audiences: [
      {
        name: "Guests and diners",
        question:
          "What can I book, and what is included? Accurate rates, menus, opening times and accessibility details help someone plan a visit.",
      },
      {
        name: "Travel and dining editors",
        question:
          "What makes the experience specific to this place? A conversation with a chef, host or local supplier gives a visit its editorial focus.",
      },
    ],
    pitch:
      "Arrange a morning with the chef and a supplier behind a seasonal dish. Follow the ingredient into service and give the writer the dates and reservation details for the menu guests can book.",
    briefing: [
      "Bookable dates, rates and inclusions",
      "A current menu or guest itinerary",
      "Access to the host, chef or local partner",
    ],
    overview:
      "We help guests discover hotels, restaurants and travel experiences through the people who host them.",
    approach:
      "We walk the property with the team, meet the chef or host and plan media visits around the experience a guest can actually book.",
    challenge:
      "A preview may take place while a property is still preparing to open. Amenities, menus and service hours can change between a press visit and publication.",
    resolution:
      "We confirm bookable experiences with operations, share current photography and send editors a practical update on dates, menus and reservations before their story runs.",
    label: "Places people talk about",
    image: "photo-1571896349842-33c89424de2d",
    alt: "Resort swimming pool surrounded by palm trees",
    description:
      "A chef talking through the day’s delivery can tell a dining writer a great deal about a restaurant and its neighbourhood. At a hotel, a host might introduce a local guide who shapes a guest’s stay. We build press visits around those encounters and confirm the practical details with the people taking reservations, from the dates a menu is served to what is included in an overnight rate.",
    tags: "Hotels / Dining / Destinations",
  },
  {
    title: "Real Estate PR",
    slug: "real-estate-pr",
    audiences: [
      {
        name: "Buyers and residents",
        question:
          "What will daily life here look like? A site plan, transport links and the status of amenities put a development in neighbourhood context.",
      },
      {
        name: "Property and business editors",
        question:
          "Which milestone can be verified? A named project lead, dated images and a clear construction update give a reporter a basis for a story.",
      },
    ],
    pitch:
      "Walk the site with the project architect. Compare a dated plan with what is visible on the ground and discuss one design decision that will affect how residents use a shared space.",
    briefing: [
      "A dated construction or handover update",
      "A site plan with renders identified",
      "Access to the architect or project lead",
    ],
    overview:
      "We explain what a development will bring to its neighbourhood and how construction is progressing.",
    approach:
      "We interview project leads and architects, review the development timeline and plan coverage around milestones such as a partnership, construction update or handover.",
    challenge:
      "Many launches look similar on paper, and renderings can leave readers unsure which features already exist and which are still planned.",
    resolution:
      "We label visualisations clearly, confirm the status of each milestone with the project team and use site photography or a guided visit to document progress.",
    caseStudySector: "Real Estate PR",
    label: "An address. A bigger story.",
    image: "photo-1600596542815-ffad4c1539a9",
    alt: "Contemporary residence with landscaped gardens and a pool",
    description:
      "For someone considering a home in Dubai, the route from the front door to public transport can matter as much as the floor plan. We work with architects and project teams to explain how residents will use a development and which amenities are ready today. Site visits, dated photographs and clearly labelled renderings help property editors cover each milestone and give buyers and investors a reliable picture of progress.",
    tags: "Developments / Architecture / Communities",
  },
  {
    title: "Travel Technology PR",
    slug: "travel-technology-pr",
    audiences: [
      {
        name: "Travellers",
        question:
          "Can this help with my itinerary? A worked journey shows the documents, timing and choices a traveller encounters along the way.",
      },
      {
        name: "Travel desks and service journalists",
        question:
          "Which parts of the guidance can readers rely on today? Dated sources and a specialist who can explain exceptions help editors check the advice.",
      },
    ],
    pitch:
      "Trace a sample trip through the planning tool. Mark the points where a traveller needs a document, an appointment or a decision from an authority and show how the service supports each step.",
    briefing: [
      "A sample itinerary and product walkthrough",
      "Dated sources for travel requirements",
      "A specialist available for practical questions",
    ],
    overview:
      "We show travellers how digital services can help them plan, book and manage a trip.",
    approach:
      "We trace the user journey with the product team, identify the step that causes confusion and offer travel editors a walkthrough or a spokesperson who can explain it.",
    challenge:
      "Travel requirements and availability can change quickly. Travellers may also mistake help with an application for a guarantee of approval.",
    resolution:
      "We date time-sensitive information, check details against the relevant authority and explain which steps the platform handles and which decisions belong to the authorities.",
    caseStudySector: "Travel Technology PR",
    label: "Making travel simpler",
    image: "photo-1436491865332-7a61a109cc05",
    alt: "View from an aeroplane window above the clouds",
    description:
      "A traveller using a booking or visa platform needs to know what to do next, especially when a journey involves several stops. We walk travel editors through a sample itinerary with the product team, showing where someone can check a requirement, prepare documents or track an application. We date the guidance and identify who makes each decision, so readers understand what help the service can provide along the way.",
    tags: "Travel technology / Product awareness / Media relations",
  },
  {
    title: "Education PR",
    slug: "education-pr",
    audiences: [
      {
        name: "Learners and families",
        question:
          "What would a week of study look like? A sample timetable, lesson and conversation with an educator make a programme easier to picture.",
      },
      {
        name: "Employers and education editors",
        question:
          "What can a learner do after the programme? A project, assessment or workplace example gives substance to a discussion of skills.",
      },
    ],
    pitch:
      "Invite an editor to follow one assignment from the lesson brief through to feedback. With permission, a learner and teacher can explain what was assessed and how the work developed.",
    briefing: [
      "An example lesson or programme timetable",
      "Verified qualification and accreditation details",
      "Consent for learner interviews or classroom images",
    ],
    overview:
      "We help education providers show learners, families and employers what a programme offers.",
    approach:
      "We speak with educators and learners, review course information and prepare stories around enrolment, teaching or graduate experiences. We tailor the detail to family, education and business publications.",
    challenge:
      "Course titles alone say little about the classroom experience. Families may also be unsure what an accreditation covers or how a flexible programme fits their schedule.",
    resolution:
      "We confirm the awarding body and programme details, share a sample lesson or timetable and seek permission before featuring a learner’s experience.",
    caseStudySector: "Education PR",
    label: "Reaching learners and employers",
    image: "/images/sectors/education-pr.webp",
    alt: "A journalist and camera operator interview a graduate at a university commencement",
    description:
      "Someone fitting a course around work may want to see a weekly timetable. An employer may want to see what a learner can do with the skills they have practised. We work with schools, universities and training providers to answer those questions through sample lessons, assessed projects and interviews with educators. With learners’ permission, we include their experience and explain which qualification they are working towards.",
    tags: "Education / Professional training / Workforce skills",
  },
  {
    title: "Healthcare PR",
    slug: "healthcare-pr",
    audiences: [
      {
        name: "Patients and families",
        question:
          "Who is this service for, and how can I access it? Clear details about locations, appointments and what to expect help people plan their next step.",
      },
      {
        name: "Healthcare journalists and industry partners",
        question:
          "What has changed, and who will it affect? Verified figures and access to a clinical or operational lead give the announcement context.",
      },
    ],
    pitch:
      "For a new clinic or service in Dubai, offer a briefing with the clinical lead on who it serves, how referrals work and where it fits into the local care pathway.",
    briefing: [
      "Confirmed service scope, locations and launch dates",
      "Sources for public claims and an approved clinical spokesperson",
      "Documented consent for any patient stories or images",
    ],
    overview:
      "We help hospitals, clinics and health technology teams in the UAE explain their services and share news with the people it affects.",
    approach:
      "We work with clinical and communications teams to prepare launch announcements, expert interviews and responses to media enquiries. We agree on who reviews public claims and tailor the material to each audience.",
    challenge:
      "A service announcement can raise questions about eligibility, access and outcomes. Readers need practical answers, and clinical teams need time to review the details.",
    resolution:
      "We confirm the service details, prepare answers to likely questions and agree on the evidence and approvals needed before publication.",
    label: "Clear communication about care",
    image: "/images/gallery/1780553189692.jpeg",
    alt: "Group receiving a health and wellness award on stage",
    hero: {
      image: "/images/sectors/healthcare-pr.webp",
      alt: "A doctor speaking into a journalist’s microphone in a Dubai hospital",
      position: "62% 15%",
    },
    description:
      "A new clinic opening, an expanded hospital service or a health technology launch each brings different questions. We speak with the people delivering the service and use their answers to shape media briefings, interviews and public announcements. Patients can find out how to access the service, while journalists have a named expert and verified details to draw on.",
    tags: "Healthcare / Service launches / Media relations",
  },
];

export const photo = (image: string, width = 900) =>
  image.startsWith("/")
    ? image
    : `https://images.unsplash.com/${image}?auto=format&fit=crop&w=${width}&q=85`;
