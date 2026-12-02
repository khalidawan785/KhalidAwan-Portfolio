const img = (name) => `/images/projects/sites/${name}.jpg`;

export const projects = [
  {
    id: 1,
    title: "ClaimMax RCM",
    description:
      "Medical billing company website for a California-based RCM provider serving practices in all 50 states, with lead capture and free-analysis forms.",
    image: img("claimmaxrcm-com"),
    category: "WordPress",
    technologies: ["WordPress", "Elementor", "SEO", "Lead Forms"],
    demoUrl: "https://claimmaxrcm.com/",
  },
  {
    id: 2,
    title: "One O Seven RCM",
    description:
      "Texas-based medical billing company website with service pages, consultation booking, and conversion-focused landing sections.",
    image: img("oneosevenrcm-com"),
    category: "WordPress",
    technologies: ["WordPress", "Elementor", "SEO", "Lead Forms"],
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

export const categories = ['All', 'WordPress', 'E-commerce', 'React & Next.js', 'Framer'];
