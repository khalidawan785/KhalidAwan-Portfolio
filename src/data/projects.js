const img = (name) => `/images/projects/sites/${name}.jpg`;

const app = (name) => `/images/projects/apps/${name}.jpg`;

// AI and automation tools. Screenshots use demo data only.
const automationProjects = [
  {
    id: 101,
    title: "Lead Intelligence",
    description:
      "B2B lead discovery and email outreach platform for US healthcare: finds practices, verifies their websites and contacts, scores leads and runs approved campaigns.",
    image: app("lead-intelligence"),
    category: "AI & Automation",
    technologies: ["Python", "FastAPI", "React", "TypeScript", "SQLite"],
    steps: [
      "Import practices and doctors from the NPI registry, CMS files or your own CSV and Excel lists.",
      "Find the official website of each practice and crawl its contact, about and team pages for published emails and phone numbers.",
      "Match the website to the practice by phone, ZIP, city and name. Unclear matches go to a review queue.",
      "Check emails, merge duplicates and give every lead a score out of 100 with a written reason.",
      "Build a campaign by state and specialty, add up to three follow-ups, send a test and approve it.",
      "Read replies in the same dashboard. A reply stops the follow-ups for that practice.",
    ],
    features: [
      "Imports providers from the public NPI registry, CMS data and CSV or Excel files",
      "Polite website crawler that respects robots.txt and per-site rate limits",
      "Matches every website to the practice by phone, ZIP, city and name before using a contact",
      "Email domain checks, duplicate review and a configurable 100-point lead score",
      "Campaigns with follow-ups, sending limits, reply inbox and opt-out handling; nothing is sent before approval",
      "CRM with tasks, call list and pipeline",
    ],
    safeguards: [
      "Only one address per practice, with a 30-day gap between campaigns",
      "Daily limits, sending hours and a pause between emails",
      "Automatic pause after a complaint or too many bounces",
      "Unsubscribe replies go to a global do-not-contact list",
    ],
  },
  {
    id: 102,
    title: "Story Bot Studio",
    description:
      "Multi-channel YouTube automation: writes scripts, generates voice-over, renders captioned videos and thumbnails, checks quality and uploads on schedule.",
    image: app("story-bot-studio"),
    category: "AI & Automation",
    technologies: ["Python", "Flask", "Gemini", "FFmpeg", "YouTube API", "GitHub Actions"],
    steps: [
      "Choose a channel, such as kids learning, crime, horror, motivation or world trending.",
      "Gemini writes the script. The kids channel uses its own bank of 1,203 learning topics.",
      "Microsoft Edge TTS records the voice-over in the voice set for that channel.",
      "FFmpeg renders the video with camera motion, crossfades, captions, music and subtitles.",
      "The bot makes a thumbnail that matches the topic, plus the title, description and tags.",
      "The video is uploaded to the YouTube account linked to that channel.",
    ],
    features: [
      "Each channel has its own genre, voice, visual style and YouTube account",
      "World Trending mode picks topics from Google Trends and news feeds",
      "Renders Shorts and long videos with motion, captions, music and subtitles",
      "Video QA checks script, facts, footage and render before anything is published",
      "SEO, thumbnail, competitor and growth tools in one dashboard",
      "Daily production runs in the cloud through GitHub Actions",
    ],
    safeguards: [
      "Every channel has a separate YouTube login, so content never crosses over",
      "Trending scripts are based on real headlines, and the prompt forbids invented quotes and numbers",
      "Topics already covered are remembered and skipped",
      "Failed uploads go to a retry queue",
    ],
  },
  {
    id: 103,
    title: "SocialRank AI",
    description:
      "Multi-workspace SEO, content and social media operations platform where every metric shows its source and nothing is published without approval.",
    image: app("socialrank-ai"),
    category: "AI & Automation",
    technologies: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Celery", "Docker"],
    steps: [
      "Create a workspace, add websites and invite the team.",
      "Connect data sources and social accounts.",
      "Research keywords and competitors, then audit the site for SEO problems.",
      "Write articles, posts and videos in the content studio.",
      "Approve the content and place it on the publishing calendar.",
      "Follow the results in the analytics pages and in the publishing log.",
    ],
    features: [
      "Workspaces with team roles, invitations and an audit log",
      "AI Content Studio for Facebook, YouTube and TikTok posts",
      "Keyword research, competitor tracking and an expert SEO audit",
      "Publishing calendar and queue protected against duplicate posts",
      "Public API with scoped keys, quotas and usage logs",
      "Bot Hub to connect external bots, webhooks and workflows",
    ],
    safeguards: [
      "Five roles: owner, admin, editor, analyst and viewer",
      "Data that is not measured is shown as unavailable, never estimated",
      "Passwords, tokens and API keys are hashed or encrypted",
      "Every important action is written to an audit log",
    ],
  },
  {
    id: 104,
    title: "Provider Finder Pro",
    description:
      "Windows desktop app for healthcare outreach: searches the NPI registry, finds provider websites and emails, and manages email campaigns.",
    image: app("provider-finder-pro"),
    category: "AI & Automation",
    technologies: ["Python", "PyQt6", "SQLite", "Supabase", "Chrome Extension"],
    steps: [
      "Search the NPI registry by state, specialty, city or NPI number.",
      "The app finds the official website of each provider and collects the email addresses on it.",
      "Emails are checked before they are used.",
      "Write the campaign and its follow-ups, then connect an SMTP mailbox.",
      "Emails go out with random pauses between them.",
      "Replies and bounces are detected and shown on the dashboard.",
    ],
    features: [
      "Provider search by state, specialty, city or NPI number",
      "Website and email finder with email verification",
      "Campaigns with follow-ups, reply and bounce detection and a suppression list",
      "License system with per-key email quotas and an admin panel",
      "Companion Chrome extension that extracts emails and fills contact forms",
      "Shipped as a one-click Windows installer",
    ],
    safeguards: [
      "Every license key has its own email quota and works on one computer",
      "The quota is counted on the server, not on the user's computer",
      "The admin sees the usage of every client",
      "People on the suppression list are never emailed again",
    ],
  },
  {
    id: 105,
    title: "AI Video Studio",
    description:
      "Text-to-video SaaS prototype with styles, credits, plans, a public gallery and an admin panel, routing each job to the cheapest available video model.",
    image: app("ai-video-studio"),
    category: "AI & Automation",
    technologies: ["Next.js", "FastAPI", "SQLite", "FFmpeg", "Google Colab"],
    steps: [
      "Sign up with email, Google or a phone code.",
      "Write a prompt, then pick a style, format and quality.",
      "The credits for the clip are reserved when the job is submitted.",
      "The router sends the job to the cheapest model that is online and moves to the next one if it fails.",
      "Watch the progress, preview the clip and download it as MP4.",
      "The admin can feature good clips in the public gallery.",
    ],
    features: [
      "Prompt, style, format and quality controls for each clip",
      "Model router with fallback across Wan, LTX and premium API providers",
      "Credit ledger that reserves on submit and refunds failed jobs once",
      "Email, Google and phone sign-in",
      "Admin panel for users, jobs, costs and gallery",
      "Prototype: without a connected AI model it renders demo clips",
    ],
    safeguards: [
      "Clicking twice never charges twice",
      "A failed job gives the credits back one time",
      "Private videos open only through signed links that expire",
      "A daily budget stops new jobs when spending gets too high",
    ],
  },
  {
    id: 106,
    title: "Bot Hub",
    description:
      "One control panel for several video bots: start, stop and update each bot, with separate logins, data and repositories for every one.",
    image: app("bot-hub"),
    category: "AI & Automation",
    technologies: ["Python", "Flask", "GitHub API", "GitHub Actions"],
    steps: [
      "Open one page and see a tab for every video bot.",
      "Start, restart or stop a bot and open its log from the same screen.",
      "Create a new bot from the master code with its own login, data and repository.",
      "Test an update as a dry run, then send it to all bots.",
      "Check the GitHub Actions status of each bot.",
    ],
    features: [
      "Every bot dashboard in one browser page, one tab per bot",
      "Creates a new bot from the master code without copying any secrets",
      "Updates all bots from the master with a dry run and backup first",
      "Shows the GitHub Actions status of each bot",
      "Includes 3D explainer and stick-figure video styles",
    ],
    safeguards: [
      "Passwords and keys are never copied into a new bot",
      "A backup is made before every update",
      "Each bot keeps its own data, so one problem does not affect the others",
    ],
  },
  {
    id: 107,
    title: "GrowPilot AI",
    description:
      "Integration API that turns YouTube growth and SEO briefs into approved video jobs and hands them safely to the video bot.",
    image: app("growpilot-ai"),
    category: "AI & Automation",
    technologies: ["Python", "FastAPI", "REST API", "Webhooks", "HMAC"],
    steps: [
      "Research on YouTube topics becomes a content brief.",
      "The brief becomes a video job that waits for approval, or runs in autopilot mode.",
      "A connector inside the video bot asks for new jobs and claims one at a time.",
      "The video bot produces and publishes the video with its own tools.",
      "The connector sends the status and the video link back to GrowPilot.",
    ],
    features: [
      "Content briefs become jobs that can be approved, rejected or cancelled",
      "Autopilot mode with pause and resume",
      "Pull-based connector with signed requests and job leases",
      "Duplicate protection, webhooks and a full audit trail",
      "Automated tests for the API, signing and connector",
    ],
    safeguards: [
      "Every request is signed with HMAC",
      "A job is leased to one worker, so two bots never make the same video",
      "Autopilot can be paused at any time",
      "Settings that could not be applied are reported, not hidden",
    ],
  },
  {
    id: 108,
    title: "Amazon to eBay Research Bot",
    description:
      "Product research tool that matches Amazon products with eBay listings, estimates fees and shows only the profitable ones.",
    image: app("product-research-bot"),
    category: "AI & Automation",
    technologies: ["Python", "JavaScript", "eBay API", "Amazon PA-API", "SerpAPI"],
    steps: [
      "Choose a country, category or keyword.",
      "The bot collects Amazon products and searches eBay for the same items.",
      "Each pair gets a match score based on the product details and image.",
      "Marketplace fees, profit and ROI are calculated with your own fee settings.",
      "Filter the results and export the good ones to CSV.",
    ],
    features: [
      "Supports US, UK, Canada, Germany and Australia",
      "Filters by profit, ROI, match score, rating and reviews",
      "Product match scoring with image comparison",
      "Editable marketplace fee settings",
      "CSV export of results",
      "Research only: no automatic ordering or fulfilment",
    ],
    safeguards: [
      "Uses the official eBay and Amazon APIs when keys are added",
      "Runs on sample data without any paid API",
      "Research only, with no automatic ordering",
    ],
  },
];

export const projects = [
  ...automationProjects,
  {
    id: 1,
    title: "ClaimMax RCM",
    description:
      "Medical billing company website for a California-based RCM provider serving practices in all 50 states, with lead capture and free-analysis forms.",
    image: img("claimmaxrcm-com"),
    category: "React & Next.js",
    technologies: ["Next.js", "React.js", "SEO", "Lead Forms"],
    demoUrl: "https://claimmaxrcm.com/",
  },
  {
    id: 2,
    title: "One O Seven RCM",
    description:
      "Texas-based medical billing company website with service pages, consultation booking, and conversion-focused landing sections.",
    image: img("oneosevenrcm-com"),
    category: "React & Next.js",
    technologies: ["Next.js", "React.js", "SEO", "Lead Forms"],
    demoUrl: "https://oneosevenrcm.com/",
  },
  {
    id: 3,
    title: "GL Peptides",
    description:
      "E-commerce store for research-grade peptides with product catalog, lab results, and a smooth WooCommerce checkout.",
    image: img("glpeptides-is"),
    category: "E-commerce",
    technologies: ["WordPress", "WooCommerce", "Elementor", "Payments"],
    demoUrl: "https://glpeptides.is/",
  },
  {
    id: 4,
    title: "Punjabi Fit Couple Merch",
    description:
      "Merchandise store for a fitness brand with product collections, cart, and secure WooCommerce checkout.",
    image: img("punjabifitcouplemerch-com"),
    category: "E-commerce",
    technologies: ["WordPress", "WooCommerce", "Elementor"],
    demoUrl: "https://punjabifitcouplemerch.com/",
  },
  {
    id: 5,
    title: "1 Level Up",
    description:
      "Fintech landing website for a business spending card platform with a premium dark design and clear calls to action.",
    image: img("1levelupppc-com"),
    category: "WordPress",
    technologies: ["WordPress", "Elementor", "Custom CSS"],
    demoUrl: "https://1levelupppc.com/",
  },
  {
    id: 6,
    title: "Angsa Robotics",
    description:
      "Corporate website for a green robotics company with video hero, product showcase, careers, and multilingual content.",
    image: img("angsa-robotics-com"),
    category: "WordPress",
    technologies: ["WordPress", "Elementor", "Multilingual"],
    demoUrl: "https://angsa-robotics.com/",
  },
  {
    id: 7,
    title: "Stiggma",
    description:
      "Website for an engagement automation agency helping coaches and creators turn DMs and comments into revenue.",
    image: img("stiggma-com"),
    category: "WordPress",
    technologies: ["WordPress", "Elementor", "Automation"],
    demoUrl: "https://stiggma.com/",
  },
  {
    id: 8,
    title: "Momentum Hub",
    description:
      "Swedish e-commerce education community website with membership sign-up and conversion-focused sections.",
    image: img("momentumhub-eu"),
    category: "WordPress",
    technologies: ["WordPress", "Elementor", "Landing Page"],
    demoUrl: "https://momentumhub.eu/",
  },
  {
    id: 9,
    title: "PressX",
    description:
      "Landing website for a global crypto exchange with sign-up capture, token, and prediction market sections.",
    image: img("pressx-dummylynx-com"),
    category: "WordPress",
    technologies: ["WordPress", "Elementor", "Custom CSS"],
    demoUrl: "https://pressx.dummylynx.com/",
  },
  {
    id: 10,
    title: "Golden Line AI",
    description:
      "Website for an AI software company serving governments and enterprises in Qatar and the Gulf.",
    image: img("goldenlineai-com"),
    category: "React & Next.js",
    technologies: ["Next.js", "React.js", "Headless WordPress"],
    demoUrl: "https://goldenlineai.com/",
  },
  {
    id: 11,
    title: "SixthWest",
    description:
      "Website for a cloud, server, network, and AI infrastructure company with a bold, technical design.",
    image: img("sixthwest-com"),
    category: "React & Next.js",
    technologies: ["Next.js", "React.js", "Tailwind CSS"],
    demoUrl: "https://sixthwest.com/",
  },
  {
    id: 12,
    title: "Palermo Financial",
    description:
      "Website for a Florida private real estate lender offering bridge, refinance, and construction financing.",
    image: img("palermofinancial-com"),
    category: "React & Next.js",
    technologies: ["React.js", "Vite", "Tailwind CSS"],
    demoUrl: "https://palermofinancial.com/",
  },
  {
    id: 13,
    title: "Valley Fulfillment",
    description:
      "Website for an Arizona 3PL fulfillment company serving e-commerce brands, with an instant quote flow.",
    image: img("shipwithvalley-com"),
    category: "React & Next.js",
    technologies: ["React.js", "Vite", "Integrations"],
    demoUrl: "https://shipwithvalley.com/",
  },
  {
    id: 14,
    title: "CloudWise",
    description:
      "SaaS landing page for a remote team task management tool with features, benefits, pricing, and testimonials.",
    image: img("cloudwise-framer-website"),
    category: "Framer",
    technologies: ["Framer", "UI/UX", "Animations"],
    demoUrl: "https://cloudwise.framer.website/",
  },
];

export const categories = ['All', 'AI & Automation', 'WordPress', 'E-commerce', 'React & Next.js'];
