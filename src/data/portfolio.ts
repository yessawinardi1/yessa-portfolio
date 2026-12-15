export const PERSONAL_INFO = {
  name: "Yessa Fazrya Winardi",
  shortName: "Yessa Winardi",
  role: "Digital Marketing & Content Strategist",
  tagline:
    "Turning audience insights into high-performing digital campaigns, short-form video growth, and memorable brand experiences.",
  location: "Bandung, West Java, Indonesia",
  email: "yessawinardi1@gmail.com",
  phoneDisplay: "+62 882-2221-5880",
  phoneRaw: "088222215880",
  whatsappUrl: "https://wa.me/628822215880",
  linkedinUrl: "https://www.linkedin.com/in/yessa-winardi-15016924b",
  linkedinHandle: "linkedin.com/in/yessa-winardi-15016924b",
  instagramUrl: "https://www.instagram.com/yessawinardi1",
  instagramHandle: "@yessawinardi1",
  cvUrl: "/docs/CV-Yessa-Fazrya-Winardi.pdf",
  portraitUrl: "/images/hero-portrait.jpg",
};

export const HERO_METRICS = [
  {
    value: "+1,067%",
    label: "Instagram Impressions Surge",
    context: "Auto2000 Soekarno-Hatta (807k+ unique accounts)",
  },
  {
    value: "12.5M+",
    label: "Cumulative TikTok Views",
    context: "Data-driven short-form video campaigns",
  },
  {
    value: "600+",
    label: "Live Viewers / Session",
    context: "TikTok LIVE host & interactive commerce",
  },
  {
    value: "3.90",
    label: "Academic GPA (4.00)",
    context: "Telkom University · BI Scholarship Awardee",
  },
];

export const ABOUT_CONTENT = {
  eyebrow: "About Me",
  headline: "Bridging strategic marketing analysis with creative execution.",
  paragraphs: [
    "I am an undergraduate Business Administration student at Telkom University (GPA 3.90/4.00) with a strong foundation from my Diploma in Marketing Management (GPA 3.92/4.00). My work sits at the intersection of data-driven growth marketing, social media management, and creative storytelling.",
    "Across corporate automotive marketing at PT Astra International Tbk (Auto2000), digital agency campaigns at Ko+Lab and Ngolab Holding, and student leadership in Bank Indonesia's Generasi Baru Indonesia (GenBI), I focus on building content systems that earn real attention and measurable business outcomes.",
    "Beyond digital channels, I actively contribute as a Teaching Assistant at Telkom University, mentor student competition teams, and support large-scale campus and alumni events—bringing both analytical discipline and on-the-ground execution to every project.",
  ],
  pillars: [
    {
      title: "Data-Driven Growth",
      description:
        "Translating platform analytics, trend research, and paid media testing (Meta & TikTok Ads) into measurable reach and qualified leads.",
    },
    {
      title: "End-to-End Content",
      description:
        "Owning the creative pipeline from concept, copywriting, and AI-assisted visual design to shooting, editing, and TikTok LIVE hosting.",
    },
    {
      title: "Stakeholder & Event Execution",
      description:
        "Coordinating KOL visits, corporate liaisons, on-site live reporting, and cross-divisional event operations with clarity and poise.",
    },
  ],
};

export interface SkillGroup {
  category: string;
  subtitle: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Digital Marketing & Growth",
    subtitle: "Strategy, acquisition & analytics",
    items: [
      "Digital Marketing Strategy",
      "Social Media Management",
      "Content Strategy & Calendars",
      "Paid Ads (Meta & TikTok Ads)",
      "KOL Management",
      "Audience & Trend Research",
    ],
  },
  {
    category: "Content & Production",
    subtitle: "Creative storytelling & live media",
    items: [
      "Short-Form Video Production",
      "Copywriting & Brand Voice",
      "Live Streaming Production",
      "Photography & Videography",
      "Visual & Poster Design",
      "AI-Assisted Creative Direction",
    ],
  },
  {
    category: "Platforms & Tools",
    subtitle: "Everyday marketing & creative stack",
    items: [
      "Meta Business Suite",
      "TikTok Creative Center & Shop",
      "Canva & CapCut",
      "Generative AI Tools (ChatGPT, Runway)",
      "Google Trends & Workspace",
      "Microsoft Office Suite",
    ],
  },
  {
    category: "Professional & Communication",
    subtitle: "Leadership, teaching & collaboration",
    items: [
      "Public Speaking & MC Hosting",
      "Event Coordination & Logistics",
      "Corporate Liaison & PR",
      "Academic Mentoring & Grading",
      "Bahasa Indonesia (Native)",
      "English (Professional Working)",
    ],
  },
];

export const CERTIFICATIONS = [
  {
    title: "AI-Driven Digital Marketing Certification V1.4",
    issuer: "Lensetek International, LLC (Colorado, US)",
    year: "2026",
  },
  {
    title: "Next-Gen Marketing Communication Practitioner",
    issuer: "Lensetek International, LLC (Colorado, US)",
    year: "2025 – 2027",
  },
  {
    title: "TikTok Shop Live Streaming Training",
    issuer: "TikTok Shop",
    year: "2023",
  },
  {
    title: "Digital Marketing, Entrepreneurship & Public Speaking",
    issuer: "Professional Training & Personal Development Series",
    year: "2023 – 2025",
  },
];

export type ProjectCategory =
  | "All"
  | "Campaigns & Growth"
  | "AI & Content"
  | "Design & Strategy";

export interface ProjectItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  category: Exclude<ProjectCategory, "All">;
  summary: string;
  highlights: string[];
  metrics?: string[];
  tools: string[];
  image: string;
  gallery?: { src: string; caption: string }[];
  links?: { label: string; url: string }[];
}

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "auto2000-campaign",
    title: "Auto2000 Digital Channels & Short-Form Video Growth",
    organization: "PT Astra International Tbk (Auto2000 Soekarno-Hatta)",
    period: "Feb – Jun 2026",
    category: "Campaigns & Growth",
    summary:
      "Managed official dealership channels across Instagram, TikTok, and Facebook Marketplace to scale organic reach, drive showroom interest, and convert viewers into qualified automotive leads.",
    highlights: [
      "Produced 87 short-form videos on TikTok with a peak single-video reach of 139k views, including a Toyota Hilux Rangga spotlight reaching 31.9k+ organic views.",
      "Delivered a 1,067% surge in Instagram impressions (807k+ unique accounts reached, 1.53M+ 90-day views) and generated 4 qualified vehicle sales leads.",
      "Hosted high-performing TikTok LIVE sessions averaging 600+ viewers per session and coordinated local KOL visits and test-drive logistics.",
    ],
    metrics: ["+1,067% IG Impressions", "87 TikTok Videos", "139k Peak Views"],
    tools: [
      "Instagram Reels",
      "TikTok & TikTok LIVE",
      "Facebook Marketplace",
      "CapCut",
      "KOL Coordination",
    ],
    image: "/images/auto2000-insights.png",
    gallery: [
      {
        src: "/images/auto2000-insights.png",
        caption: "Auto2000 Instagram 90-day Insights: 1.53M+ views & 4,521 profile visits",
      },
      {
        src: "/images/auto2000-reel-1.jpg",
        caption: "Auto2000 Soekarno-Hatta Instagram Reel production",
      },
      {
        src: "/images/auto2000-reel-2.jpg",
        caption: "Automotive storytelling & promotional Reel",
      },
    ],
    links: [
      {
        label: "Watch Reel #1",
        url: "https://www.instagram.com/reel/DYEr1RUz2WI/?stkn=enJsbjA4Mnc3cDk=",
      },
      {
        label: "Watch Reel #2",
        url: "https://www.instagram.com/reel/DVxvPg3E5Ar/?stkn=MXdjYTRvN2o3M29qdQ==",
      },
    ],
  },
  {
    id: "auto2000-video-award",
    title: '1st Place — Auto2000 Internal Video Competition ("Hangat Bersama")',
    organization: "Auto2000 Soekarno-Hatta (T251)",
    period: "2026",
    category: "AI & Content",
    summary:
      "Served as Solo Content Creator for Auto2000 Soekarno-Hatta's entry in the national FIRST internal video competition, winning 1st Place across participating branches.",
    highlights: [
      "Owned end-to-end video production from initial concept development and storyboarding to on-site shooting and final post-production editing.",
      "Translated branch culture and customer hospitality values into an engaging narrative that stood out to the national judging panel.",
    ],
    metrics: ["1st Place Winner", "End-to-End Solo Production"],
    tools: ["Storyboarding", "Videography", "CapCut", "Creative Direction"],
    image: "/images/auto2000-award.jpg",
    gallery: [
      {
        src: "/images/auto2000-award.jpg",
        caption: '1st Place Winner Announcement — "Hangat Bersama" (Auto2000 Bandung Soekarno-Hatta)',
      },
    ],
  },
  {
    id: "kampung-sorgum-ai",
    title: "Kampung Sorgum — AI Visual Campaign & Animated Storytelling",
    organization: "Ko+Lab & Telkom Indonesia Partnership",
    period: "Sep 2024 – Jun 2025",
    category: "AI & Content",
    summary:
      "Created an AI-powered visual poster series and animated educational content celebrating local Indonesian sorghum products for global-minded audiences.",
    highlights: [
      "Combined generative AI workflows with brand art direction to produce cohesive campaign posters, food photography visuals, and character-led animations.",
      "Designed promotional assets supporting corporate partnerships and digital marketing initiatives under Ko+Lab.",
    ],
    metrics: ["AI Poster & Animation Suite", "Brand Partnership Assets"],
    tools: ["Generative AI", "Runway", "Canva", "Copywriting"],
    image: "/images/kolab-sorgum-anim.png",
    gallery: [
      {
        src: "/images/kolab-sorgum-poster.png",
        caption: "Kampung Sorgum AI Campaign Poster — Local mission with global impact",
      },
      {
        src: "/images/kolab-sorgum-bowl.png",
        caption: "Overnight Sorgum Bowl AI Visual Poster",
      },
      {
        src: "/images/kolab-sorgum-anim.png",
        caption: "AI-generated sorghum mascot & educational animation scene",
      },
    ],
    links: [
      {
        label: "View AI Campaign Folder",
        url: "https://drive.google.com/drive/folders/1Sh0Vyi3Vs4zrPpcNFJ2AM7uXPtZQ9p-5",
      },
    ],
  },
  {
    id: "genbi-social-media",
    title: "GenBI Telkom University — Social Media & On-Site Live Coverage",
    organization: "Generasi Baru Indonesia (Bank Indonesia Scholarship Community)",
    period: "Oct 2025 – Jul 2026",
    category: "Campaigns & Growth",
    summary:
      "Managed official digital channels, cross-departmental content pipelines, and real-time event reporting for Bank Indonesia's flagship scholarship community at Telkom University.",
    highlights: [
      "Planned publishing schedules, coordinated multi-division requests, and produced monthly community engagement series.",
      "Delivered real-time on-site live reporting for internal programs and official Bank Indonesia invitations, including GenBI The Xplorer 2026.",
      "Selected as on-camera talent representing GenBI Telkom University across educational finance and community reels.",
    ],
    metrics: ["Official BI Community", "On-Camera Talent & Live Reporter"],
    tools: ["Instagram", "Content Calendar", "Live Reporting", "CapCut"],
    image: "/images/genbi-social-1.jpg",
    gallery: [
      {
        src: "/images/genbi-social-1.jpg",
        caption: "GenBI Telkom University financial literacy reel (on-camera talent)",
      },
      {
        src: "/images/genbi-social-2.jpg",
        caption: "GenBI The Xplorer 2026 Goes to MUBI & IDX coverage",
      },
    ],
  },
  {
    id: "tiktok-brand-growth",
    title: "TikTok Brand Storytelling — @warmingupid & @yeluziclothing.official",
    organization: "Ngolab Holding & Yeluzi Clothing",
    period: "Mar 2024 – May 2025",
    category: "Campaigns & Growth",
    summary:
      "Built consistent short-form TikTok pipelines for F&B coworking startup Warming Up ID and apparel brand Yeluzi Clothing to strengthen brand awareness and community engagement.",
    highlights: [
      "Maintained a daily posting cadence (1+ video/day) for @warmingupid, accumulating 20.8K+ likes through trend-driven campus storytelling.",
      "Created product promotion reels and digital campaign concepts for @yeluziclothing.official (2,339+ followers, 6,312+ likes).",
      "Executed Meta Ads & TikTok Ads support campaigns alongside audience-insight content calendars.",
    ],
    metrics: ["Daily Posting Cadence", "20.8K+ Likes (@warmingupid)"],
    tools: ["TikTok", "Meta Ads", "TikTok Ads", "Trend Research", "CapCut"],
    image: "/images/warmingup-tiktok.jpg",
    gallery: [
      {
        src: "/images/warmingup-tiktok.jpg",
        caption: "@warmingupid TikTok content featuring campus storytelling",
      },
      {
        src: "/images/yeluzi-tiktok.png",
        caption: "@yeluziclothing.official TikTok brand account",
      },
    ],
    links: [
      {
        label: "Yeluzi Campaign Deck",
        url: "https://drive.google.com/drive/folders/1ljWrGmRgdQwJOXnKlM9wFJ76g_Ez9cE1?usp=drive_link",
      },
    ],
  },
  {
    id: "visual-design-canva",
    title: "Educational Campaigns, Competition Posters & Instagram Feeds",
    organization: "Sorgumology, Tim Phoenix & Sustainability Initiatives",
    period: "2024 – 2025",
    category: "Design & Strategy",
    summary:
      "Designed visual communication assets including educational posters, disability-inclusion competition infographics, and cohesive Instagram feed systems.",
    highlights: [
      "Created the 'Ayo Kelola Sampahmu dengan 5R' environmental awareness poster and 'My Difabel' competition infographic (Tim Phoenix).",
      "Developed informative Instagram feed layouts for Sorgumology highlighting nutritional and sustainability benefits.",
    ],
    metrics: ["Infographics & Social Feeds", "Visual Communication"],
    tools: ["Canva", "Visual Hierarchy", "Copywriting", "Social Design"],
    image: "/images/poster-mydifabel.png",
    gallery: [
      {
        src: "/images/poster-mydifabel.png",
        caption: "My Difabel — Competition Infographic Poster (Tim Phoenix)",
      },
      {
        src: "/images/poster-5r.png",
        caption: "Ayo Kelola Sampahmu dengan 5R — Educational Sustainability Poster",
      },
      {
        src: "/images/feed-sorgumology-1.png",
        caption: "Sorgumology Instagram Feed — Benefits of Sorghum",
      },
      {
        src: "/images/feed-sorgumology-2.png",
        caption: "Sorgumology Instagram Feed — Zero-Waste Crop Education",
      },
    ],
  },
];

export const STRATEGY_DOCUMENTS = [
  {
    title: "Bandung Gaming Land — Event Proposal",
    description:
      "Structured event concept, objectives, rundown, and operational requirements.",
    url: "https://drive.google.com/drive/u/0/folders/1ggNyjyTuCHMgRfyglDIXDg5G-5CkAYZm",
  },
  {
    title: "Bandung Gaming Land — Accountability Report (LPJ)",
    description:
      "Comprehensive post-event documentation, activity breakdown, and evaluation.",
    url: "https://docs.google.com/document/d/1dH7zuX_BjfhmFMpVTvCOBJ9KnYA06M5jLd2MUzJghdQ/edit?usp=sharing",
  },
  {
    title: "Yeluzi Clothing — B2B Convection Proposal",
    description:
      "Formal custom-apparel convection offer tailored for corporate prospective clients.",
    url: "https://www.canva.com/design/DAGs1xIKOY8/-tlpg9IlC72tD2MP2Il4UQ/edit",
  },
  {
    title: "Crispy Bites — Business Plan",
    description:
      "Market research, business model, and operational plan for snack product development.",
    url: "https://docs.google.com/document/d/1DeaenFgQ1QK2z8WK128sZJu8FjLreGur/edit?usp=sharing",
  },
  {
    title: "Meta Ads — Community Service Educational Deck",
    description:
      "Practical digital advertising training material for local MSME digital adoption.",
    url: "https://www.canva.com/design/DAGrzgtt_uY/tTdbDVxMCplOFbS3BNf0zw/edit",
  },
];

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  type: "Work" | "Academic" | "Organization";
  bullets: string[];
}

export const WORK_EXPERIENCE: ExperienceItem[] = [
  {
    role: "Teaching Assistant",
    organization: "Telkom University",
    location: "Bandung, Indonesia",
    period: "Sep 2025 – Jan 2026 & Sep 2026 – Present",
    type: "Academic",
    bullets: [
      "Current Courses (2026): Management and Marketing Communications — facilitating practical sessions, grading assignments, and mentoring students.",
      "Previous Courses (2025): Salesmanship and Content Marketing — evaluated practical exams, managed attendance, and supported course delivery.",
    ],
  },
  {
    role: "Digital Marketing Intern",
    organization: "Auto2000 Soekarno-Hatta (PT Astra International Tbk)",
    location: "Bandung, Indonesia",
    period: "Feb 2026 – Jun 2026",
    type: "Work",
    bullets: [
      "Managed official digital channels (Instagram, TikTok, Facebook Marketplace) to optimize dealership promotional campaigns.",
      "Achieved a 1,067% surge in Instagram impressions (807k+ unique accounts) and generated 4 qualified vehicle sales leads.",
      "Produced 87 TikTok videos (peak 139k views), including Toyota Hilux Rangga content with 31.9k+ organic views.",
      "Hosted TikTok LIVE sessions (600+ viewers/session) and coordinated local KOL visits and test-drive logistics.",
    ],
  },
  {
    role: "Digital Marketing Specialist",
    organization: "Ko+Lab",
    location: "Bandung, Indonesia",
    period: "Sep 2024 – May 2025",
    type: "Work",
    bullets: [
      "Managed social media accounts and produced trend-responsive content tailored to target audience demographics.",
      "Executed paid advertising campaigns across Meta Ads and TikTok Ads to expand promotional outreach and audience growth.",
      "Built data-informed content calendars and optimized marketing messaging using audience performance insights.",
    ],
  },
  {
    role: "Content Creator & Marketing Staff",
    organization: "Ngolab Holding",
    location: "Bandung, Indonesia",
    period: "Mar 2024 – May 2025",
    type: "Work",
    bullets: [
      "Managed TikTok content for @warmingupid with a daily publishing target (1+ video/day).",
      "Conducted trend research, copywriting, and visual/video asset production aligned with brand identity.",
      "Designed promotional posters for corporate partnerships and internal Ko+Lab marketing initiatives.",
    ],
  },
];

export const ORGANIZATION_EXPERIENCE: ExperienceItem[] = [
  {
    role: "Runner",
    organization: "KPU FAST (Forum Alumni Universitas Telkom) 2026",
    location: "Telkom University, Bandung",
    period: "Dec 2026",
    type: "Organization",
    bullets: [
      "Managed participant check-in and registration workflows to ensure smooth crowd flow and accurate attendance tracking.",
      "Captured real-time photo and video documentation of key event moments for post-event publication and social media recaps.",
      "Coordinated on-site logistics and cross-division communication to keep event execution on schedule.",
    ],
  },
  {
    role: "Staff of Social Media Management (Digital Creative Media Dept.)",
    organization: "Generasi Baru Indonesia (GenBI) — Telkom University",
    location: "Bandung, Indonesia",
    period: "Oct 2025 – Jul 2026",
    type: "Organization",
    bullets: [
      "Managed GenBI's official social media channels, cross-departmental content requests, and monthly engagement posts.",
      "Executed on-site live reporting for internal programs and official Bank Indonesia invitations.",
      "Developed creative visual and video content—and served as on-camera talent—to strengthen Bank Indonesia scholarship branding.",
    ],
  },
  {
    role: "Media & Public Relations (MPR) Staff",
    organization: "Java Business Competition 2025",
    location: "Telkom University, Bandung",
    period: "Apr 2025 – Oct 2025",
    type: "Organization",
    bullets: [
      "Managed strategic media partnerships to expand reach and visibility for flagship seminar and competition events.",
      "Conducted market trend research to guide content ideation, strategy development, and brand storytelling.",
      "Produced and edited multimedia content ensuring clear, consistent brand communications.",
    ],
  },
  {
    role: "Company Liaison Officer (LO)",
    organization: "Career Days Telkom University 2025",
    location: "Telkom University, Bandung",
    period: "Apr 2025",
    type: "Organization",
    bullets: [
      "Served as primary point of contact for corporate representatives and participating partner companies.",
      "Managed hospitality, venue logistics, and seamless communication between corporate stakeholders and the organizing committee.",
    ],
  },
  {
    role: "Human Resources and Secretary",
    organization: "MACC (Marketing Championship Club)",
    location: "Telkom University, Bandung",
    period: "Sep 2024 – Jun 2025",
    type: "Organization",
    bullets: [
      "Guided and mentored club members in forming competitive teams for national marketing competitions.",
      "Disseminated competition guidelines, provided strategic direction, and monitored team preparation progress.",
    ],
  },
];

export const COMMUNITY_SERVICE = [
  {
    title: "Digital Marketing Adoption for Micro-Enterprises",
    location: "Cimahi City",
    description:
      "Educated local micro-businesses on practical digital marketing adoption strategies to strengthen online brand visibility.",
  },
  {
    title: "SME Product Packaging & Market Potential Enhancement",
    location: "Lamajang Village",
    description:
      "Assisted local SMEs in redesigning product packaging to elevate shelf appeal and market competitiveness.",
  },
  {
    title: "Cultural Festival Event as Creative Promotional Strategy",
    location: "Batukarut Village",
    description:
      "Designed and executed a local cultural event to promote village products and drive community sales growth.",
  },
];

export const KPU_FAST_FEATURE = {
  eyebrow: "Featured Organizational Moment",
  eventName: "KPU FAST 2026",
  fullTitle: "Forum Alumni Universitas Telkom (FAST)",
  role: "Runner",
  period: "December 2026",
  location: "Telkom University, Bandung",
  image: "/images/kpu-fast-2026.jpg",
  imageAlt:
    "Yessa Fazrya Winardi with the organizing committee at KPU FAST 2026, Forum Alumni Universitas Telkom",
  summary:
    "Part of the on-ground operations team for KPU FAST 2026 at Telkom University—an alumni forum event supported by Telkom Indonesia and its subsidiaries. Working across registration, live documentation, and cross-division coordination reinforced my ability to execute calmly in high-tempo institutional environments.",
  contributions: [
    {
      title: "Registration & Crowd Flow",
      description:
        "Managed participant check-in and registration workflows to ensure smooth guest arrival and accurate attendance tracking.",
    },
    {
      title: "Real-Time Event Documentation",
      description:
        "Captured live photo and video coverage of key moments to support post-event publication and social media recaps.",
    },
    {
      title: "Cross-Division Logistics",
      description:
        "Coordinated on-site logistics and rapid communication between divisions to keep the event rundown on schedule.",
    },
  ],
};

export const EDUCATION = [
  {
    degree: "Bachelor of Business Administration (S1)",
    institution: "Telkom University — Bandung, Indonesia",
    period: "2026 – Present",
    gpa: "3.90 / 4.00",
    focus:
      "Specializing in digital content strategy, business growth, and marketing communications.",
  },
  {
    degree: "Diploma in Marketing Management (D3)",
    institution: "Telkom University — Bandung, Indonesia",
    period: "2023 – 2026",
    gpa: "3.92 / 4.00",
    focus:
      "Hands-on foundation in digital marketing, consumer behavior, salesmanship, and brand activation.",
  },
];

export interface AchievementItem {
  title: string;
  issuer: string;
  year: string;
  description: string;
  certificateImage?: string;
  externalUrl?: string;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: "Bank Indonesia Scholarship Awardee",
    issuer: "Bank Indonesia",
    year: "2025",
    description:
      "Awarded the prestigious Bank Indonesia scholarship in recognition of academic excellence and active leadership in Generasi Baru Indonesia (GenBI).",
  },
  {
    title: "1st Place — Auto2000 Internal Video Competition",
    issuer: "PT Astra International Tbk (Auto2000)",
    year: "2026",
    description:
      'Won 1st Place nationally as Solo Content Creator for Auto2000 Bandung Soekarno-Hatta\'s entry "Hangat Bersama", managing concept to final edit.',
    certificateImage: "/images/auto2000-award.jpg",
  },
  {
    title: "Incentive Grant Recipient — PKM-GFT",
    issuer: "Kemdikbudristek & Belmawa (Ditjen Diktiristek)",
    year: "2024",
    description:
      'Awarded national incentive funding for the collaborative multidisciplinary proposal "Micropolis: Futuristic Mountain City Based on Renewable Energy & Alternative Food for Climate Change 2050".',
    certificateImage: "/images/cert-pkmgft.jpg",
    externalUrl:
      "https://drive.google.com/file/d/1Q8DSj4Dj6EbuL4NWADHL5esVC6iKvX1E/view?usp=sharing",
  },
  {
    title: "Top 10 Finalist — International COBISMA 2024",
    issuer: "Faculty of Economics & Business, Universitas Terbuka",
    year: "2024",
    description:
      'Reached Top 10 Finalist with Team Ecocraft Pans presenting "MEALSMILIH: Eco-Friendly Daily Catering with Edible Spoons" under sustainability innovation.',
    certificateImage: "/images/cert-cobisma.jpg",
    externalUrl:
      "https://drive.google.com/file/d/1Cz8TEIdl2sVwwFjQgD323i2nUVWIWYdM/view?usp=sharing",
  },
];
