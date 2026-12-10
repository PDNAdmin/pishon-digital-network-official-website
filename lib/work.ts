/**
 * CASE STUDIES. Real client work only. Never invent results, quotes or client names.
 * Every line below was taken from the live site (text and screenshots), or from the client.
 * Optional fields (place, problem, results, quote, timeline) are simply not shown until we
 * have the real thing. `placeholder: true` shows a visible "Sample" tag; `concept: true`
 * marks a site built for a studio that isn't a real client.
 *
 * Covers are industry / feeling photos, not screenshots, with the client's logo laid over
 * in white (components/work/CoverArt.tsx). Screenshots of the live site are `screens` and
 * `tour[].shot`. Files go in /public/images/work/<slug>/.
 */

export type Service = "website" | "assistant";

/** The client's logo, shown in white over the cover photo. */
export type CaseLogo = {
  mark?: string; // image in /public (any colour: it's turned white), or "precious" for the drawn mark
  markMax?: number; // px cap for small source files, so they never look blurry
  aspect?: number; // width / height, for wide logos (default 1)
  word?: string; // wordmark text
  sub?: string; // small line under the wordmark
  style?: "display" | "tracked" | "bricolage"; // how the wordmark is set
};

/** One stop on the walk through the site: a section of it, what it does, and a screenshot. */
export type TourStop = { title: string; body: string; shot?: string; alt?: string };

/** The site's own design system, read from the live pages. */
export type CaseDesign = {
  colors: { hex: string; name: string }[];
  fonts: { name: string; use: string }[];
  notes: string[];
};

export type CaseStudy = {
  slug: string;
  client: string; // business name, as the client is happy to be named
  industry: string; // e.g. "Real estate"
  place?: string; // e.g. "Lekki, Lagos"
  services: Service[];
  /** Industry / feeling photo (not a screenshot of their site). Without one, a dark branded cover is used. */
  cover?: string;
  coverPosition?: string; // focal point for cropping, e.g. "50% 30%" (keeps faces in frame)
  coverAlt: string;
  logo: CaseLogo;
  headline: string; // what it is / the outcome, in plain words (no invented results)
  summary?: string; // what the business is, who the site is for, what it has to do
  audience?: string; // who the site speaks to
  pages?: string; // how the site is laid out
  screens?: { desktop: string; mobile: string }; // first screen of the live site
  tour?: TourStop[]; // the site, section by section
  actions?: string[]; // what a visitor can actually do on it
  design?: CaseDesign;
  problem?: string; // what was going wrong, in the owner's words (from the client)
  built: string[]; // what we actually built
  results?: { figure: string; label: string }[]; // REAL numbers only
  quote?: { text: string; name: string; role: string };
  before?: string; // before/after screenshots (websites)
  after?: string;
  liveUrl?: string;
  videoUrl?: string;
  timeline?: string; // e.g. "3 weeks"
  placeholder?: boolean;
  concept?: boolean;
};

const shots = (slug: string) => ({ desktop: `/images/work/${slug}/screen-desktop.webp`, mobile: `/images/work/${slug}/screen-mobile.webp` });
const shot = (slug: string, n: number) => `/images/work/${slug}/screen-${n}.webp`;

// TODO [CONFIRM]: each client's OK to be named here; results, quotes and timelines when we have them.
export const CASES: CaseStudy[] = [
  {
    slug: "victorias-wellness",
    client: "Victoria’s Wellness",
    industry: "Health non-profit",
    place: "Lagos, Ogun & Osun",
    services: ["website"],
    cover: "/images/work/victorias-wellness/cover.webp",
    coverPosition: "50% 28%",
    coverAlt: "Smiling women in colourful African prints",
    logo: { mark: "/images/work/victorias-wellness/logo.png", word: "Victoria’s Wellness", sub: "Initiative for Women and Girls", style: "display" },
    headline: "A warm, trustworthy home online for a women’s and girls’ health charity: get help, volunteer or donate.",
    summary:
      "Victoria’s Wellness Initiative for Women and Girls is a Nigerian non-profit working for “the health, dignity and wellbeing of women and girls, everywhere.” One site has to do several jobs at once: explain the work, let a woman or girl ask for help privately, and give volunteers, partners and donors a clear way in.",
    audience: "Women and girls who need support, plus volunteers, partners and donors",
    pages: "One long page (About, Programmes, Impact, Get involved, Contact), with privacy and terms pages",
    screens: shots("victorias-wellness"),
    tour: [
      {
        title: "What we do",
        body: "Seven programmes, from health education and women’s screening to vaccination, malaria prevention, mental wellbeing, girls’ health and telehealth. Each one says who it is for and whether it is running now or delivered with partners.",
        shot: shot("victorias-wellness", 1),
        alt: "The programmes section of the Victoria’s Wellness site",
      },
      {
        title: "Where care is hardest to find",
        body: "A route line through the seven communities reached so far in Lagos, Ogun and Osun: Idata Town, Folu (Ibeju-Lekki), Epe, Eleko, Odo-Gbolu, Oke-Ogbo (Ile-Ife) and Modakeke. It ends on “Next, your community?” with a button to bring the team in.",
        shot: shot("victorias-wellness", 2),
        alt: "The list of communities the charity has reached",
      },
      {
        title: "You don’t have to work it out alone",
        body: "A short, private support request: a first name, a phone or email, how to be contacted (WhatsApp, call or email), the kind of help needed and an age group. It asks people not to write medical details in the form, and sits beside a WhatsApp link and a care line.",
        shot: shot("victorias-wellness", 3),
        alt: "The private support request form",
      },
      {
        title: "Impact, and life on the ground",
        body: "The charity’s own figures on a dark green panel (2,500+ women, 4,800+ girls, 900+ treated nets), a 20-second captioned film that plays without sound, a gallery of 14 captioned outreach photos that open full size, and 8 common questions answered.",
      },
    ],
    actions: [
      "Ask for support privately, through the form, WhatsApp or the care line",
      "Volunteer or partner, choosing a role in the form",
      "Give, and see how a gift is used",
      "Bring an outreach to their own community",
      "Join the newsletter or send a message",
    ],
    design: {
      colors: [
        { hex: "#1B2B24", name: "Deep green" },
        { hex: "#1F5A45", name: "Green" },
        { hex: "#FAF6EE", name: "Cream" },
        { hex: "#D9A93F", name: "Gold" },
        { hex: "#F0CFD6", name: "Blush" },
        { hex: "#B04A66", name: "Rose" },
      ],
      fonts: [
        { name: "Plus Jakarta Sans", use: "Headings" },
        { name: "Atkinson Hyperlegible", use: "Body text, made to be easy to read" },
      ],
      notes: ["An arched photo in the hero and fine botanical line drawings", "A dark green panel for the numbers", "Gold for giving, green for getting support"],
    },
    built: [
      "Seven programmes, each with who it’s for and whether it’s running now",
      "A private support request, with WhatsApp and a care line beside it",
      "Volunteer, partner and donate paths",
      "The communities they’ve reached, and their impact in numbers",
      "A captioned film, an outreach gallery and answers to common questions",
    ],
    liveUrl: "https://www.victoriaswellness.org/",
  },
  {
    slug: "marivo-games",
    client: "MARIVO Games",
    industry: "Games & entertainment",
    services: ["website"],
    cover: "/images/work/marivo-games/cover.webp",
    coverPosition: "50% 30%",
    coverAlt: "A joyful Nigerian couple embracing in traditional wedding attire",
    logo: { mark: "/images/work/marivo-games/logo-white.svg", aspect: 2.54 },
    headline: "A lively website for a Nigerian wedding board game, from the introduction to the honeymoon.",
    summary:
      "MARIVO is a Nigerian wedding board game for 2 to 5 players aged 14 and up. A game takes 30 to 45 minutes and runs from the first family introduction to the honeymoon, with game money to plan and pay for the wedding. The site has to sell the game and teach it at the same time.",
    audience: "Couples, bridal showers, bachelor parties and families looking for a game night",
    pages: "One page (About, How to win, How to play, In the box, Questions, Word meanings, Contact), plus a rulebook PDF and a how-to-play video",
    screens: shots("marivo-games"),
    tour: [
      {
        title: "How do you win?",
        body: "Five Knot Key cards: spouse, ring, venue, officiant and holy book. Visitors tap each card to collect it while a counter goes from 0 to 5, so they learn the goal of the game by playing it.",
        shot: shot("marivo-games", 1),
        alt: "The tap-to-collect Knot Key cards",
      },
      {
        title: "How to play",
        body: "Eight setup and play steps to tap or swipe through, house rules under “Good to know”, a checklist before you play, the 8-page rulebook to download and a video that covers every rule in under 5 minutes. “In the box” lists the board, 450 money notes, 40 cards, 10 game pieces and 2 dice.",
      },
      {
        title: "What do the words mean?",
        body: "Some spaces on the board use Yoruba, Igbo and Hausa words. A searchable glossary explains 21 of them, from Aso-Ebi and Omugwo to Zenche and Ranka dede, each tagged with its language.",
        shot: shot("marivo-games", 2),
        alt: "The searchable glossary of Yoruba, Igbo and Hausa words",
      },
      {
        title: "Talk to us",
        body: "The contact form is written as a letter: “Dear MARIVO, my name is…”. Visitors pick a reason (order the game, a custom version, ask a question or something else) beside the email, phone, address and Instagram.",
        shot: shot("marivo-games", 3),
        alt: "The contact form written as a letter",
      },
    ],
    actions: ["Buy the game, through the “Buy now” checkout", "Download the rulebook or watch how to play", "Search the meaning of a word on the board", "Order, ask a question or request a custom version"],
    design: {
      colors: [
        { hex: "#352665", name: "Purple" },
        { hex: "#FFCE3A", name: "Yellow" },
        { hex: "#000012", name: "Ink" },
        { hex: "#D63E43", name: "Red" },
        { hex: "#EA5297", name: "Pink" },
        { hex: "#00B6ED", name: "Blue" },
        { hex: "#75B94E", name: "Green" },
      ],
      fonts: [
        { name: "Anton", use: "Tall headings in capitals" },
        { name: "Quicksand", use: "Body text and buttons" },
      ],
      notes: ["The board itself in 3D in the hero, with cards and dice floating around it", "Sections take their colours from the board", "Interactive, so the rules are learnt by doing"],
    },
    built: [
      "Tap-to-collect cards that teach how to win",
      "A step-by-step guide to playing, with the rulebook and a video",
      "What’s in the box, and answers to common questions",
      "A searchable glossary of Yoruba, Igbo and Hausa words",
      "A contact form written as a letter, for orders and custom versions",
    ],
    liveUrl: "https://www.marivogames.com/",
  },
  {
    slug: "ostra-architecture-studio",
    client: "Ostra Architecture Studio",
    industry: "Architecture",
    services: ["website"],
    concept: true,
    cover: "/images/work/ostra-architecture-studio/cover.webp",
    coverPosition: "50% 50%",
    coverAlt: "A bright, modern home interior",
    logo: { mark: "/images/work/ostra-architecture-studio/logo.svg", word: "Ostra", sub: "Architecture Studio", style: "display" },
    headline: "A calm, confident website for custom-home architects, built to turn browsers into consultations.",
    summary:
      "A concept site for Ostra, a small architecture studio designing custom homes and major remodels in southern England. The studio, its projects and its clients are part of the concept. The site is real: a full multi-page build that shows how an architect can explain the value of good design before anyone books a call.",
    audience: "People planning to build or remodel a home",
    pages: "Home, Work, Studio, Journal, Contact and project case studies, plus legal pages",
    screens: shots("ostra-architecture-studio"),
    tour: [
      {
        title: "A house should fit the way you live",
        body: "Plan A, drawn for an average family, against Plan B, drawn around how you live: the kitchen opens to a planted court and the morning walk drops from 27.1 m to 10.6 m. A third sheet shows the plan tested and ready to build.",
        shot: shot("ostra-architecture-studio", 1),
        alt: "Two floor plans compared on the Ostra site",
      },
      {
        title: "Recent work",
        body: "Each project is a card with its type, place and year, and one orange “key idea”: the single design decision the rest of the house follows. The work page filters by new builds, remodels and extensions.",
        shot: shot("ostra-architecture-studio", 2),
        alt: "Project cards with their key idea",
      },
      {
        title: "What clients say",
        body: "Testimonials sorted by the worry people arrive with (the design, the process or the budget), followed by a timeline that shows how the cost of a change grows from concept to build.",
        shot: shot("ostra-architecture-studio", 3),
        alt: "Testimonials sorted by the visitor’s worry",
      },
      {
        title: "Step inside, then read",
        body: "A scroll-driven walk through one house, from the lane to the court. The Journal gives plain answers on cost, planning, design and building, filtered by topic.",
      },
    ],
    actions: ["Book a consultation from any page", "Browse the work by type", "Read a project’s full story", "Read the Journal by topic", "Choose which cookies to allow"],
    design: {
      colors: [
        { hex: "#EFE9DD", name: "Drawing paper" },
        { hex: "#14120F", name: "Ink" },
        { hex: "#FF5500", name: "Orange" },
        { hex: "#A33500", name: "Rust" },
        { hex: "#006E82", name: "Teal" },
        { hex: "#D3CAB7", name: "Stone" },
      ],
      fonts: [
        { name: "Space Grotesk", use: "Headings" },
        { name: "Geist", use: "Body text" },
        { name: "Geist Mono", use: "Labels, like a drawing’s title block" },
      ],
      notes: ["A blueprint grid with rulers and sheet numbers", "Axonometric line drawings in place of stock photos", "Orange is used once per project, for its key idea"],
    },
    built: [
      "A multi-page site: home, work, studio, journal and contact",
      "Floor plans compared side by side to explain the value of design",
      "Project pages built around one key idea each",
      "Testimonials sorted by the visitor’s worry",
      "A booking path to a consultation from every page",
    ],
    liveUrl: "https://ostra-architecture-studio.vercel.app/",
  },
  {
    slug: "natures-treat",
    client: "Nature's Treat",
    industry: "Food & drinks",
    services: ["website"],
    cover: "/images/work/natures-treat/cover.webp",
    coverPosition: "50% 70%",
    coverAlt: "Four colourful fruit drinks in jars on a sunny beach",
    logo: { word: "Nature’s Treat", sub: "Nature’s Wellness", style: "bricolage" },
    headline: "A bright, playful website for four fruit-forward drinks and the story behind them.",
    summary:
      "Nature’s Treat makes four fruit-forward drinks with familiar ingredients and no artificial sweetener. The site is a one-page brand showcase built on one idea from their own copy: “Healthy shouldn’t taste like a compromise.”",
    audience: "People who want a healthy drink that still tastes good",
    pages: "One page: the flavours, why Nature’s Treat, the story, and a small fruit game",
    screens: shots("natures-treat"),
    tour: [
      {
        title: "Pick your flavour",
        body: "Four blends, each with its own photo and what goes in it: Apple Ginger (apple, ginger, lemon), Melapine (watermelon, pineapple, ginger), Beetfire (beetroot, apple, lemon, ginger, cucumber) and GlowMix (carrot, orange, turmeric, ginger, black pepper). On phones they become a swipeable row.",
        shot: shot("natures-treat", 1),
        alt: "The four flavours on the Nature’s Treat site",
      },
      {
        title: "Nothing weird. Just good things.",
        body: "Four plain promises around a bottle: fruit-led blends, no artificial sweetener, four distinct blends, best served chilled.",
        shot: shot("natures-treat", 2),
        alt: "Four promises arranged around a bottle",
      },
      {
        title: "Slice the good stuff",
        body: "A small game near the end of the page: swipe across the fruit to slice it, with a score and a freeze button.",
        shot: shot("natures-treat", 3),
        alt: "The fruit-slicing game",
      },
    ],
    actions: ["Explore each of the four flavours", "Read the brand story", "Play the fruit-slicing game"],
    design: {
      colors: [
        { hex: "#214526", name: "Forest" },
        { hex: "#EFFAF1", name: "Mint" },
        { hex: "#FF8355", name: "Coral" },
        { hex: "#40974D", name: "Leaf" },
        { hex: "#B6DDBA", name: "Sage" },
      ],
      fonts: [
        { name: "Bricolage Grotesque", use: "Big, chunky headings" },
        { name: "Manrope", use: "Body text" },
      ],
      notes: ["A hand-drawn coral underline on key words", "Fruit photography for every flavour", "Forest green and coral, so it never reads as clinical"],
    },
    built: [
      "A one-page brand site that works well on phones",
      "All four flavours, with what’s in each",
      "The brand story and its promises",
      "A swipeable flavour row on phones",
      "A fruit-slicing game, just for fun",
    ],
    liveUrl: "https://nature-s-treat-website.vercel.app/",
  },
  {
    slug: "elite-ayomide",
    client: "Elite Ayomide",
    industry: "Trading education",
    services: ["website"],
    cover: "/images/work/elite-ayomide/cover.webp",
    coverPosition: "50% 40%",
    coverAlt: "A trader looking at crypto charts on a laptop",
    logo: { mark: "/images/work/elite-ayomide/logo.png", markMax: 44, word: "Elite Ayomide", style: "tracked" },
    headline: "A personal brand site for a crypto trader and mentor, with trading proof and a straight line to book a call.",
    summary:
      "Elite Ayomide is a crypto trader and mentor with six years in the market, working with traders, investors and crypto brands. The site is the personal brand: who Elite Ayomide is, the services on offer, payout proof straight from the trading platforms, and direct lines to book a consultation.",
    audience: "Traders, investors and crypto brands",
    pages: "Home, About me, Services, Blog and Contact, plus privacy, terms and a risk disclaimer",
    screens: shots("elite-ayomide"),
    tour: [
      {
        title: "Who is Elite Ayomide?",
        body: "A trader first, then a growth strategist, community manager, technical analyst, video content creator and trading mentor. The About page tells the story in four chapters: the start, the grind, the work and the proof.",
        shot: shot("elite-ayomide", 1),
        alt: "The about section of the Elite Ayomide site",
      },
      {
        title: "Real numbers, real impact",
        body: "Payout certificates and trade receipts from the platforms. Each one opens full size when tapped.",
      },
      {
        title: "Strategic services",
        body: "Crypto consulting, mentorship through the Elite Academy and one-on-one sessions on the home page. The Services page sets out all five: consulting, mentorship, private trading investments, video content for crypto brands, and community growth.",
        shot: shot("elite-ayomide", 2),
        alt: "The services section",
      },
      {
        title: "Questions, and the fine print",
        body: "An FAQ on services, who it’s for, how to start and rates, with WhatsApp, Telegram and email links for anything else. A risk disclaimer is linked from every page.",
      },
    ],
    actions: ["Book a consultation through the contact form", "Message on WhatsApp or Telegram, or by email or phone", "Join the academy", "Follow daily market updates on Telegram"],
    design: {
      colors: [
        { hex: "#000000", name: "Black" },
        { hex: "#F8A308", name: "Amber" },
        { hex: "#FFFFFF", name: "White" },
        { hex: "#D9D9D9", name: "Silver" },
      ],
      fonts: [{ name: "Unbounded", use: "Wide, heavy headings" }],
      notes: ["A dark hero lit in violet, with a candlestick chart and floating coins", "Amber for every call to action", "A rotating “Contact me” badge in the corner"],
    },
    built: [
      "A personal brand site across five pages",
      "A showcase of payout certificates and trade receipts",
      "Clear services: consulting, mentorship, private trading, content and community",
      "A contact form, plus WhatsApp, Telegram, email and phone",
      "Privacy, terms and a risk disclaimer",
    ],
    liveUrl: "https://www.eliteayomide.com/",
  },
  {
    slug: "precious-birthday-review",
    client: "Precious",
    industry: "Events",
    services: ["website"],
    cover: "/images/work/precious-birthday-review/cover.webp",
    coverPosition: "50% 30%",
    coverAlt: "A smiling Nigerian woman celebrating her birthday with a cake",
    logo: { mark: "precious", word: "Precious", sub: "Birthday review", style: "display" },
    headline: "A personal birthday page where friends leave a review, signed or anonymous, and every message lands in one place.",
    summary:
      "For her birthday, Precious invited the people close to her to review her (“be honest. be kind. be funny.”) and read every answer on camera. The page says why: “to build deeper relationships, and to help her become a better friend, sister, partner and person to you.”",
    audience: "Her friends and family",
    pages: "One invitation page, then an 18-question review",
    screens: shots("precious-birthday-review"),
    tour: [
      {
        title: "The invitation",
        body: "Her name on coloured letter tiles, cut-out photos and stickers (“the main character”, “boss mode”, “10/10”) that visitors can drag around, and a ticker along the bottom. It says the review takes about 3 minutes and can be anonymous.",
      },
      {
        title: "The review",
        body: "Eighteen questions, one per screen, starting with “First things first: who’s writing?” and a switch to stay anonymous. Press Enter to move on.",
        shot: shot("precious-birthday-review", 1),
        alt: "The first question of the birthday review",
      },
      {
        title: "Where the answers go",
        body: "Every response is collected in a Google Sheet, with a private dashboard and a recap of the birthday.",
      },
    ],
    actions: ["Start the review", "Stay anonymous if they like", "Drag the stickers around"],
    design: {
      colors: [
        { hex: "#FFD43B", name: "Yellow" },
        { hex: "#FF6FB5", name: "Pink" },
        { hex: "#5AA9FF", name: "Blue" },
        { hex: "#35D49C", name: "Mint" },
        { hex: "#FF8A3D", name: "Orange" },
        { hex: "#B8A1FF", name: "Lilac" },
        { hex: "#1B1B1F", name: "Ink" },
      ],
      fonts: [{ name: "Bricolage Grotesque", use: "Headings and body text, with handwritten notes" }],
      notes: ["A scrapbook look: polaroids, tape, stickers and thick outlines", "Each letter of her name on its own coloured tile", "Playful on purpose, so people answer honestly"],
    },
    built: [
      "A personalised birthday invitation page",
      "An 18-question review with an anonymous mode",
      "Draggable stickers, just for fun",
      "Responses collected straight into Google Sheets",
      "A private dashboard and birthday recap",
    ],
    liveUrl: "https://precious.curo.events",
  },
  {
    slug: "adesuwa-isenere",
    client: "Adesuwa Isenérè",
    industry: "Counselling",
    place: "Lagos",
    services: ["website"],
    cover: "/images/work/adesuwa-isenere/cover.webp",
    coverPosition: "50% 32%",
    coverAlt: "A couple sharing a warm embrace in Lagos",
    logo: { mark: "/images/work/adesuwa-isenere/logo.png", word: "Merry Hearts", sub: "Counselling", style: "display" },
    headline: "A warm, calm home online where couples and families find the right counselling and book a session.",
    summary:
      "Adesuwa Isenérè is a marriage and family / trauma therapist and the founder of Merry Hearts Counselling & Psychotherapy Centre. She works with singles, couples and families, in person in Lagos and online worldwide. The site explains her approach, lays out her packages with prices, and gets people to book.",
    audience: "Singles, couples preparing for marriage, married couples and families",
    pages: "Home, About, Services, Media & Resources, Gallery and Contact",
    screens: shots("adesuwa-isenere"),
    tour: [
      {
        title: "Therapy, trainings and resources",
        body: "Individual counselling, pre-marital and couples counselling, family counselling, and group trainings and workshops, each with who it is for and its key focus areas.",
        shot: shot("adesuwa-isenere", 1),
        alt: "The services section of Adesuwa Isenérè’s site",
      },
      {
        title: "Counselling packages",
        body: "Eight packages with session counts and prices in naira, from a 4-session Emotional/Heart Wellness Check-Up at ₦200,000 to 16 sessions of premarital counselling at ₦1,200,000, plus a custom-priced Platinum package. Each is booked and paid for through Selar.",
        shot: shot("adesuwa-isenere", 2),
        alt: "Counselling packages with prices",
      },
      {
        title: "Words from those I’ve walked with",
        body: "Feedback from her client survey, shared with permission and signed with initials only, labelled by the kind of counselling each person had.",
        shot: shot("adesuwa-isenere", 3),
        alt: "Client feedback cards signed with initials",
      },
      {
        title: "Beyond the counselling room",
        body: "Her book Before You Say Yes, self-paced online courses and podcast episodes, and a gallery from her first physical conference, held on 1 August 2026. The contact page offers WhatsApp, email and phone, sessions online or in Lagos by appointment, and an intake form with a reply in 24 to 48 hours.",
      },
    ],
    actions: ["Book a counselling session", "Buy a package and pay online", "Fill in the client intake form", "Buy the book or take a course", "Join the newsletter"],
    design: {
      colors: [
        { hex: "#1B0B10", name: "Plum black" },
        { hex: "#26121A", name: "Plum" },
        { hex: "#FBEFE4", name: "Cream" },
        { hex: "#E23B96", name: "Pink" },
        { hex: "#D4B968", name: "Gold" },
      ],
      fonts: [
        { name: "Fraunces", use: "Headings, soft and literary" },
        { name: "Plus Jakarta Sans", use: "Body text" },
      ],
      notes: ["Deep plum with warm pink: calm, never cold", "Pink for every booking button", "Real photos of Adesuwa, not stock"],
    },
    built: [
      "Clear counselling services and eight priced packages",
      "Online booking and payment for each package",
      "About and contact pages that feel personal",
      "Her book, courses, podcast and a gallery",
      "A client intake form and a newsletter sign-up",
    ],
    liveUrl: "https://www.adesuwaisenere.com/",
  },
];

export const SERVICE_LABEL: Record<Service, string> = { website: "Website", assistant: "AI assistant" };
/** URL-safe key for an industry, e.g. "Food & drink" → "food-drink" (used in /work?industry=). */
export const industryKey = (industry: string) => industry.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Industries in the order they first appear in CASES, with their projects. */
export const groupByIndustry = (list: CaseStudy[]) => {
  const map = new Map<string, CaseStudy[]>();
  for (const c of list) map.set(c.industry, [...(map.get(c.industry) ?? []), c]);
  return [...map.entries()].map(([industry, items]) => ({ industry, key: industryKey(industry), items }));
};

export const caseBySlug = (slug: string) => CASES.find((c) => c.slug === slug);
