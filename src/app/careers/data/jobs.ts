export type EmploymentType =
  | "FULL_TIME"
  | "PART_TIME"
  | "CONTRACTOR"
  | "TEMPORARY"
  | "INTERN";

export interface JobPostalAddress {
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
  addressCountry: string;
}

export interface JobFaq {
  question: string;
  answer: string;
}

/** Exactly what the job page's info bar shows. */
export interface JobInfoBar {
  location: string;
  jobType: string;
  experience: string;
  salary: string;
}

/** Exactly what the /careers listing card shows. */
export interface JobListing {
  title: string;
  type: string;
  location: string;
  experience: string;
  category: string;
  description: string;
}

export interface CareerJob {
  slug: string;
  title: string;
  /** Value sent to the Apps Script as jobTitle. */
  applicationJobTitle: string;
  status: "open" | "closed";
  /** Plain text or simple HTML taken from the page's own job content. */
  description: string;
  /** Actual posting date. Never substitute today's or the build date. */
  datePosted?: string;
  /** Only set when the employer has a real closing date. */
  validThrough?: string;
  employmentType?: EmploymentType[];
  /** True only when the page explicitly states fully remote within India. */
  remoteIndiaOnly: boolean;
  address?: JobPostalAddress;
  /** Only set when amount and pay period are both confirmed. */
  salary?: {
    min: number;
    max: number;
    unit: "HOUR" | "DAY" | "WEEK" | "MONTH" | "YEAR";
  };
  infoBar: JobInfoBar;
  listing: JobListing;
  /** FAQ copy shared by the page UI and FAQPage schema. */
  faqItems?: JobFaq[];
  /** Contradictions between surfaces awaiting employer confirmation. */
  conflicts?: string[];
  relatedSlugs: string[];
  /** Optional structured copy for the freelancer-style job template. */
  pageDetail?: {
    heroAccent: string;
    heroTagline: string;
    badge: string;
    responsibilities: string[];
    requirements: string[];
    howToApply: string[];
    whyApply: string[];
    applyModalTitle: string;
    applyModalDescription: string;
    requireRatesInMessage?: boolean;
    sampleFieldLabel?: string;
    breadcrumbLabel: string;
  };
}

/** General application form on `/careers` (not a job detail page). */
export const GENERAL_CAREER_APPLICATION = {
  jobSlug: "general",
  applicationJobTitle: "General Career Application",
} as const;

const FIVE_TO_TEN_K = "₹5K - ₹10K";
const FIVE_TO_TEN_K_EN_DASH = "₹5K – ₹10K";

export const CAREER_JOBS: Record<string, CareerJob> = {
  "data-entry-remote-job": {
    slug: "data-entry-remote-job",
    title: "Remote Data Entry Executive",
    applicationJobTitle: "Data Entry Remote Job",
    status: "open",
    description:
      "<p>NSL Digital Lab is looking for detail-oriented individuals for remote data entry positions. Candidates should possess basic computer knowledge, strong attention to detail, and the ability to manage data accurately.</p><p>This is a fully remote role. You can work from home anywhere in India with a laptop and a stable internet connection.</p><p>Responsibilities: enter and update data accurately; verify information and correct errors; maintain company records; generate reports when required; ensure data confidentiality.</p><p>Requirements: basic computer skills; MS Excel and Google Sheets; good typing speed; attention to detail; internet connection.</p>",
    datePosted: "2026-06-17",
    validThrough: "2027-06-17",
    employmentType: ["PART_TIME"],
    remoteIndiaOnly: true,
    infoBar: { location: "Remote", jobType: "Part-Time", experience: "0-2 Years", salary: FIVE_TO_TEN_K },
    listing: {
      title: "Data Entry Operator",
      type: "Remote",
      location: "Remote",
      experience: "Fresher welcome",
      category: "Operations",
      description:
        "General operations data entry — records, reports, and business information. Fully remote.",
    },
    faqItems: [
      {
        question: "Is this a work from home data entry job?",
        answer:
          "Yes, this is a fully remote data entry position that allows candidates to work from home.",
      },
      {
        question: "Is this a part-time or full-time job?",
        answer:
          "Both part-time and full-time opportunities may be available depending on business requirements.",
      },
    ],
    conflicts: [
      "Page FAQ says part-time or full-time 'may be available'; info bar says Part-Time.",
      "Listing says 'Fresher welcome'; info bar says 0-2 Years.",
    ],
    relatedSlugs: ["data-entry-jobs-remote", "content-writer-job"],
  },
  "data-entry-jobs-remote": {
    slug: "data-entry-jobs-remote",
    title: "Remote Data Entry Executive – Digital Products",
    applicationJobTitle: "Data Entry Jobs Remote – Digital Products",
    status: "open",
    description:
      "<p>NSL Digital Lab is hiring for remote data entry jobs focused on our digital products, not generic office records. You will enter, check, and update catalog rows for template bundles, resource PDFs, Figma wireframe kits, ChatGPT prompt packs, and course or module listings so customers and the team can find the right file every time.</p><p>This is a fully remote role. You can work from home anywhere in India with a laptop and a stable internet connection.</p>",
    datePosted: "2026-10-06",
    validThrough: "2027-10-06",
    employmentType: ["PART_TIME"],
    remoteIndiaOnly: true,
    infoBar: { location: "Remote", jobType: "Part-Time", experience: "0–2 Years", salary: FIVE_TO_TEN_K_EN_DASH },
    listing: {
      title: "Data Entry (Digital Products)",
      type: "Remote",
      location: "Remote",
      experience: "Fresher welcome",
      category: "Operations",
      description:
        "Work-from-home catalog data entry for digital products: templates, checklists, Figma kits, and downloadable assets.",
    },
    faqItems: [
      {
        question: "Is this a work from home data entry job?",
        answer:
          "Yes. This is a fully remote data entry role. You can work from home anywhere in India with a laptop and a stable internet connection.",
      },
      {
        question: "Can freshers apply for these remote data entry jobs?",
        answer:
          "Yes. Freshers, students, and career starters are welcome if you are accurate, comfortable with Google Sheets or Excel, and can follow a simple catalog checklist.",
      },
      {
        question: "What are digital products in this job?",
        answer:
          "Digital products here means NSL Digital Lab assets such as website template bundles, SEO and marketing checklists, Figma wireframe kits, ChatGPT prompt packs, and learning-path listings. You will enter and check catalog data for those products—not physical inventory.",
      },
      {
        question: "Which tools will I use?",
        answer:
          "Most work is in Google Sheets or Microsoft Excel, plus shared folders for file names and download links. We give a short walkthrough of our catalog format before you start.",
      },
      {
        question: "Is this part-time or full-time?",
        answer:
          "This opening is part-time (about 2–4 hours a day) with flexible hours. Full-time hours may be offered later based on catalog volume and your accuracy.",
      },
    ],
    conflicts: ["Listing says 'Fresher welcome'; info bar says 0–2 Years."],
    relatedSlugs: ["data-entry-remote-job", "digital-marketing-executive-job"],
  },
  "digital-marketing-executive-job": {
    slug: "digital-marketing-executive-job",
    title: "Digital Marketing Executive – Remote",
    applicationJobTitle: "Digital Marketing Executive – Remote",
    status: "open",
    description:
      "<p>NSL Digital Lab is hiring for remote digital marketing executive jobs, not an SEO-only seat. You will plan and run search, social, paid ads, and content for client websites and our in-house digital products so campaigns stay consistent and measurable week to week.</p><p>This is a fully remote role. You can work from home anywhere in India with a laptop and a stable internet connection.</p>",
    datePosted: "2026-10-06",
    validThrough: "2027-10-06",
    employmentType: ["PART_TIME"],
    remoteIndiaOnly: true,
    infoBar: { location: "Remote", jobType: "Part-Time", experience: "0–2 Years", salary: FIVE_TO_TEN_K_EN_DASH },
    listing: {
      title: "Digital Marketing Executive",
      type: "Remote",
      location: "Remote",
      experience: "0–2 years",
      category: "Marketing",
      description:
        "Remote digital marketing executive: SEO, social media, Google Ads, Meta ads, and content for live client campaigns.",
    },
    faqItems: [
      {
        question: "Is this a work from home digital marketing job?",
        answer:
          "Yes. This is a fully remote digital marketing executive role. You can work from home anywhere in India with a laptop and a stable internet connection.",
      },
      {
        question: "Can freshers apply for these remote digital marketing jobs?",
        answer:
          "Yes. Freshers, graduates, and career switchers are welcome if you can write clearly, follow a campaign checklist, and are willing to learn Google Analytics, Search Console, and ads dashboards.",
      },
      {
        question: "How is this different from the SEO Executive job?",
        answer:
          "The SEO Executive listing is search-only. This Digital Marketing Executive role covers SEO plus social media, Google Ads, Meta ads, and content for client campaigns. If you only want organic search, apply on the SEO Executive page.",
      },
      {
        question: "Which tools will I use?",
        answer:
          "Google Analytics (GA4), Google Search Console, Google Ads, Meta Ads Manager, Google Business Profile, Canva or similar, and spreadsheets for weekly reporting. We walk you through our templates before you start.",
      },
      {
        question: "Is this part-time or full-time?",
        answer:
          "This opening is part-time (about 2–4 hours a day) with flexible hours. Full-time hours may be offered later based on campaign load and your results.",
      },
    ],
    relatedSlugs: ["seo-executive-job", "content-writer-job"],
  },
  "content-writer-job": {
    slug: "content-writer-job",
    title: "Remote Content Writer",
    applicationJobTitle: "Content Writer Job",
    status: "open",
    description:
      "<p>NSL Digital Lab is looking for detail-oriented individuals for remote content writing positions. Candidates should possess strong writing skills, good grammar, and the ability to create engaging content for various platforms.</p><p>This is a fully remote role. You can work from home anywhere in India with a laptop and a stable internet connection.</p>",
    datePosted: "2026-06-17",
    validThrough: "2027-06-17",
    employmentType: ["PART_TIME"],
    remoteIndiaOnly: true,
    infoBar: { location: "Remote", jobType: "Part-Time", experience: "0-2 Years", salary: FIVE_TO_TEN_K },
    listing: {
      title: "Content Writer",
      type: "Remote",
      location: "Remote",
      experience: "0–2 years",
      category: "Content",
      description:
        "Write engaging, well-edited content for websites, blogs, and social platforms from home.",
    },
    faqItems: [
      {
        question: "Is this a work from home Content Writer job?",
        answer:
          "Yes, this is a fully remote Content Writer position allowing candidates to work from home.",
      },
      {
        question: "Is this a part-time or full-time job?",
        answer:
          "Both part-time and full-time opportunities may be available based on business requirements.",
      },
    ],
    conflicts: [
      "Previous metadata advertised 'part-time and full-time'; info bar says Part-Time.",
    ],
    relatedSlugs: ["seo-executive-job", "digital-marketing-executive-job"],
  },
  "seo-executive-job": {
    slug: "seo-executive-job",
    title: "SEO Executive",
    applicationJobTitle: "SEO Executive Job",
    status: "open",
    description:
      "<p>NSL Digital Lab is looking for passionate SEO Executives who can help improve website rankings, optimize content, conduct keyword research, and drive organic traffic through proven SEO strategies.</p><p>This is a fully remote role. You can work from home anywhere in India with a laptop and a stable internet connection.</p>",
    datePosted: "2026-06-17",
    validThrough: "2027-06-17",
    employmentType: ["PART_TIME"],
    remoteIndiaOnly: true,
    infoBar: { location: "Remote", jobType: "Part-Time", experience: "0-2 Years", salary: FIVE_TO_TEN_K },
    listing: {
      title: "SEO Executive",
      type: "Remote",
      location: "Remote",
      experience: "0–2 years",
      category: "Marketing",
      description:
        "Improve website rankings with keyword research, content optimisation, and organic traffic growth strategies.",
    },
    faqItems: [
      {
        question: "Is this a work from home SEO Executive job?",
        answer:
          "Yes, this is a fully remote SEO Executive position allowing candidates to work from home.",
      },
      {
        question: "Is this a part-time or full-time job?",
        answer:
          "Both part-time and full-time opportunities may be available based on business requirements.",
      },
    ],
    conflicts: [
      "Previous metadata advertised 'part-time and full-time'; info bar says Part-Time.",
    ],
    relatedSlugs: ["digital-marketing-executive-job", "content-writer-job"],
  },
  "video-creator-freelancer-job": {
    slug: "video-creator-freelancer-job",
    title: "Freelance Video Creator / Editor — Remote",
    applicationJobTitle: "Freelance Video Creator / Editor",
    status: "open",
    description:
      "<p>NSL Digital Lab is hiring a freelance video creator and editor for remote work on short-form content that promotes our digital agency and YouTube channel. You will edit vertical and short videos (Reels, YouTube Shorts, and similar cuts), add captions and simple motion where needed, and deliver files ready to publish.</p><p>This is a fully remote freelancer role. You can work from home anywhere in India with your own laptop, editing software, and internet connection.</p><p>When you apply, share sample video links and your charges per short video or package so we can match projects to your rates.</p>",
    datePosted: "2026-11-04",
    validThrough: "2027-11-04",
    employmentType: ["CONTRACTOR"],
    remoteIndiaOnly: true,
    infoBar: {
      location: "Remote",
      jobType: "Freelancer",
      experience: "Portfolio welcome",
      salary: "Per video / project",
    },
    listing: {
      title: "Video Creator / Editor (Freelancer)",
      type: "Remote",
      location: "Remote",
      experience: "Portfolio welcome",
      category: "Creative",
      description:
        "Freelance remote video editing for agency and YouTube promotion — short-form Reels and Shorts preferred. Apply with samples and your rates.",
    },
    faqItems: [
      {
        question: "Is this a remote freelance video editing job?",
        answer:
          "Yes. This is a fully remote freelancer role. You can work from home anywhere in India with your own setup. Work is project-based, not a fixed office shift.",
      },
      {
        question: "What kind of videos will I edit?",
        answer:
          "Mostly short-form content for NSL Digital Lab’s digital agency promotion and YouTube channel growth — for example YouTube Shorts, Instagram Reels, and similar vertical cuts. Longer YouTube edits may be discussed per project.",
      },
      {
        question: "Do I need to share sample videos when I apply?",
        answer:
          "Sample links are optional but recommended. Include YouTube, Google Drive, Instagram, or portfolio URLs in the sample field or in your rates message so we can review pacing and captions before assigning paid work.",
      },
      {
        question: "What should I tell you about my charges?",
        answer:
          "In your application, state your rate per short video or package (INR), typical length (e.g. 15–60 seconds), how many revisions are included, and your usual turnaround time.",
      },
      {
        question: "Which tools can I use?",
        answer:
          "Any professional editor you prefer — for example CapCut, Adobe Premiere Pro, DaVinci Resolve, or Final Cut — as long as exports meet our brief (format, captions, and brand notes).",
      },
    ],
    relatedSlugs: ["digital-marketing-executive-job", "content-writer-job", "reels-shorts-video-editor-job"],
    pageDetail: {
      heroAccent: "— Remote",
      heroTagline:
        "Edit short-form videos for NSL Digital Lab’s agency promotion and YouTube channel. Work from home anywhere in India.",
      badge: "Remote · Freelancer · Creative",
      breadcrumbLabel: "Video Creator / Editor",
      responsibilities: [
        "Edit short vertical and YouTube Shorts-style videos from briefs or raw clips",
        "Add captions, basic motion, and brand-safe text overlays when needed",
        "Export publish-ready files (format and specs per project)",
        "Turn around revisions within agreed limits",
        "Support agency promo and YouTube channel content on a freelance schedule",
      ],
      requirements: [
        "Proven short-form editing (sample links encouraged in your application)",
        "Comfortable with captions, pacing, and hook-first cuts",
        "Your own laptop, licensed or free editing software, and reliable internet",
        "Clear communication on rates, scope, and delivery dates",
        "Basic understanding of YouTube / social safe zones and aspect ratios",
      ],
      howToApply: [
        "Click Apply and describe your charges in the rates box — INR per short video or package (required).",
        "Optionally add one sample video link, or paste extra sample links in the rates box.",
      ],
      whyApply: [
        "Remote freelancer — no commute",
        "Short-form first (Reels / Shorts)",
        "Agency + YouTube growth content",
        "Project-based pay you quote upfront",
        "Portfolio-building real brand work",
      ],
      applyModalTitle: "Apply — Freelance Video Creator / Editor",
      applyModalDescription:
        "Share your charges for short-form edits. Sample video links are optional but help us review your style faster.",
      requireRatesInMessage: true,
    },
  },
  "reels-shorts-video-editor-job": {
    slug: "reels-shorts-video-editor-job",
    title: "Short-Form Reels & YouTube Shorts Editor — Remote",
    applicationJobTitle: "Reels & Shorts Video Editor",
    status: "open",
    description:
      "<p>NSL Digital Lab is hiring a remote short-form video editor for Instagram Reels, YouTube Shorts, and vertical promos. You will cut hook-first edits, add captions, and deliver publish-ready files from briefs or raw clips.</p><p>Fully remote freelance work from anywhere in India. Share sample links and your per-short rates when you apply.</p>",
    datePosted: "2026-12-01",
    validThrough: "2027-12-01",
    employmentType: ["CONTRACTOR"],
    remoteIndiaOnly: true,
    infoBar: {
      location: "Remote",
      jobType: "Freelancer",
      experience: "Portfolio welcome",
      salary: "Per short / project",
    },
    listing: {
      title: "Reels & Shorts Editor",
      type: "Remote",
      location: "Remote",
      experience: "Portfolio welcome",
      category: "Creative",
      description:
        "Remote Reels and YouTube Shorts editing for agency and channel growth — captions, pacing, and fast turnaround.",
    },
    faqItems: [
      {
        question: "Is this a remote reels editing job?",
        answer:
          "Yes. Work from home anywhere in India on a freelance, project basis. Most edits are 15–60 second vertical cuts.",
      },
      {
        question: "What should I include when I apply?",
        answer:
          "Your INR rate per short (or package), typical length, revisions included, turnaround time, and at least one sample link if you have it.",
      },
    ],
    relatedSlugs: ["video-creator-freelancer-job", "youtube-thumbnail-designer-job", "canva-social-media-designer-job"],
    pageDetail: {
      heroAccent: "— Remote",
      heroTagline:
        "Cut high-retention Reels and Shorts for NSL Digital Lab’s agency and YouTube presence. Remote freelance work across India.",
      badge: "Remote · Freelancer · Short-form",
      breadcrumbLabel: "Reels & Shorts Editor",
      responsibilities: [
        "Edit vertical Reels and YouTube Shorts from briefs or raw footage",
        "Add captions, light motion, and on-brand text overlays",
        "Deliver export-ready files per project specs",
        "Include agreed revisions within scope",
      ],
      requirements: [
        "Strong short-form portfolio or sample links",
        "Own laptop, editing software, and reliable internet",
        "Clear quotes: INR per short, length, revisions, turnaround",
        "Understanding of safe zones and hook-first pacing",
      ],
      howToApply: [
        "Click Apply and enter your charges per short or package (required).",
        "Add a sample link in the portfolio field or paste links in the rates box.",
      ],
      whyApply: [
        "Remote freelance — flexible schedule",
        "Short-form first (Reels / Shorts)",
        "Real agency + YouTube growth work",
        "Project pay you quote upfront",
      ],
      applyModalTitle: "Apply — Reels & Shorts Editor",
      applyModalDescription:
        "Share your per-short rates and scope. Sample links help us review faster but are optional.",
      requireRatesInMessage: true,
    },
  },
  "youtube-thumbnail-designer-job": {
    slug: "youtube-thumbnail-designer-job",
    title: "Freelance YouTube Thumbnail & Graphic Designer — Remote",
    applicationJobTitle: "YouTube Thumbnail Designer",
    status: "open",
    description:
      "<p>NSL Digital Lab needs a remote freelance designer for YouTube thumbnails and supporting social graphics. You will design click-worthy thumbnails in brand guidelines and deliver layered sources when requested.</p><p>Work from home anywhere in India on a project basis. Apply with portfolio links and your per-thumbnail or package rates.</p>",
    datePosted: "2026-12-01",
    validThrough: "2027-12-01",
    employmentType: ["CONTRACTOR"],
    remoteIndiaOnly: true,
    infoBar: {
      location: "Remote",
      jobType: "Freelancer",
      experience: "Portfolio welcome",
      salary: "Per thumbnail / package",
    },
    listing: {
      title: "YouTube Thumbnail Designer",
      type: "Remote",
      location: "Remote",
      experience: "Portfolio welcome",
      category: "Creative",
      description:
        "Freelance remote thumbnails and graphics for YouTube and social — high contrast, readable type, fast iterations.",
    },
    faqItems: [
      {
        question: "Which tools can I use?",
        answer: "Photoshop, Figma, Canva Pro, or similar — as long as exports meet our brief (1280×720, readable text, brand notes).",
      },
      {
        question: "Is this full-time?",
        answer: "No. This is freelance, project-based remote work with flexible hours.",
      },
    ],
    relatedSlugs: ["video-creator-freelancer-job", "canva-social-media-designer-job", "reels-shorts-video-editor-job"],
    pageDetail: {
      heroAccent: "— Remote",
      heroTagline:
        "Design YouTube thumbnails and promo graphics that earn clicks without sacrificing brand clarity. Fully remote across India.",
      badge: "Remote · Freelancer · Design",
      breadcrumbLabel: "Thumbnail Designer",
      responsibilities: [
        "Design YouTube thumbnails from titles and briefs",
        "Iterate on feedback within agreed revision limits",
        "Deliver PNG/JPG plus source files when scoped",
        "Occasionally adapt thumbnails for social crops",
      ],
      requirements: [
        "Portfolio with thumbnail or social design samples",
        "Strong typography, contrast, and composition",
        "Clear INR rates per thumbnail or bundle",
        "Reliable turnaround communication",
      ],
      howToApply: [
        "Apply with your rates per thumbnail or package (required).",
        "Add portfolio or Behance / Drive links in the sample field.",
      ],
      whyApply: [
        "Remote freelance flexibility",
        "YouTube + agency brand work",
        "Build a repeatable thumbnail style",
        "Paid per project",
      ],
      applyModalTitle: "Apply — YouTube Thumbnail Designer",
      applyModalDescription: "Share portfolio links and your per-thumbnail pricing.",
      requireRatesInMessage: true,
      sampleFieldLabel: "Portfolio or sample link",
    },
  },
  "canva-social-media-designer-job": {
    slug: "canva-social-media-designer-job",
    title: "Remote Canva & Social Media Designer",
    applicationJobTitle: "Canva & Social Media Designer",
    status: "open",
    description:
      "<p>NSL Digital Lab is hiring a remote designer to produce social posts, carousels, and simple campaign creatives in Canva (or Figma when needed). You will follow brand templates and ship on a weekly cadence for agency and product promotion.</p><p>Fully remote within India. Apply with Canva portfolio links and your monthly or per-asset rates.</p>",
    datePosted: "2026-12-01",
    validThrough: "2027-12-01",
    employmentType: ["PART_TIME", "CONTRACTOR"],
    remoteIndiaOnly: true,
    infoBar: {
      location: "Remote",
      jobType: "Part-Time / Freelance",
      experience: "0–2 years",
      salary: "Per asset / monthly",
    },
    listing: {
      title: "Canva & Social Designer",
      type: "Remote",
      location: "Remote",
      experience: "0–2 years",
      category: "Creative",
      description:
        "Remote Canva and social media design — carousels, stories, and promo graphics for digital marketing campaigns.",
    },
    faqItems: [
      {
        question: "Do I need Canva Pro?",
        answer: "Canva Pro or equivalent helps, but show any tool where you can deliver editable templates and exports on time.",
      },
    ],
    relatedSlugs: ["digital-marketing-executive-job", "youtube-thumbnail-designer-job", "ui-ux-designer-job"],
    pageDetail: {
      heroAccent: "— Remote",
      heroTagline:
        "Ship on-brand social creatives in Canva for NSL Digital Lab campaigns. Remote part-time or freelance from anywhere in India.",
      badge: "Remote · Social · Canva",
      breadcrumbLabel: "Canva & Social Designer",
      responsibilities: [
        "Design Instagram carousels, stories, and LinkedIn graphics from briefs",
        "Maintain template libraries and brand colors",
        "Turn around weekly content batches",
        "Collaborate with marketing on hooks and CTAs",
      ],
      requirements: [
        "Canva or Figma social design samples",
        "Eye for hierarchy, readability, and consistent branding",
        "Comfortable with feedback loops",
        "Stable internet and organized file naming",
      ],
      howToApply: [
        "Apply with your rate per asset or monthly retainer (required).",
        "Link to a Canva portfolio, Drive folder, or Instagram grid examples.",
      ],
      whyApply: [
        "Remote work from home in India",
        "Repeatable social content rhythm",
        "Agency + product marketing exposure",
        "Flexible part-time hours",
      ],
      applyModalTitle: "Apply — Canva & Social Designer",
      applyModalDescription: "Share Canva/social samples and your pricing.",
      requireRatesInMessage: true,
      sampleFieldLabel: "Portfolio link",
    },
  },
  "junior-react-developer-job": {
    slug: "junior-react-developer-job",
    title: "Junior React & Frontend Developer — Remote",
    applicationJobTitle: "Junior React Developer",
    status: "open",
    description:
      "<p>NSL Digital Lab is hiring a junior React developer for remote frontend work on marketing sites and internal tools. You will implement UI in React + TypeScript, fix bugs, and pair with senior devs on components and pages.</p><p>Fully remote within India. Apply with GitHub or live project links and your availability.</p>",
    datePosted: "2026-12-01",
    validThrough: "2027-12-01",
    employmentType: ["PART_TIME"],
    remoteIndiaOnly: true,
    infoBar: {
      location: "Remote",
      jobType: "Part-Time",
      experience: "0–2 years",
      salary: "₹8K – ₹25K / month",
    },
    listing: {
      title: "Junior React Developer",
      type: "Remote",
      location: "Remote",
      experience: "0–2 years",
      category: "Engineering",
      description:
        "Remote junior React & frontend role — components, landing pages, and bug fixes with mentorship.",
    },
    faqItems: [
      {
        question: "Which stack do you use?",
        answer: "React, TypeScript, Vite, and Tailwind on most client sites. GitHub and clear PRs are part of the workflow.",
      },
    ],
    relatedSlugs: ["ui-ux-designer-job", "digital-marketing-executive-job", "ai-content-assistant-job"],
    pageDetail: {
      heroAccent: "— Remote",
      heroTagline:
        "Build real React interfaces for client sites and NSL products. Remote part-time junior role with code review support.",
      badge: "Remote · Part-Time · Engineering",
      breadcrumbLabel: "Junior React Developer",
      responsibilities: [
        "Implement UI components and pages from Figma specs",
        "Fix frontend bugs and improve responsiveness",
        "Write clean TypeScript and participate in code review",
        "Document small features and handoff notes",
      ],
      requirements: [
        "React + JavaScript/TypeScript project links or GitHub",
        "Basic HTML, CSS, and Tailwind comfort",
        "Willingness to learn and accept feedback",
        "Stable internet for remote standups",
      ],
      howToApply: [
        "Apply with GitHub or live demo links in the portfolio field.",
        "Mention weekly hours available and earliest start date in the message box.",
      ],
      whyApply: [
        "Remote-first engineering practice",
        "Mentored junior-friendly tasks",
        "Portfolio-worthy production pages",
        "Part-time flexibility",
      ],
      applyModalTitle: "Apply — Junior React Developer",
      applyModalDescription: "Share GitHub or live project links and your weekly availability.",
      sampleFieldLabel: "GitHub or project URL",
    },
  },
  "ai-content-assistant-job": {
    slug: "ai-content-assistant-job",
    title: "Remote AI Content & Prompt Assistant",
    applicationJobTitle: "AI Content Assistant",
    status: "open",
    description:
      "<p>NSL Digital Lab is hiring a remote AI content assistant to draft, refine, and organize blog posts, prompts, and marketing copy using ChatGPT and internal templates. You will fact-check, edit for tone, and publish-ready formatting.</p><p>Work from home anywhere in India. Apply with writing samples and tools you use.</p>",
    datePosted: "2026-12-01",
    validThrough: "2027-12-01",
    employmentType: ["PART_TIME"],
    remoteIndiaOnly: true,
    infoBar: {
      location: "Remote",
      jobType: "Part-Time",
      experience: "0–2 years",
      salary: "₹5K – ₹15K / month",
    },
    listing: {
      title: "AI Content Assistant",
      type: "Remote",
      location: "Remote",
      experience: "0–2 years",
      category: "Content",
      description:
        "Remote AI-assisted writing — blogs, prompts, and marketing copy with human editing and quality checks.",
    },
    faqItems: [
      {
        question: "Is this only ChatGPT work?",
        answer:
          "ChatGPT and similar tools are part of the workflow, but we expect human editing, fact-checking, and original structure — not copy-paste drafts.",
      },
    ],
    relatedSlugs: ["content-writer-job", "digital-marketing-executive-job", "seo-executive-job"],
    pageDetail: {
      heroAccent: "— Remote",
      heroTagline:
        "Turn AI drafts into publish-ready articles, prompt packs, and social copy for NSL Digital Lab. Remote part-time across India.",
      badge: "Remote · Part-Time · Content",
      breadcrumbLabel: "AI Content Assistant",
      responsibilities: [
        "Draft and edit blog posts using approved AI workflows",
        "Maintain prompt libraries and content checklists",
        "Format articles for CMS / static site handoff",
        "Coordinate with SEO and marketing on keywords and CTAs",
      ],
      requirements: [
        "Strong English grammar and editing",
        "Comfort with ChatGPT or similar plus Google Docs",
        "Attention to factual accuracy and tone",
        "Sample writing links or Google Doc portfolio",
      ],
      howToApply: [
        "Apply with a writing sample link or Google Doc.",
        "List AI tools you use and weekly hours available.",
      ],
      whyApply: [
        "Remote content operations",
        "Learn agency SEO + marketing workflows",
        "Build a public writing portfolio",
        "Flexible part-time schedule",
      ],
      applyModalTitle: "Apply — AI Content Assistant",
      applyModalDescription: "Share writing samples and your weekly availability.",
      sampleFieldLabel: "Writing sample link",
    },
  },
  "ui-ux-designer-job": {
    slug: "ui-ux-designer-job",
    title: "UI/UX Designer",
    applicationJobTitle: "UI/UX Designer",
    status: "open",
    description:
      "<p>NSL Digital Lab is looking for a passionate and creative UI/UX Designer to design intuitive, user-friendly, and visually engaging digital experiences for web and mobile applications. You will collaborate with developers, project managers, and stakeholders to transform business requirements into modern, responsive, and user-centered interfaces.</p><p>This is a fully remote role. You can work from home anywhere in India with a laptop and a stable internet connection.</p><p>You will work throughout the complete design process, including user research, competitor analysis, information architecture, wireframing, prototyping, visual interface design, and usability testing, using Figma to create high-fidelity mockups, interactive prototypes, and reusable design systems.</p>",
    datePosted: "2026-06-27",
    validThrough: "2027-06-27",
    employmentType: ["PART_TIME"],
    remoteIndiaOnly: true,
    infoBar: { location: "Remote", jobType: "Part-Time", experience: "0-2 Years", salary: "₹5K - ₹40K" },
    listing: {
      title: "UI/UX Designer",
      type: "Full Time",
      location: "Remote",
      experience: "1–3 years",
      category: "Design",
      description:
        "Design websites and product interfaces in Figma, from research and wireframes to polished, usable systems.",
    },
    conflicts: [
      "Employment type: info bar says Part-Time; listing says Full Time; old schema said part/full time.",
      "Experience: info bar says 0-2 Years; listing says 1–3 years.",
      "Listing says Full Time; info bar and schema use Part-Time.",
      "Salary: info bar says ₹5K - ₹40K (no period); old schema said ₹5,00,000–9,00,000.",
    ],
    relatedSlugs: ["digital-marketing-executive-job", "content-writer-job"],
  },
};

export const JOB_URL = (slug: string) => `/careers/${slug}`;

export const OPEN_JOBS = Object.values(CAREER_JOBS).filter((job) => job.status === "open");

/** Maps a careers form jobTitle (listing or application label) to a job slug. */
export function resolveCareerJobSlug(jobTitle: string): string {
  const normalized = jobTitle.trim();
  if (normalized === GENERAL_CAREER_APPLICATION.applicationJobTitle) {
    return GENERAL_CAREER_APPLICATION.jobSlug;
  }
  const match = Object.values(CAREER_JOBS).find(
    (job) =>
      job.applicationJobTitle === normalized ||
      job.listing.title === normalized ||
      job.title === normalized,
  );
  return match?.slug ?? GENERAL_CAREER_APPLICATION.jobSlug;
}

/** jobTitle for Apps Script + jobSlug for routing/analytics from listing or badge label. */
export function resolveCareerApplicationFields(displayTitle: string): {
  jobSlug: string;
  jobTitle: string;
} {
  const jobSlug = resolveCareerJobSlug(displayTitle);
  if (jobSlug === GENERAL_CAREER_APPLICATION.jobSlug) {
    return {
      jobSlug,
      jobTitle: GENERAL_CAREER_APPLICATION.applicationJobTitle,
    };
  }
  const job = CAREER_JOBS[jobSlug];
  return {
    jobSlug,
    jobTitle: job?.applicationJobTitle ?? displayTitle.trim(),
  };
}
