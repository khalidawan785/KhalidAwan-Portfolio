const img = (name) => `/images/projects/sites/${name}.jpg`;

const app = (name) => `/images/projects/apps/${name}.jpg`;

// AI and automation tools. Screenshots use demo data only.
export const automationProjects = [
  {
    id: 101,
    title: "Lead Intelligence",
    description:
      "B2B lead discovery and email outreach platform for US healthcare: finds practices, verifies their websites and contacts, scores leads and runs approved campaigns.",
    image: app("lead-intelligence"),
    category: "AI & Automation",
    technologies: ["Python", "FastAPI", "React", "TypeScript", "SQLite"],
    features: [
      "Imports providers from the public NPI registry, CMS data and CSV or Excel files",
      "Polite website crawler that respects robots.txt and per-site rate limits",
      "Matches every website to the practice by phone, ZIP, city and name before using a contact",
      "Email domain checks, duplicate review and a configurable 100-point lead score",
      "Campaigns with follow-ups, sending limits, reply inbox and opt-out handling; nothing is sent before approval",
      "CRM with tasks, call list and pipeline",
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
    features: [
      "Each channel has its own genre, voice, visual style and YouTube account",
      "World Trending mode picks topics from Google Trends and news feeds",
      "Renders Shorts and long videos with motion, captions, music and subtitles",
      "Video QA checks script, facts, footage and render before anything is published",
      "SEO, thumbnail, competitor and growth tools in one dashboard",
      "Daily production runs in the cloud through GitHub Actions",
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
    features: [
      "Workspaces with team roles, invitations and an audit log",
      "AI Content Studio for Facebook, YouTube and TikTok posts",
      "Keyword research, competitor tracking and an expert SEO audit",
      "Publishing calendar and queue protected against duplicate posts",
      "Public API with scoped keys, quotas and usage logs",
      "Bot Hub to connect external bots, webhooks and workflows",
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
    features: [
      "Provider search by state, specialty, city or NPI number",
      "Website and email finder with email verification",
      "Campaigns with follow-ups, reply and bounce detection and a suppression list",
      "License system with per-key email quotas and an admin panel",
      "Companion Chrome extension that extracts emails and fills contact forms",
      "Shipped as a one-click Windows installer",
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
    features: [
      "Prompt, style, format and quality controls for each clip",
      "Model router with fallback across Wan, LTX and premium API providers",
      "Credit ledger that reserves on submit and refunds failed jobs once",
      "Email, Google and phone sign-in",
      "Admin panel for users, jobs, costs and gallery",
      "Prototype: without a connected AI model it renders demo clips",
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
    features: [
      "Every bot dashboard in one browser page, one tab per bot",
      "Creates a new bot from the master code without copying any secrets",
      "Updates all bots from the master with a dry run and backup first",
      "Shows the GitHub Actions status of each bot",
      "Includes 3D explainer and stick-figure video styles",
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
    features: [
      "Content briefs become jobs that can be approved, rejected or cancelled",
      "Autopilot mode with pause and resume",
      "Pull-based connector with signed requests and job leases",
      "Duplicate protection, webhooks and a full audit trail",
      "Automated tests for the API, signing and connector",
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
    features: [
      "Supports US, UK, Canada, Germany and Australia",
      "Filters by profit, ROI, match score, rating and reviews",
      "Product match scoring with image comparison",
      "Editable marketplace fee settings",
      "CSV export of results",
      "Research only: no automatic ordering or fulfilment",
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
