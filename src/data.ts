// In the single-file build, images are embedded and exposed on window.__MEDIA__
const EMBEDDED = (globalThis as { __MEDIA__?: Record<string, string> }).__MEDIA__;
export const m = (name: string) => EMBEDDED?.[name] ?? `media/${name}.jpg`;

export type Category = "GHL" | "Automations" | "Marketing" | "Reels" | "Design" | "EA";

export interface LiveSite {
  client: string;
  tag: string;
  url: string;
  domain: string;
  img: string;
  desc: string;
}

/** Client websites that are live on their own domains. */
export const LIVE_SITES: LiveSite[] = [
  {
    client: "Valley Insurance Professionals",
    tag: "GoHighLevel website",
    url: "https://valleyinsurancepros.com/",
    domain: "valleyinsurancepros.com",
    img: "site-vip",
    desc: "Allstate agency site in Phoenix with a built-in quote form, booking calendar, reviews, FAQ and legal pages.",
  },
  {
    client: "Ascend Crew",
    tag: "Agency landing page",
    url: "https://getascendcrew.com/",
    domain: "getascendcrew.com",
    img: "site-ascend",
    desc: "Landing page for a virtual-assistant placement agency, walking visitors from the problem to the offer and a free growth call.",
  },
  {
    client: "CWS Strategic Services",
    tag: "Personal brand website",
    url: "https://chriswhitecoaching.com/christopher-white-page",
    domain: "chriswhitecoaching.com",
    img: "site-cws",
    desc: "Founder page for Christopher White, a licensed financial professional with 25+ years of experience, built to book consultations.",
  },
];

export interface Project {
  id: string;
  cat: Category;
  tag: string;
  title: string;
  wide?: boolean;
  imgs: string[];
  video?: string;
  desc: string;
  metric: string;
  tools: string[];
  problem: string;
  build: string;
  result: string;
}

export const PROJECTS: Project[] = [
  {
    id: "sb-brand", cat: "Design", tag: "Personal branding", title: "Sonia Bhushan personal brand", wide: true,
    imgs: ["sb-brand-1", "sb-brand-2", "sb-brand-3", "sb-brand-4", "sb-brand-5", "sb-brand-6", "sb-brand-7", "sb-brand-8", "sb-brand-9", "sb-brand-10", "sb-brand-11", "sb-brand-12", "sb-brand-13", "sb-brand-14", "sb-brand-15"],
    desc: "Personal-brand graphics for Sonia Bhushan, Allstate agency owner at Valley Insurance Professionals: intro posts, leadership quotes, CEO and editorial layouts, and lifestyle photo stories.",
    metric: "15 personal-brand posts and stories",
    tools: ["Canva", "Brand kit", "Typography", "Photo editing"],
    problem: "Sonia wanted to be known as a person and a leader, not only as an insurance agency.",
    build: "A consistent personal look across intro posts, leadership quotes, a 'Meet the CEO' story, magazine-style layouts and photo collages, mixed in with the agency's business content.",
    result: "A recognizable personal brand that sits beside the VIP business feed.",
  },
  {
    id: "sb-campaign", cat: "Marketing", tag: "Content strategy", title: "VIP weekly content campaigns", imgs: ["sb-campaign-1", "sb-campaign-2", "sb-campaign-3", "sb-campaign-4", "sb-campaign-5", "sb-campaign-6", "sb-campaign-7", "sb-campaign-8", "sb-campaign-9", "sb-campaign-10", "sb-campaign-11", "sb-campaign-12", "sb-campaign-13", "sb-campaign-14", "sb-campaign-15", "sb-campaign-16", "sb-campaign-17"],
    desc: "Two weeks of planned story content for Valley Insurance Professionals (Nov Week 5 and Dec Week 1): coverage reviews, new-home and umbrella insurance, accident steps and home tips, each ending in a 'Swipe up to book a call'.",
    metric: "17 stories across two weekly content plans",
    tools: ["Canva", "Content calendar", "Brand kit", "Copywriting"],
    problem: "The agency needed steady, on-brand stories every week that turn viewers into booked calls.",
    build: "Weekly themes planned in advance, one clear topic per story, Arizona-local visuals, VIP colors and a booking call to action on every slide.",
    result: "Ready-to-post weekly story sets that keep the agency active and point viewers to book a call.",
  },
  {
    id: "sb-engage", cat: "Marketing", tag: "Engagement stories", title: "VIP engagement stories", imgs: ["sb-engage-1", "sb-engage-2", "sb-engage-3", "sb-engage-4", "sb-engage-5", "sb-engage-6", "sb-engage-7", "sb-engage-8"],
    desc: "Interactive stories that mix business and personal: Tuesday Motivation, Arizona Fact, Wellness Wednesday, This or That, Gratitude Thursday and Arizona Trivia, plus morning swipe-up stories.",
    metric: "8 interactive stories with polls and questions",
    tools: ["Canva", "AI images", "Brand kit", "Copywriting"],
    problem: "Pure sales posts get ignored; the agency wanted followers to reply and engage.",
    build: "A daily-theme series with polls, trivia and questions set in Arizona scenery, branded with the VIP logo.",
    result: "Light, local stories that invite replies between the business posts.",
  },
  {
    id: "sb-accident", cat: "Design", tag: "Carousel", title: "What to do after an accident carousel", imgs: ["sb-accident-1", "sb-accident-2", "sb-accident-3", "sb-accident-4", "sb-accident-5", "sb-accident-6", "sb-accident-7"],
    desc: "A 7-slide save-and-share carousel: 5 quick steps to stay safe and protect your claim after a car accident, ending with the agency's contact slide.",
    metric: "7-slide educational carousel",
    tools: ["Canva", "Brand kit", "Copywriting"],
    problem: "Drivers don't know what to do in the first minutes after an accident.",
    build: "One step per slide with large numbers, short plain-language instructions and a progress indicator, then a 'Save this. Share it' closing slide.",
    result: "A useful, shareable post that positions VIP as the first call after an accident.",
  },
  {
    id: "sb-trust", cat: "Design", tag: "Social proof", title: "VIP reviews and trust posts", imgs: ["sb-trust-1", "sb-trust-2", "sb-trust-3", "sb-trust-4", "sb-trust-5", "sb-trust-6"],
    desc: "Client review cards, an award announcement and protection-themed promo posts for Valley Insurance Professionals.",
    metric: "6 review, award and promo posts",
    tools: ["Canva", "Brand kit"],
    problem: "New prospects needed proof that real clients trust the agency.",
    build: "Review quote cards from real client feedback, a 'We did it' award post and clean promo designs that link back to the website.",
    result: "Trust-building posts that support the sales stories.",
  },
  {
    id: "va-deck", cat: "Design", tag: "Sales presentation", title: "Ascend Crew VA agency sales deck", wide: true, imgs: ["va-deck-1", "va-deck-2", "va-deck-3", "va-deck-4", "va-deck-5", "va-deck-6", "va-deck-7", "va-deck-8", "va-deck-9", "va-deck-10", "va-deck-11", "va-deck-12", "va-deck-13", "va-deck-14"],
    desc: "An illustrated pitch deck for a virtual assistant agency: comparison chart, pricing tiers, onboarding process, services and data security, plus branded meeting backgrounds.",
    metric: "14 slides and backgrounds",
    tools: ["Canva", "Brand kit", "Presentation design"],
    problem: "The agency needed a deck that explains its plans and prices to business owners on a sales call.",
    build: "A clean navy and orange slide system with custom illustrations, a W2 vs VA comparison chart, three pricing tiers and matching video-call backgrounds.",
    result: "A ready-to-present sales deck the team uses on discovery calls.",
  },
  {
    id: "va-ig", cat: "Marketing", tag: "Instagram content", title: "Bold Instagram content graphics", imgs: ["va-ig-1", "va-ig-2", "va-ig-3", "va-ig-4", "va-ig-5", "va-ig-6", "va-ig-7", "va-ig-8", "va-ig-9", "va-ig-10", "va-ig-11", "va-ig-12", "crm", "contentcreation"],
    desc: "A set of high-contrast black, white and orange posts with marketing tips, hooks and a quick content audit.",
    metric: "12 square posts",
    tools: ["Canva", "Copywriting"],
    problem: "The brand needed scroll-stopping posts that teach, not just promote.",
    build: "Short punchy headlines, one idea per post and a consistent orange accent so the feed reads as one brand.",
    result: "A ready-to-post batch of educational content.",
  },
  {
    id: "va-carousel", cat: "Marketing", tag: "LinkedIn carousel", title: "Why you need a VA carousel", imgs: ["va-carousel-1", "va-carousel-2", "va-carousel-3", "va-carousel-4", "va-carousel-5", "va-carousel-6", "va-carousel-7"],
    desc: "A 7-slide carousel for a VA agency: the cost of doing admin yourself, what 20 extra hours could do, how it works and a booking call to action.",
    metric: "7-slide carousel",
    tools: ["Claude", "Canva", "Copywriting"],
    problem: "Business owners don't see how much their own admin time costs them.",
    build: "A story-led carousel: hook, the $500 vs $15 per hour comparison, the 3-step process and a 'Book your free growth call' close.",
    result: "A save-worthy carousel that leads to discovery calls.",
  },
  {
    id: "va-webinar", cat: "Design", tag: "Webinar design", title: "VA Blueprint webinar flyers and slides", imgs: ["va-webinar-1", "va-webinar-2", "va-webinar-3", "va-webinar-4", "va-webinar-5", "va-webinar-6", "va-webinar-7", "va-webinar-8", "va-webinar-9", "va-webinar-10", "va-webinar-11", "va-webinar-12", "va-webinar-13", "va-webinar-14"],
    desc: "Event flyers and a full presentation for a paid webinar on getting hired as a virtual assistant.",
    metric: "3 flyers and 11 slides",
    tools: ["Canva", "Presentation design"],
    problem: "The webinar needed promo flyers and a deck that keeps attendees engaged.",
    build: "Speaker flyers with date, price and platform, then a playful slide deck covering the STAR method, client care and interview setup.",
    result: "A complete webinar kit, delivered over a weekend, which the client called out in her feedback.",
  },
  {
    id: "ybl-hiring", cat: "Design", tag: "Social media posts", title: "Yellow Bus Line hiring and safety posts", imgs: ["ybl-hiring-1", "ybl-hiring-2", "ybl-hiring-3", "ybl-hiring-4", "ybl-hiring-5", "ybl-hiring-6", "ybl-hiring-7", "ybl-hiring-8", "ybl-hiring-9"],
    desc: "Recruitment posts and passenger safety infographics for a bus company with 78K Facebook followers.",
    metric: "5 hiring posts, 4 infographics",
    tools: ["Photoshop", "Illustrator", "Canva"],
    problem: "The company needed clear job ads and safety reminders for its Facebook page.",
    build: "On-brand yellow hiring layouts with qualifications and how to apply, plus earthquake, fire and public-transport safety guides.",
    result: "Posts the company published to recruit staff and keep passengers informed.",
  },
  {
    id: "ybl-sched", cat: "Design", tag: "Brand and print", title: "Yellow Bus Line schedules, calendars and covers", wide: true, imgs: ["ybl-sched-2", "ybl-sched-1", "ybl-sched-3", "ybl-sched-4", "ybl-sched-5", "ybl-sched-6", "ybl-sched-7", "ybl-sched-8", "ybl-sched-9", "ybl-sched-10", "ybl-sched-11", "ybl-sched-12", "ybl-sched-13", "ybl-sched-14", "ybl-sched-15", "ybpage"],
    desc: "Facebook covers, trip schedules, airport shuttle times, 2025 and 2026 calendars, tarpaulins and announcements for Yellow Bus Line.",
    metric: "15 covers, schedules and print layouts",
    tools: ["Photoshop", "Illustrator", "Canva"],
    problem: "Passengers needed clear trip times and the company needed a consistent look across online and print.",
    build: "A reusable schedule template per terminal, airport shuttle boards, yearly calendar designs, anniversary tarpaulins and holiday notices.",
    result: "Clear, consistent materials used on the page, in terminals and in print.",
  },
  {
    id: "efr-shirts", cat: "Design", tag: "Product mockups", title: "eBay World Cup shirt mockups", imgs: ["efr-shirts-1", "efr-shirts-2", "efr-shirts-3", "efr-shirts-4", "efr-shirts-5", "efr-shirts-6", "efr-shirts-7", "efr-shirts-8", "efr-shirts-9", "efr-shirts-10", "efr-shirts-11", "efr-shirts-12", "efr-shirts-13", "efr-shirts-14", "efr-shirts-15", "ebay", "canvashirts"],
    desc: "Men's and women's fan shirt mockups by country, plus listing images, for an eBay store selling World Cup shirts.",
    metric: "15 product mockups",
    tools: ["Canva", "Photoshop", "Mockups"],
    problem: "The store needed product photos for every country design before printing stock.",
    build: "Matching his and hers shirt mockups on stadium and studio backgrounds, one per country design.",
    result: "The owner's verdict: \"This looks amazing.\"",
  },
  {
    id: "va-travel", cat: "Design", tag: "Social media ads", title: "Travel agency promo posts", imgs: ["va-travel-1", "va-travel-2", "va-travel-3", "va-travel-4", "va-travel-5", "va-travel-6", "va-travel-7", "va-travel-8"],
    desc: "Promotional posts for travel packages, visas and tours with prices, inclusions and booking calls to action.",
    metric: "8 promo posts",
    tools: ["Canva", "Photo editing"],
    problem: "Travel offers need to show the destination, price and inclusions at a glance.",
    build: "Bright photo-led layouts with price badges, package details and contact strips.",
    result: "A flexible set of promo templates for tour and visa offers.",
  },
  {
    id: "funnel", cat: "GHL", tag: "GoHighLevel funnel", title: "Phoenix Asset Protection Checklist funnel", wide: true,
    imgs: ["funnel1", "funnel2", "funnel3"],
    desc: "A lead-magnet funnel for Valley Insurance Professionals: a free checklist opt-in that captures name, email and phone and drops leads straight into the CRM.",
    metric: "Live landing page, form and thank-you step", tools: ["GHL Funnels", "Forms", "CRM"],
    problem: "The agency needed a steady way to collect homeowner leads in Phoenix without cold calling.",
    build: "Two-step funnel with a checklist offer, trust section with Google rating, a lead form wired to tags and follow-up, and a clean thank-you page.",
    result: "A ready-to-run lead magnet the team can drive ads and social traffic to.",
  },
  {
    id: "winback", cat: "GHL", tag: "GoHighLevel automation", title: "VIP Lapsed Policyholder Win-Back",
    imgs: ["winback", "wflist"],
    desc: "A set of workflows that reaches out to lapsed policyholders, alerts the agent on replies and moves the pipeline automatically.",
    metric: "655 contacts enrolled · 124 replies routed", tools: ["GHL Workflows", "Pipelines", "SMS & Email"],
    problem: "Past customers were slipping away with no follow-up after their policy lapsed.",
    build: "Main win-back sequence, reply notification to the agent, pipeline-lost updates and a suppression workflow so bound customers stop receiving messages.",
    result: "655 lapsed policyholders enrolled and 124 prospect replies routed to the agent, organised in folders for lead management, follow-ups and reviews.",
  },
  {
    id: "roundrobin", cat: "GHL", tag: "GoHighLevel automation", title: "Auto Insurance Round Robin",
    imgs: ["roundrobin", "wf10", "wf8"],
    desc: "Facebook lead form to assigned agent, tag, call connect, notifications and a new opportunity, in one workflow.",
    metric: "Speed-to-lead with zero manual steps", tools: ["GHL Workflows", "Facebook Lead Ads", "Opportunities"],
    problem: "Facebook leads sat in the inbox until someone noticed them.",
    build: "Round-robin assignment, auto-tagging, call connect, in-app, email and internal alerts, opportunity creation, then hand-off into a multi-step follow-up workflow.",
    result: "Every Facebook lead is assigned and contacted the moment it comes in.",
  },
  {
    id: "website", cat: "GHL", tag: "GoHighLevel website", title: "Valley Insurance website",
    imgs: ["website"],
    desc: "An 11-page insurance website built in GHL: home, auto, home, flood, life and business insurance, quote, contact, about and legal pages.",
    metric: "11 pages with quote and contact forms", tools: ["GHL Websites", "Forms", "SEO"],
    problem: "The agency needed one site that explains every insurance line and captures quote requests.",
    build: "Consistent page template per insurance line, Get a Quote form, contact page, about page, privacy policy and terms.",
    result: "A complete website connected to the same CRM as the funnels and workflows.",
  },
  {
    id: "email", cat: "GHL", tag: "Email & blog", title: "Email campaigns and blog",
    imgs: ["email", "blogs"],
    desc: "Newsletter campaigns and SEO blog posts managed inside GHL marketing.",
    metric: "10,316 delivered · 16% open rate · 0 spam complaints", tools: ["GHL Email", "Blogs", "Templates"],
    problem: "The client wanted regular contact with leads and customers without a separate email tool.",
    build: "Campaign templates, list targeting and a publishing calendar for insurance blog articles.",
    result: "10,316 emails delivered across campaigns, with a 16% open rate and zero spam complaints.",
  },
  {
    id: "agency", cat: "GHL", tag: "Agency account", title: "GHL agency sub-account management",
    imgs: ["agency"],
    desc: "Day-to-day management of an agency's GoHighLevel sub-accounts for multiple client businesses.",
    metric: "Multiple client sub-accounts", tools: ["GHL Agency", "Snapshots", "Reporting"],
    problem: "An agency needed someone to keep client accounts organised and up to date.",
    build: "Sub-account setup, contacts and appointment tracking, and switching between client locations for builds and updates.",
    result: "Client accounts kept clean and ready for campaigns.",
  },
  {
    id: "n8nclip", cat: "Automations", tag: "n8n automation", title: "YouTube Shorts clipping engine", wide: true,
    imgs: ["n8nclip"],
    desc: "Paste a long YouTube video and this n8n workflow clips it into Shorts, exports them in high resolution, schedules them a day apart and logs everything in Google Sheets.",
    metric: "Long video → scheduled Shorts, hands-free", tools: ["n8n", "Klap API", "Blotato", "Google Sheets", "YouTube"],
    problem: "Turning long videos into Shorts by hand took hours every week.",
    build: "Form trigger, Klap analysis with status polling, high-res clip export, Blotato upload, YouTube scheduling and a Google Sheets log of every link and status.",
    result: "A repeatable content machine that fills a YouTube Shorts calendar from one link.",
  },
  {
    id: "jobhunter", cat: "Automations", tag: "n8n automation", title: "Job Hunter: alerts and cover letters",
    imgs: ["n8njob", "n8njob2"],
    desc: "An hourly n8n workflow that pulls jobs from five boards, matches them to my roles and drafts a cover letter for approval.",
    metric: "5 job boards checked every hour", tools: ["n8n", "AI", "Gmail"],
    problem: "Checking job boards manually meant missing new posts.",
    build: "RemoteOK, Jobstreet, LinkedIn, Indeed and OnlineJobs.ph combined, filtered by role, de-duplicated, capped per run, then an AI-drafted cover letter sent for approval.",
    result: "Only new, relevant jobs, each with a draft letter ready to send.",
  },
  {
    id: "fbads", cat: "Marketing", tag: "Facebook Ads", title: "Facebook Ads campaigns",
    imgs: ["fbads"],
    desc: "Running and monitoring Meta ad campaigns for lead generation, from setup to daily performance checks.",
    metric: "Multiple live lead campaigns", tools: ["Meta Ads Manager", "Lead forms"],
    problem: "The client needed consistent lead flow from paid social.",
    build: "Campaign and ad set setup, creative rotation, and daily checks on spend, reach and cost per result.",
    result: "Lead ads feeding directly into the GHL round-robin workflow.",
  },
  {
    id: "ga", cat: "Marketing", tag: "Analytics", title: "Google Analytics reporting",
    imgs: ["ga"],
    desc: "Tracking website traffic, sources and engagement in GA4 to guide content and ad decisions.",
    metric: "Traffic by source, city and channel", tools: ["Google Analytics 4"],
    problem: "The client couldn't see which channels drove website visits.",
    build: "GA4 reports on users, sessions by source and active users by city, checked against campaigns.",
    result: "Clear numbers to decide where to post and spend.",
  },
  {
    id: "smm", cat: "Marketing", tag: "Social media management", title: "Content calendar and tracker", wide: true,
    imgs: ["smmcal", "smmtrack"],
    desc: "Monthly content planning in Meta Planner, with a tracker for approvals and posting status across AI and UGC content.",
    metric: "Up to 100 pieces of content scheduled a day", tools: ["Meta Business Suite", "Google Sheets", "Canva"],
    problem: "Content was being made but nobody knew what was approved or posted.",
    build: "A shared tracker for drafts, approvals and links, plus a full month scheduled in Meta Planner.",
    result: "A clear pipeline from idea to published post.",
  },
  {
    id: "reel-carstory", cat: "Reels", tag: "Animated story", title: "Drive with Confidence story", imgs: ["reel-carstory"],
    video: "videos/reel-carstory.mp4",
    desc: "A 10-second animated auto-insurance story: the message types on over a top-down car and ends on a free-quote call to action with the agency's number.",
    metric: "9:16 story · 10 seconds",
    tools: ["Canva", "Motion graphics", "Brand kit"],
    problem: "The agency wanted a quick, eye-catching way to push free auto quotes.",
    build: "Animated text, road graphics and a call button timed to land in 10 seconds.",
    result: "A short story ad that drives people to call for a free auto quote.",
  },
  {
    id: "reel-sonia2", cat: "Reels", tag: "Social video reel", title: "VIP Better Price reel",
    imgs: ["reel-sonia2"], video: "videos/reel-sonia2.mp4",
    desc: "A 23-second reel where Sonia opens with 'Everyone wants a better price on insurance' and explains how VIP helps Arizona families understand their options.",
    metric: "9:16 reel · 23 seconds", tools: ["Higgsfield", "Claude", "Codex", "ElevenLabs", "Video editing", "Motion graphics", "Captions"],
    problem: "Valley Insurance Professionals needed a short introduction reel that answers the price question head-on.",
    build: "Text hook, animated logo reveal, step cards, word-by-word captions and a website end card over Sonia's delivery.",
    result: "A ready-to-post intro reel that sends viewers to valleyinsurancepros.com.",
  },
  {
    id: "reel-facts", cat: "Reels", tag: "Social video reel", title: "VIP Insurance Facts reel",
    imgs: ["reel-facts"], video: "videos/reel-facts.mp4",
    desc: "A 37-second vertical reel where Sonia shares a homeowners-insurance fact, with word-by-word captions, an animated notes card and a clear call to action.",
    metric: "9:16 reel · 37 seconds", tools: ["Higgsfield", "Claude", "Codex", "ElevenLabs", "Video editing", "Motion graphics", "Captions"],
    problem: "Valley Insurance Professionals needed short, trustworthy educational content for Facebook and Instagram.",
    build: "Edited the spokesperson footage with karaoke-style captions, a pop-up notes card for the fact, location and logo chips, and a website end card.",
    result: "A ready-to-post educational reel that points homeowners to valleyinsurancepros.com.",
  },
  {
    id: "reel-review", cat: "Reels", tag: "Social video reel", title: "VIP Coverage Review reel",
    imgs: ["reel-review"], video: "videos/reel-review.mp4",
    desc: "A 34-second reel asking homeowners when they last reviewed their coverage, with animated life-vs-coverage and checklist cards.",
    metric: "9:16 reel · 34 seconds", tools: ["Higgsfield", "Claude", "Codex", "ElevenLabs", "Video editing", "Motion graphics", "Captions"],
    problem: "Many clients never revisit their policies after big life changes.",
    build: "Bold captions over Sonia's delivery, a life-vs-coverage slider, 'time to review' checklist cards and a branded contact card.",
    result: "A scroll-stopping reel that invites past and new clients to book a policy review.",
  },
  {
    id: "reel-spatial", cat: "Reels", tag: "Social video reel", title: "VIP Spatial reel",
    imgs: ["reel-spatial"], video: "videos/reel-spatial.mp4",
    desc: "A 20-second walk-through reel in the office that ends in an animated explainer: new home + new car + growing family = new insurance needs.",
    metric: "9:16 reel · 20 seconds", tools: ["Higgsfield", "Claude", "Codex", "ElevenLabs", "Video editing", "Motion graphics", "Captions"],
    problem: "The agency wanted a more cinematic, personal way to introduce Sonia and the team.",
    build: "A moving office shot with clean captions and step cards, finishing in a motion-graphics equation and a logo end card.",
    result: "A polished brand reel that feels personal and ends with a clear follow prompt.",
  },
  {
    id: "reel-ugc", cat: "Reels", tag: "Social video reel", title: "VIP UGC Notes reel",
    imgs: ["reel-ugc"], video: "videos/reel-ugc.mp4",
    desc: "A 36-second UGC-style reel: Sonia talks to camera about buying a new home while a phone-notes checklist builds the 3 insurance questions to ask.",
    metric: "9:16 reel · 36 seconds", tools: ["Higgsfield", "Claude", "Codex", "ElevenLabs", "Video editing", "Motion graphics", "Captions"],
    problem: "Polished ads get skipped; the agency wanted content that feels like a real person giving advice.",
    build: "Natural talking-head edit with clean captions, pop-up question chips and an animated Notes-app checklist, ending on the VIP logo.",
    result: "An authentic, save-worthy reel that gives homebuyers a checklist to bring to their agent.",
  },
  {
    id: "reel-sonia", cat: "Reels", tag: "Social video reel", title: "VIP Options reel",
    imgs: ["reel-sonia"], video: "videos/reel-sonia.mp4",
    desc: "A 24-second reel where Sonia explains that insurance isn't really about your car or home, it's about knowing your options before you need them.",
    metric: "9:16 reel · 24 seconds", tools: ["Higgsfield", "Claude", "Codex", "ElevenLabs", "Video editing", "Motion graphics", "Captions"],
    problem: "The agency wanted to position VIP as advisors, not just policy sellers.",
    build: "Kinetic text hook, logo reveal, step cards, a Do/Don't 'Remember' card and word-by-word captions, closing on the website card.",
    result: "A clear, on-brand advice reel that drives viewers to valleyinsurancepros.com.",
  },
  {
    id: "ea-cal", cat: "EA", tag: "Calendar management", title: "Founder calendar and meeting management",
    imgs: ["ea-cal-1", "ea-cal-2", "ea-cal-3"],
    desc: "Running a US-based founder's week across Philippine and Florida time zones: daily standups, client calls, candidate pre-screens and events.",
    metric: "2 time zones, PH and Florida", tools: ["Google Calendar", "Booking pages", "Gmail"],
    problem: "The founder's days were packed with calls, interviews and events that kept clashing.",
    build: "Booked and color-coded every meeting, blocked pre-screening slots, set up a 30-minute booking page and kept both time zones visible.",
    result: "A clear, conflict-free week the founder could run from one calendar. Details pixelated for privacy.",
  },
  {
    id: "ea-out", cat: "EA", tag: "Lead outreach", title: "Prospecting and cold email outreach",
    imgs: ["ea-out-1", "ea-out-2"],
    desc: "Finding decision-makers in Apollo and sending personalized cold emails offering the agency's virtual assistant services.",
    metric: "100+ outbound emails a day", tools: ["Apollo", "Gmail", "Google Sheets"],
    problem: "The agency needed a steady flow of new business owners to talk to.",
    build: "Saved and enriched prospect lists in Apollo, then sent personalized emails with a short intro and candidate profiles attached.",
    result: "Daily outreach that kept the sales calendar full. Names pixelated for privacy.",
  },
  {
    id: "ea-rec", cat: "EA", tag: "Recruitment admin", title: "Applicant tracking and resume filing",
    imgs: ["ea-rec-1", "ea-rec-2", "ea-rec-3"],
    desc: "Tracking VA applicants by niche and skills, filing every resume in Google Drive and moving candidates through a Trello hiring board.",
    metric: "Batches of applicants tracked end to end", tools: ["Google Sheets", "Google Drive", "Trello"],
    problem: "Applicants came in from many job boards and were easy to lose track of.",
    build: "One tracker with niche, GHL and Canva skill checkboxes and CV links, resume folders by batch, and a board from applied to onboarded.",
    result: "Every candidate findable in seconds and ready to send to clients. Names and contacts pixelated for privacy.",
  },
  {
    id: "ea", cat: "EA", tag: "Executive assistant", title: "Ascend Crew hiring and operations",
    imgs: ["trello"],
    desc: "Recruiting, screening and scheduling Virtual Assistant candidates, plus outreach and CRM work for an agency founder.",
    metric: "100+ outbound emails a day", tools: ["Trello", "Google Calendar", "Gmail", "Apollo"],
    problem: "The founder needed a steady pipeline of qualified VAs and less admin on her plate.",
    build: "Hiring board from applied to training, pre-screening calls on the calendar, candidate database updates and daily outreach.",
    result: "A smooth recruitment pipeline and more time for the founder. Names blurred for privacy.",
  },
];

export const CATS: [string, string][] = [
  ["All", "All work"], ["GHL", "GoHighLevel"], ["Automations", "Automations"],
  ["Marketing", "Marketing"], ["Reels", "Reels"], ["Design", "Graphic design"], ["EA", "Executive assistant"],
];

export const BRANDS = [
  "Valley Insurance Professionals", "Ascend Crew", "YVS Global Outsourcing",
  "Yellow Bus Line", "eBay jersey store", "Real estate teams", "Agency founders",
];

export const STATS = [
  { value: 100, prefix: "", suffix: "+", label: "qualified leads a week from social media" },
  { value: 20, prefix: "+", suffix: "%", label: "client acquisition at YVS Global" },
  { value: 30, prefix: "+", suffix: "%", label: "engagement from newsletters" },
  { value: 655, prefix: "", suffix: "", label: "contacts in one GHL win-back workflow" },
];

export const SERVICES = [
  { t: "GoHighLevel & automation", d: "Funnels, websites and workflows set up so leads get captured and followed up automatically.", l: ["Funnels, forms and landing pages", "Workflows, pipelines and tags", "Email campaigns and blogs", "n8n automations"] },
  { t: "Digital marketing & content", d: "Social media that brings in leads, not just likes.", l: ["Content calendars and scheduling", "Graphics, carousels and video edits", "Facebook Ads and GA4 reporting", "Newsletters and DM sales scripts"] },
  { t: "Executive & operations support", d: "The admin that keeps your day running, handled reliably.", l: ["Calendar and inbox management", "Recruiting and candidate screening", "Lead outreach and follow-ups", "CRM updates and reporting"] },
];

export const STACK: [string, string[]][] = [
  ["CRM & funnels", ["GoHighLevel", "HubSpot", "Salesforce", "Zoho CRM"]],
  ["AI & automation", ["n8n", "ChatGPT", "Claude", "Codex", "Gemini", "Copilot", "Higgsfield", "ElevenLabs", "Groq", "MailMeteor"]],
  ["Social & content", ["Meta Business Suite", "Hootsuite", "Buffer", "Later", "Sprout Social"]],
  ["Design & video", ["Canva", "Figma", "Photoshop", "Illustrator", "CapCut"]],
  ["Productivity", ["Google Workspace", "Microsoft Office", "Notion", "Trello", "Asana", "ClickUp", "Monday.com"]],
  ["Communication", ["Slack", "Zoom", "Teams", "Google Meet", "WhatsApp", "Calendly"]],
  ["Web & IT", ["HTML", "CSS", "JavaScript", "PHP", "MySQL"]],
];

export const JOBS: { when: string; role: string; org: string; points: string[] }[] = [
  { when: "2025 – 2026", role: "Executive Assistant", org: "Ascend Crew", points: ["Built and optimised GHL sales funnels for lead capture and nurturing", "Sent and managed 100+ outbound emails a day for recruitment and business development", "Created and scheduled up to 100 pieces of content daily", "Recruited and screened VA candidates and coordinated interviews"] },
  { when: "2024 – 2025", role: "Digital Marketing Specialist", org: "YVS Global Outsourcing", points: ["Social media that brought in 100 high-quality leads a week", "Strategies that raised client acquisition by 20%", "Newsletters that lifted engagement by 30%", "GHL funnels that increased conversions and sign-ups"] },
  { when: "2022 – 2024", role: "Operations & Multimedia Support", org: "Yellow Bus Co.", points: ["Technical support for office systems and internet", "Photo and video edits for marketing", "Layouts and visual assets for print and social"] },
  { when: "2021 – 2022", role: "Multimedia Support", org: "Municipal Environment & Natural Resources Office", points: ["Photo and video for environmental campaigns", "Visual materials for public awareness programs"] },
  { when: "2019 – 2021", role: "Hotel Admin Support", org: "Ritz Hotel at Garden Oases", points: ["Guest records, bookings and data entry", "Front and back office admin support"] },
];

export const QUOTES = [
  { q: "He is very responsive and that's very important. He helped me over the weekend with the presentation.", who: "Jonathan", role: "Founder, Ascend Crew, about my work as Executive Assistant" },
  { q: "This looks amazing. I think all are great. I like all of them!", who: "Efrain Valdez", role: "eBay store owner, about the jersey product mockups" },
  { q: "eBay work looks great! Kudos to you, Issa.", who: "Melissa", role: "CEO, Ascend Crew, sharing client feedback on the eBay store work" },
];


export const CONTACT = {
  email: "isagani.support@gmail.com",
  phone: "+63 948 654 3948",
  whatsapp: "https://wa.me/639486543948",
  canva: "https://portfolio-isaganig.my.canva.site/",
  location: "South Cotabato, Philippines · remote worldwide",
};
