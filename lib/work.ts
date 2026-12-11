/**
 * CASE STUDIES. Real client work only. Never invent results, quotes or client names.
 * Facts come from the live sites (every page read and screenshotted) or from the client.
 * The "how" lines explain our own design thinking behind what is on the site.
 * Optional fields (place, problem, results, quote, timeline) are simply not shown until we
 * have the real thing. `placeholder: true` shows a visible "Sample" tag.
 *
 * Covers are industry / feeling photos, not screenshots, with the client's logo laid over
 * in white (components/work/CoverArt.tsx). Screenshots of the live site are `screens` and
 * `journey[].shot`. Files go in /public/images/work/<slug>/.
 */

export type Service = "website" | "assistant";

/** The client's logo, shown in white over the cover photo. */
export type CaseLogo = {
  mark?: string; // image in /public (any colour: it's turned white)
  markMax?: number; // px cap for small source files, so they never look blurry
  aspect?: number; // width / height, for wide logos (default 1)
  word?: string; // wordmark text
  sub?: string; // small line under the wordmark
  style?: "display" | "tracked" | "bricolage"; // how the wordmark is set
};

/** One stop on the walk through the site: a page or section, what it has to do, and how we built it to do that. */
export type JourneyStop = {
  where: string; // e.g. "Home page" or "Contact"
  title: string;
  goal: string; // what this part of the site has to achieve for the visitor
  how: string; // how we designed it to achieve that
  shot?: string;
  alt?: string;
};

/** The site's own design system, read from the live pages, with the reason behind each choice. */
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
  headline: string; // what it is, in plain words (no invented results)
  brief?: string; // who they are, and what their website had to do
  approach?: string; // the one big idea behind how we built it
  screens?: { desktop: string; mobile: string }; // first screen of the live site
  journey?: JourneyStop[]; // the site, page by page
  design?: CaseDesign;
  problem?: string; // what was going wrong, in the owner's words (from the client)
  results?: { figure: string; label: string }[]; // REAL numbers only
  quote?: { text: string; name: string; role: string };
  before?: string; // before/after screenshots (websites)
  after?: string;
  liveUrl?: string;
  videoUrl?: string;
  timeline?: string; // e.g. "3 weeks"
  placeholder?: boolean;
};

const img = (slug: string, file: string) => `/images/work/${slug}/${file}.webp`;
const shots = (slug: string) => ({ desktop: img(slug, "screen-desktop"), mobile: img(slug, "screen-mobile") });

// TODO [CONFIRM]: results, quotes and timelines when we have them.
export const CASES: CaseStudy[] = [
  {
    slug: "victorias-wellness",
    client: "Victoria’s Wellness",
    industry: "Health non-profit",
    place: "Lagos, Ogun & Osun",
    services: ["website"],
    cover: "/images/work/victorias-wellness/cover.webp",
    coverPosition: "72% 40%",
    coverAlt: "A Nigerian mother and her young daughter laughing together outdoors, the mother in a green and gold ankara top",
    logo: { mark: "/images/work/victorias-wellness/logo.png", word: "Victoria’s Wellness", sub: "Initiative for Women and Girls", style: "display" },
    headline: "A warm, trustworthy home online for a women’s and girls’ health charity.",
    brief:
      "Victoria’s Wellness Initiative works for the health, dignity and wellbeing of women and girls across Lagos, Ogun and Osun. On the same day, its website is opened by very different people: a girl who needs help and doesn’t want anyone to know, a volunteer, a partner, a donor. Each one has to find their way in within seconds, and the first one has to feel safe.",
    approach:
      "We built one calm, flowing page that answers questions in the order people ask them: who are you, what do you do, where, is it working, and how can I be part of it. Getting help and giving help are always one tap away, side by side at the top, each in its own colour, so nobody has to search for their door.",
    screens: shots("victorias-wellness"),
    journey: [
      {
        where: "First screen",
        title: "Trust, before anything else",
        goal: "Tell a stranger in one sentence who this is for, and make them believe it.",
        how: "The mission is the headline, beside an arched photo of real women. The page is a warm cream, not clinical white. In the menu, “Donate” in gold and “Get support” in green sit next to each other, so both kinds of visitor see their way in straight away.",
      },
      {
        where: "Programmes",
        title: "Seven programmes, made simple",
        goal: "Help someone see quickly whether there is something here for them.",
        how: "Each programme gets one short line on what it is, who it is for, and whether it is running now or delivered with partners. It reads like a friendly list, not an annual report.",
        shot: img("victorias-wellness", "screen-1"),
        alt: "The programmes section of the Victoria’s Wellness site",
      },
      {
        where: "Where they work",
        title: "A route, not a map",
        goal: "Show how far the work reaches, and invite the next community in.",
        how: "Instead of a map nobody reads, a route line runs through the seven communities by name, from Idata Town to Modakeke. It ends on an open question, “Next, your community?”, which turns a list of places into an invitation.",
        shot: img("victorias-wellness", "screen-2"),
        alt: "The route through the communities the charity has reached",
      },
      {
        where: "Get support",
        title: "Asking for help without fear",
        goal: "Make it easy, and private, for a woman or girl to ask for help.",
        how: "We asked for as little as possible: a first name, how to reach them (WhatsApp, a call or email), the kind of help as simple buttons, and an age group. A clear note says not to write medical details. Beside it, a WhatsApp link and a care line for anyone who would rather talk.",
        shot: img("victorias-wellness", "screen-3"),
        alt: "The private support request form",
      },
      {
        where: "Impact and community",
        title: "Proof for partners and donors",
        goal: "Earn the trust of the people who fund and partner with the work.",
        how: "Their own figures sit on a dark green panel. A short film from their outreaches is captioned so it works silently on a phone, a gallery of outreach photos opens full size, and the common questions are answered plainly. Volunteering, partnering and giving each have their own clear path.",
      },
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
        { name: "Plus Jakarta Sans", use: "Headings: warm and modern" },
        { name: "Atkinson Hyperlegible", use: "Body text: designed to be easy to read for everyone" },
      ],
      notes: ["Green and cream feel caring and calm, never clinical", "Gold always means give, green always means get support", "Fine botanical drawings soften a serious subject"],
    },
    liveUrl: "https://www.victoriaswellness.org/",
  },
  {
    slug: "marivo-games",
    client: "MARIVO Games",
    industry: "Games & entertainment",
    services: ["website"],
    cover: "/images/work/marivo-games/cover.webp",
    coverPosition: "62% 25%",
    coverAlt: "A Nigerian couple laughing together in purple and yellow traditional attire, with party lights behind them",
    logo: { mark: "/images/work/marivo-games/logo-white.svg", aspect: 2.54 },
    headline: "A lively website for a Nigerian wedding board game, from the introduction to the honeymoon.",
    brief:
      "MARIVO is a Nigerian wedding board game for 2 to 5 players: from the first family introduction to the honeymoon, planning and paying for the wedding with game money. A board game is hard to sell online. People can’t hold it, nobody wants to read rules before they have decided to buy, and some words on the board are Yoruba, Igbo and Hausa that not every player will know.",
    approach:
      "We made the website feel like the game: you play your way through it. Each section teaches one thing by letting you do it, so by the time a visitor reaches “Buy now”, they already know how to win, how to play, and that it will be fun at their party.",
    screens: shots("marivo-games"),
    journey: [
      {
        where: "First screen",
        title: "The game, on the table",
        goal: "Show the product and make people smile in one look.",
        how: "The board itself, tilted in 3D, with its cards and dice floating around it, under “Your personal wedding experience”. The basics people check first (players, age, game length, beginner-friendly) sit right there, in the game’s own colours.",
      },
      {
        where: "How to win",
        title: "Learn the goal by playing it",
        goal: "Explain how you win without a paragraph of rules.",
        how: "Visitors tap to collect the five Knot Key cards (spouse, ring, venue, officiant and holy book) while a counter fills from 0 to 5. Thirty seconds of play, and the goal of the game makes sense.",
        shot: img("marivo-games", "screen-1"),
        alt: "The tap-to-collect Knot Key cards",
      },
      {
        where: "How to play",
        title: "Rules that don’t scare anyone off",
        goal: "Answer the quiet worry: is this complicated?",
        how: "Eight steps to swipe through like turning cards, a few house rules under “Good to know”, and what is in the box. For people who prefer the full picture: the rulebook to download, and a video that covers every rule in under five minutes.",
      },
      {
        where: "Word meanings",
        title: "Everyone at the table understands",
        goal: "Make sure the game works for every player, whatever language they speak at home.",
        how: "A searchable glossary for the Yoruba, Igbo and Hausa words on the board, from Aso-Ebi to Omugwo, each tagged with its language. The culture becomes part of the fun instead of a barrier.",
        shot: img("marivo-games", "screen-2"),
        alt: "The searchable glossary of Yoruba, Igbo and Hausa words",
      },
      {
        where: "Contact",
        title: "A letter, not a form",
        goal: "Turn interest into orders and custom versions.",
        how: "The contact form is written as a letter that starts “Dear MARIVO,”. Visitors pick why they are writing (to order, ask for a custom version, ask a question), which keeps the playful tone right up to the last step.",
        shot: img("marivo-games", "screen-3"),
        alt: "The contact form written as a letter",
      },
    ],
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
        { name: "Anton", use: "Tall headings in capitals, loud like a party invitation" },
        { name: "Quicksand", use: "Body text: round and friendly" },
      ],
      notes: ["Every colour comes from the board itself", "Interactive, so the rules are learnt by doing", "Celebration first, instructions second"],
    },
    liveUrl: "https://www.marivogames.com/",
  },
  {
    slug: "ostra-architecture-studio",
    client: "Ostra Architecture Studio",
    industry: "Architecture",
    place: "Lewes, England",
    services: ["website"],
    cover: "/images/work/ostra-architecture-studio/cover.webp",
    coverPosition: "60% 55%",
    coverAlt: "An empty modern room with a full glass wall opening onto a planted courtyard, an orange lounge chair by the glass",
    logo: { mark: "/images/work/ostra-architecture-studio/logo.svg", word: "Ostra", sub: "Architecture Studio", style: "display" },
    headline: "A calm, confident website for custom-home architects, built to turn browsers into consultations.",
    brief:
      "Ostra is a small architecture studio in Lewes that designs custom homes, remodels and extensions across southern England. Architects sell something people can’t see until it is built, at a price that frightens most of them. People planning a home have three quiet worries: will it fit how we live, will it stay on budget, and will I know what happens next?",
    approach:
      "We designed the whole site as a set of architect’s drawings, and used it to answer those three worries, page by page. Instead of asking people to trust the studio, every page shows how the studio thinks. By the time someone books a consultation, they already trust the process.",
    screens: shots("ostra-architecture-studio"),
    journey: [
      {
        where: "Home page",
        title: "The value of design, in ten seconds",
        goal: "Show why a custom home is worth it, before anyone reads a word.",
        how: "Two floor plans side by side: one drawn for an average family, one drawn around how you actually live. In the second, the kitchen opens to a sunny court and the morning walk drops from 27.1 m to 10.6 m. People feel the difference straight away.",
        shot: img("ostra-architecture-studio", "screen-1"),
        alt: "Two floor plans compared on the Ostra home page",
      },
      {
        where: "Work",
        title: "Find a house like yours",
        goal: "Help a visitor picture their own project among the studio’s work.",
        how: "Every house sits on its own drawing sheet with its place, size and year, and one orange “key idea”: the single decision the rest of the house follows. Filters for new builds, remodels and extensions take people straight to projects like theirs.",
        shot: img("ostra-architecture-studio", "page-work"),
        alt: "The Ostra work page",
      },
      {
        where: "A project, in full",
        title: "The whole story, money included",
        goal: "Prove the studio delivers, with nothing hidden.",
        how: "Each case study runs like a real project: the brief, the challenge, what was designed and why, the budget range, the timeline and the final cost against budget. A scroll-driven walk takes you from the lane, through the front door, into the house.",
        shot: img("ostra-architecture-studio", "page-case"),
        alt: "The Court House case study, with its budget and timeline",
      },
      {
        where: "Studio",
        title: "No surprises, at any stage",
        goal: "Answer “what happens next?” before it is asked.",
        how: "The process is set out in five stages, from consultation to handover, each with what you get and how long it takes. The six people you will work with are named, with their registrations and insurance, so a visitor knows exactly who is responsible.",
        shot: img("ostra-architecture-studio", "page-studio"),
        alt: "The five stages, from first sketch to handover",
      },
      {
        where: "Sustainability",
        title: "Energy, explained with the sun",
        goal: "Make a technical subject easy to understand.",
        how: "An interactive diagram follows the sun through the year: low winter sun reaching deep into the room, high summer sun shaded by the roof. One picture explains why a well-designed house costs less to heat.",
        shot: img("ostra-architecture-studio", "page-sustain"),
        alt: "The sun diagram on the sustainability page",
      },
      {
        where: "Contact",
        title: "The first step feels like the start",
        goal: "Make getting in touch feel like beginning the project, not filling in a form.",
        how: "As the visitor answers a few questions (project type, site, budget range, when to start), a drawing sheet beside the form fills in their brief: “what we’ll have on the table when we call you”. A clear promise of a reply within one working day takes away the last doubt.",
        shot: img("ostra-architecture-studio", "page-contact"),
        alt: "The contact page, where the brief is drawn as you type",
      },
    ],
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
        { name: "Space Grotesk", use: "Headings: precise but human" },
        { name: "Geist", use: "Body text" },
        { name: "Geist Mono", use: "Labels, like the title block on a drawing" },
      ],
      notes: ["The whole site reads like a set of drawings: grids, rulers, sheet numbers", "Line drawings instead of stock photos, so the thinking is visible", "Orange is used once per house, for its key idea"],
    },
    liveUrl: "https://ostra-architecture-studio.vercel.app/",
  },
  {
    slug: "natures-treat",
    client: "Nature's Treat",
    industry: "Food & drinks",
    services: ["website"],
    cover: "/images/work/natures-treat/cover.webp",
    coverPosition: "70% 30%",
    coverAlt: "A smiling Nigerian woman in a coral top holding a bottle of green juice among palm leaves",
    logo: { word: "Nature’s Treat", sub: "Nature’s Wellness", style: "bricolage" },
    headline: "A bright, playful website for four fruit-forward drinks and the story behind them.",
    brief:
      "Nature’s Treat makes four fruit-forward drinks with familiar ingredients and no artificial sweetener. Their own words set the brief: “No cold clinical wellness language. No boring ‘healthy drink’ personality.” The website had to make a healthy drink feel like a treat.",
    approach:
      "We built a one-page site as bright as the bottles: big, chunky type, forest green and coral, real fruit everywhere, and a little game at the end. It sells the feeling first and the ingredients second, without ever hiding them.",
    screens: shots("natures-treat"),
    journey: [
      {
        where: "First screen",
        title: "A sunny day in a bottle",
        goal: "Make people want one before they know anything else.",
        how: "A bottle in someone’s hand on a bright day, under “Drink the good stuff.” The promise fits in one line underneath: bright blends, familiar ingredients, no artificial sweetener.",
      },
      {
        where: "The flavours",
        title: "Four drinks, four personalities",
        goal: "Help each visitor find their flavour.",
        how: "Every blend gets its own photo, colour and ingredient list, from Apple Ginger to GlowMix. On a phone, the four become a row you swipe through, like browsing a fridge.",
        shot: img("natures-treat", "screen-1"),
        alt: "The four flavours on the Nature’s Treat site",
      },
      {
        where: "Why Nature’s Treat",
        title: "Nothing weird. Just good things.",
        goal: "Answer “is it actually healthy?” without lecturing.",
        how: "Four short promises arranged around a single bottle: fruit-led blends, no artificial sweetener, four distinct blends, best served chilled. Clear enough to trust, light enough to enjoy.",
        shot: img("natures-treat", "screen-2"),
        alt: "Four promises arranged around a bottle",
      },
      {
        where: "Before you go",
        title: "A reason to stay and smile",
        goal: "Make the brand memorable.",
        how: "A small fruit-slicing game near the end of the page, with a score to beat. It sells nothing. It is there so people play, smile and remember the name.",
        shot: img("natures-treat", "screen-3"),
        alt: "The fruit-slicing game",
      },
    ],
    design: {
      colors: [
        { hex: "#214526", name: "Forest" },
        { hex: "#EFFAF1", name: "Mint" },
        { hex: "#FF8355", name: "Coral" },
        { hex: "#40974D", name: "Leaf" },
        { hex: "#B6DDBA", name: "Sage" },
      ],
      fonts: [
        { name: "Bricolage Grotesque", use: "Big, chunky headings with personality" },
        { name: "Manrope", use: "Body text: clean and easy" },
      ],
      notes: ["Forest green and coral feel fresh, never clinical", "A hand-drawn underline on the words that matter", "Real fruit photography for every flavour"],
    },
    liveUrl: "https://nature-s-treat-website.vercel.app/",
  },
  {
    slug: "elite-ayomide",
    client: "Elite Ayomide",
    industry: "Trading education",
    services: ["website"],
    cover: "/images/work/elite-ayomide/cover.webp",
    coverPosition: "72% 40%",
    coverAlt: "A man in a navy suit studying a rising amber chart on a laptop in a dark, violet-lit room",
    logo: { mark: "/images/work/elite-ayomide/logo.png", markMax: 44, word: "Elite Ayomide", style: "tracked" },
    headline: "A personal brand site for a crypto trader and mentor, built on proof, not promises.",
    brief:
      "Elite Ayomide is a crypto trader and mentor with six years in the market, working with traders, investors and crypto brands. In crypto, trust is everything and talk is cheap. His own line on the site says it: “Words are futile without evidence.” The site had to show proof, explain five very different services, and get the right people talking to him.",
    approach:
      "A dark, premium look that fits the market, with evidence placed before every claim. Each page moves a visitor one step: from who he is, to the proof, to the one service that fits them, to a direct line to him.",
    screens: shots("elite-ayomide"),
    journey: [
      {
        where: "Home page",
        title: "Meet the person first",
        goal: "Make a visitor feel they are dealing with a real person, not a faceless account.",
        how: "His portrait stands in front of a rising candlestick chart, under one bold promise. Below it, his roles, his payout certificates and trade receipts straight from the platforms, his services, and what clients say.",
      },
      {
        where: "About",
        title: "The numbers, set out plainly",
        goal: "Answer “how good is he, really?”",
        how: "His track record in five figures at the top of the page (trades completed, years in the market, win rate, community size, brands partnered), then his story in four short chapters: the start, the grind, the work and the proof.",
        shot: img("elite-ayomide", "page-about"),
        alt: "The about page with his track record",
      },
      {
        where: "About: experience",
        title: "The work behind the numbers",
        goal: "Back the claims with real roles at real companies.",
        how: "His brand partnerships laid out as a timeline, each with the company, the years and what he did there, from exchanges to prop firms and DEXs.",
        shot: img("elite-ayomide", "page-experience"),
        alt: "His experience as a timeline",
      },
      {
        where: "Services",
        title: "One clear choice for each visitor",
        goal: "Help each person find the service that fits them, fast.",
        how: "Five services, each with what you get, who it is best for and a price where there is one. Three simple steps close the page: pick a service, message or book, start trading smarter.",
        shot: img("elite-ayomide", "page-services"),
        alt: "Crypto consulting on the services page",
      },
      {
        where: "Contact",
        title: "Reach him the way you already talk",
        goal: "Remove every reason not to get in touch.",
        how: "WhatsApp, Telegram, email and phone, plus a short form. A risk disclaimer is linked from every page, which matters in this market and builds trust rather than hurting it.",
      },
    ],
    design: {
      colors: [
        { hex: "#000000", name: "Black" },
        { hex: "#F8A308", name: "Amber" },
        { hex: "#FFFFFF", name: "White" },
        { hex: "#D9D9D9", name: "Silver" },
      ],
      fonts: [{ name: "Unbounded", use: "Wide, heavy headings that feel confident" }],
      notes: ["Dark and premium, like the trading screens his audience lives on", "Amber marks every next step", "Real proof images, never stock charts"],
    },
    liveUrl: "https://www.eliteayomide.com/",
  },
  {
    slug: "adesuwa-isenere",
    client: "Adesuwa Isenérè",
    industry: "Counselling",
    place: "Lagos",
    services: ["website"],
    cover: "/images/work/adesuwa-isenere/cover.webp",
    coverPosition: "62% 28%",
    coverAlt: "A Nigerian couple close together on a sofa in a plum-coloured room, lit by a warm gold lamp",
    logo: { mark: "/images/work/adesuwa-isenere/logo.png", word: "Merry Hearts", sub: "Counselling", style: "display" },
    headline: "A warm, calm home online where couples and families find the right counselling and book a session.",
    brief:
      "Adesuwa Isenérè is a marriage and family / trauma therapist and the founder of Merry Hearts Counselling, working with singles, couples and families in Lagos and online. Asking for counselling is hard. People arrive carrying something heavy, unsure if it is “serious enough”, and worried about privacy and cost.",
    approach:
      "We built a calm, warm space in deep plum and soft pink, with her voice running all through it. It answers the quiet questions first (who is she, will she understand me, is it private, what will it cost), so booking feels like a gentle next step rather than a leap.",
    screens: shots("adesuwa-isenere"),
    journey: [
      {
        where: "Home page",
        title: "Meet her, not a service list",
        goal: "Make a nervous visitor feel safe enough to keep reading.",
        how: "“Healthy relationships begin with a healthy you” beside a warm portrait of Adesuwa. Her mission follows in her own words, then the kinds of support she offers, gently, one at a time.",
        shot: img("adesuwa-isenere", "screen-1"),
        alt: "The kinds of support on the home page",
      },
      {
        where: "About",
        title: "Will she understand me?",
        goal: "Build the personal connection that counselling depends on.",
        how: "Her story and approach, why she does this work, and the values that guide every session: compassion, confidentiality as a sacred trust, and hope.",
        shot: img("adesuwa-isenere", "page-about"),
        alt: "The about page",
      },
      {
        where: "Services and packages",
        title: "Clear prices, no awkward questions",
        goal: "Take away the fear of asking what it costs.",
        how: "Each package says who it is for, what you will work on, how many sessions it includes and the price in naira, from a short emotional check-up to full premarital counselling. Each can be booked and paid for online.",
        shot: img("adesuwa-isenere", "screen-2"),
        alt: "Counselling packages with prices",
      },
      {
        where: "Client words",
        title: "Healing, in other people’s words",
        goal: "Show that change is possible, while protecting privacy.",
        how: "Feedback from her client survey, shared with permission and signed with initials only, labelled by the kind of counselling each person had.",
        shot: img("adesuwa-isenere", "screen-3"),
        alt: "Client feedback signed with initials",
      },
      {
        where: "Media and resources",
        title: "Help for people not ready to book",
        goal: "Keep a relationship with visitors who need more time.",
        how: "Her book, Before You Say Yes, self-paced courses and podcast episodes, plus a newsletter, so people can start healing at their own pace.",
        shot: img("adesuwa-isenere", "page-media"),
        alt: "Books and courses on the media page",
      },
      {
        where: "Contact",
        title: "Private, simple and quick",
        goal: "Make the first message easy and safe.",
        how: "WhatsApp, email or phone for a quick word; sessions online worldwide or in person in Lagos; and a confidential intake form that takes 2–3 minutes, with a personal reply promised within 24–48 hours.",
        shot: img("adesuwa-isenere", "page-contact"),
        alt: "The contact page with the intake form",
      },
    ],
    design: {
      colors: [
        { hex: "#1B0B10", name: "Plum black" },
        { hex: "#26121A", name: "Plum" },
        { hex: "#FBEFE4", name: "Cream" },
        { hex: "#E23B96", name: "Pink" },
        { hex: "#D4B968", name: "Gold" },
      ],
      fonts: [
        { name: "Fraunces", use: "Headings: soft, literary and kind" },
        { name: "Plus Jakarta Sans", use: "Body text" },
      ],
      notes: ["Deep plum with warm pink: intimate and calm, never cold", "Pink is kept for the steps that lead to booking", "Real photos of Adesuwa, so visitors know who they will meet"],
    },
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
