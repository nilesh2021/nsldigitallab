/**
 * Pillar-cluster internal linking map for NSL Digital Lab blog.
 * Keeps related articles consistent and supports topical authority flow.
 */

export type RelatedLink = {
  href: string;
  label: string;
};

export type BlogLinkSet = {
  related: RelatedLink[];
  service?: RelatedLink;
  learn?: RelatedLink;
};

export const blogInternalLinks: Record<string, BlogLinkSet> = {
  // —— Career cluster (remote data entry) ——
  "how-to-get-remote-data-entry-jobs-in-india": {
    related: [
      { href: "/blog/career/data-entry-skills-for-beginners", label: "Data entry skills for beginners" },
      { href: "/blog/career/how-to-check-if-remote-data-entry-job-is-legit", label: "Check if a data entry job is legit" },
      { href: "/careers/data-entry-jobs-remote", label: "Remote data entry role (digital products)" },
      { href: "/blog/work-from-home-jobs-for-freshers-india", label: "Work-from-home jobs for freshers" },
    ],
    service: { href: "/careers", label: "Careers at NSL Digital Lab" },
  },
  "data-entry-skills-for-beginners": {
    related: [
      { href: "/blog/career/how-to-get-remote-data-entry-jobs-in-india", label: "Get remote data entry jobs in India" },
      { href: "/blog/career/how-to-check-if-remote-data-entry-job-is-legit", label: "Check if a data entry job is legit" },
      { href: "/careers/data-entry-remote-job", label: "Remote data entry role" },
    ],
    service: { href: "/careers", label: "Careers at NSL Digital Lab" },
  },
  "how-to-check-if-remote-data-entry-job-is-legit": {
    related: [
      { href: "/blog/career/how-to-get-remote-data-entry-jobs-in-india", label: "Get remote data entry jobs in India" },
      { href: "/blog/career/data-entry-skills-for-beginners", label: "Data entry skills for beginners" },
      { href: "/blog/work-from-home-jobs-for-freshers-india", label: "Work-from-home jobs for freshers" },
    ],
    service: { href: "/careers", label: "Careers at NSL Digital Lab" },
  },

  // —— Career cluster (high-intent fresher / remote guides) ——
  "work-from-home-jobs-for-freshers-india": {
    related: [
      { href: "/blog/how-to-get-remote-digital-marketing-job-fresher", label: "Remote digital marketing job as a fresher" },
      { href: "/blog/ats-resume-format-for-remote-fresher-jobs", label: "ATS resume format for remote fresher jobs" },
      { href: "/blog/remote-internships-india-how-to-get-shortlisted", label: "Remote internships in India" },
      { href: "/blog/high-demand-remote-skills-30-days", label: "Remote skills you can learn in 30 days" },
      { href: "/careers", label: "Browse open remote roles" },
      { href: "/resources/career", label: "Career resources hub" },
    ],
    service: { href: "/careers", label: "Careers at NSL Digital Lab" },
    learn: { href: "/resources/career", label: "Free career resources" },
  },
  "how-to-get-remote-digital-marketing-job-fresher": {
    related: [
      { href: "/blog/work-from-home-jobs-for-freshers-india", label: "Work-from-home jobs for freshers" },
      { href: "/blog/ats-resume-format-for-remote-fresher-jobs", label: "ATS resume format for remote fresher jobs" },
      { href: "/blog/high-demand-remote-skills-30-days", label: "Remote skills you can learn in 30 days" },
      { href: "/blog/remote-internships-india-how-to-get-shortlisted", label: "Remote internships in India" },
      { href: "/careers", label: "Browse open remote roles" },
      { href: "/resources/career", label: "Career resources hub" },
    ],
    service: { href: "/careers", label: "Careers at NSL Digital Lab" },
    learn: { href: "/resources/career", label: "Free career resources" },
  },
  "ats-resume-format-for-remote-fresher-jobs": {
    related: [
      { href: "/blog/work-from-home-jobs-for-freshers-india", label: "Work-from-home jobs for freshers" },
      { href: "/blog/how-to-get-remote-digital-marketing-job-fresher", label: "Remote digital marketing job as a fresher" },
      { href: "/blog/frontend-web-developer-interview-questions-freshers", label: "Frontend interview questions for freshers" },
      { href: "/blog/remote-internships-india-how-to-get-shortlisted", label: "Remote internships in India" },
      { href: "/careers", label: "Browse open remote roles" },
      { href: "/resources/career", label: "Career resources hub" },
    ],
    service: { href: "/careers", label: "Careers at NSL Digital Lab" },
    learn: { href: "/resources/career/free-ats-resume-checklist", label: "Free ATS resume checklist" },
  },
  "frontend-web-developer-interview-questions-freshers": {
    related: [
      { href: "/blog/ats-resume-format-for-remote-fresher-jobs", label: "ATS resume format for remote fresher jobs" },
      { href: "/blog/high-demand-remote-skills-30-days", label: "Remote skills you can learn in 30 days" },
      { href: "/blog/work-from-home-jobs-for-freshers-india", label: "Work-from-home jobs for freshers" },
      { href: "/blog/remote-internships-india-how-to-get-shortlisted", label: "Remote internships in India" },
      { href: "/careers", label: "Browse open remote roles" },
      { href: "/resources/career", label: "Career resources hub" },
    ],
    service: { href: "/careers/junior-react-developer-job", label: "Junior React Developer role" },
    learn: { href: "/resources/react-interview-questions", label: "React interview questions" },
  },
  "remote-internships-india-how-to-get-shortlisted": {
    related: [
      { href: "/blog/work-from-home-jobs-for-freshers-india", label: "Work-from-home jobs for freshers" },
      { href: "/blog/how-to-get-remote-digital-marketing-job-fresher", label: "Remote digital marketing job as a fresher" },
      { href: "/blog/ats-resume-format-for-remote-fresher-jobs", label: "ATS resume format for remote fresher jobs" },
      { href: "/blog/frontend-web-developer-interview-questions-freshers", label: "Frontend interview questions for freshers" },
      { href: "/careers", label: "Browse open remote roles" },
      { href: "/resources/career", label: "Career resources hub" },
    ],
    service: { href: "/careers", label: "Careers at NSL Digital Lab" },
    learn: { href: "/resources/career", label: "Free career resources" },
  },
  "high-demand-remote-skills-30-days": {
    related: [
      { href: "/blog/work-from-home-jobs-for-freshers-india", label: "Work-from-home jobs for freshers" },
      { href: "/blog/how-to-get-remote-digital-marketing-job-fresher", label: "Remote digital marketing job as a fresher" },
      { href: "/blog/ats-resume-format-for-remote-fresher-jobs", label: "ATS resume format for remote fresher jobs" },
      { href: "/blog/frontend-web-developer-interview-questions-freshers", label: "Frontend interview questions for freshers" },
      { href: "/blog/remote-internships-india-how-to-get-shortlisted", label: "Remote internships in India" },
      { href: "/careers", label: "Browse open remote roles" },
      { href: "/resources/career", label: "Career resources hub" },
    ],
    service: { href: "/careers", label: "Careers at NSL Digital Lab" },
    learn: { href: "/resources/career", label: "Free career resources" },
  },

  // —— SEO cluster (pillar: what-is-seo) ——
  "what-is-seo": {
    related: [
      { href: "/blog/seo/technical-seo-checklist", label: "Technical SEO checklist" },
      { href: "/blog/seo/seo-for-startups", label: "SEO for startups" },
      { href: "/blog/seo/website-optimization-tips", label: "Website optimization tips" },
      { href: "/blog/seo/seo-interview-questions", label: "SEO interview questions" },
    ],
    service: { href: "/services/seo-services", label: "SEO services" },
  },
  "seo-for-startups": {
    related: [
      { href: "/blog/seo/what-is-seo", label: "What is SEO?" },
      { href: "/blog/seo/technical-seo-checklist", label: "Technical SEO checklist" },
      { href: "/blog/seo/website-optimization-tips", label: "Website optimization tips" },
      { href: "/blog/digital-marketing/what-is-digital-marketing", label: "What is digital marketing?" },
    ],
    service: { href: "/services/seo-services", label: "SEO services for startups" },
  },
  "technical-seo-checklist": {
    related: [
      { href: "/blog/seo/website-optimization-tips", label: "Website optimization tips" },
      { href: "/blog/seo/what-is-seo", label: "What is SEO?" },
      { href: "/blog/seo/seo-for-startups", label: "SEO for startups" },
      { href: "/blog/seo/seo-interview-questions", label: "SEO interview questions" },
    ],
    service: { href: "/services/seo-services", label: "Technical SEO help" },
  },
  "website-optimization-tips": {
    related: [
      { href: "/blog/seo/technical-seo-checklist", label: "Technical SEO checklist" },
      { href: "/blog/seo/what-is-seo", label: "What is SEO?" },
      { href: "/blog/seo/seo-for-startups", label: "SEO for startups" },
      { href: "/blog/ui-ux/accessibility-in-ux-design", label: "Accessibility in UX design" },
    ],
    service: { href: "/services/seo-services", label: "SEO & performance services" },
  },
  "seo-interview-questions": {
    related: [
      { href: "/blog/seo/what-is-seo", label: "What is SEO?" },
      { href: "/blog/seo/technical-seo-checklist", label: "Technical SEO checklist" },
      { href: "/blog/seo/seo-for-startups", label: "SEO for startups" },
      { href: "/blog/digital-marketing/digital-marketing-interview-questions", label: "Digital marketing interview questions" },
    ],
    service: { href: "/careers", label: "SEO internships & careers" },
  },

  // —— Digital marketing cluster ——
  "what-is-digital-marketing": {
    related: [
      { href: "/blog/digital-marketing/how-to-earn-money-from-digital-marketing", label: "Earn money from digital marketing" },
      { href: "/blog/digital-marketing/digital-marketing-interview-questions", label: "Digital marketing interview questions" },
      { href: "/blog/seo/what-is-seo", label: "What is SEO?" },
      { href: "/blog/affiliate-marketing/affiliate-marketing-for-beginners", label: "Affiliate marketing for beginners" },
    ],
    service: { href: "/services/social-media-marketing", label: "Social media marketing" },
  },
  "digital-marketing-interview-questions": {
    related: [
      { href: "/blog/digital-marketing/what-is-digital-marketing", label: "What is digital marketing?" },
      { href: "/blog/digital-marketing/how-to-earn-money-from-digital-marketing", label: "Earn money from digital marketing" },
      { href: "/blog/seo/seo-interview-questions", label: "SEO interview questions" },
      { href: "/blog/seo/what-is-seo", label: "What is SEO?" },
    ],
    service: { href: "/careers", label: "Marketing internships" },
  },
  "how-to-earn-money-from-digital-marketing": {
    related: [
      { href: "/blog/affiliate-marketing/affiliate-marketing-for-beginners", label: "Affiliate marketing for beginners" },
      { href: "/blog/digital-marketing/what-is-digital-marketing", label: "What is digital marketing?" },
      { href: "/blog/digital-marketing/digital-marketing-interview-questions", label: "Digital marketing interview questions" },
      { href: "/blog/seo/seo-for-startups", label: "SEO for startups" },
    ],
    service: { href: "/services/social-media-marketing", label: "Grow with our marketing team" },
  },

  // —— Affiliate (supports monetization cluster) ——
  "affiliate-marketing-for-beginners": {
    related: [
      { href: "/blog/digital-marketing/how-to-earn-money-from-digital-marketing", label: "Earn money from digital marketing" },
      { href: "/blog/digital-marketing/what-is-digital-marketing", label: "What is digital marketing?" },
      { href: "/blog/seo/what-is-seo", label: "What is SEO?" },
      { href: "/blog/ai-tools/best-ai-tools-for-college-students", label: "AI tools for students" },
    ],
    service: { href: "/services/seo-services", label: "SEO for affiliate sites" },
  },

  // —— UI/UX cluster (pillar: ui-ux-design-in-2026) ——
  "ui-ux-design-in-2026": {
    related: [
      { href: "/blog/ui-ux/how-to-become-a-ui-ux-designer", label: "How to become a UI/UX designer" },
      { href: "/blog/ui-ux/future-of-ui-design", label: "Future of UI design" },
      { href: "/blog/ui-ux/ui-ux-design-process-explained", label: "UI/UX design process" },
      { href: "/blog/ui-ux/accessibility-in-ux-design", label: "Accessibility in UX design" },
    ],
    service: { href: "/services/ui-ux-design", label: "UI/UX design services" },
    learn: { href: "/learn/ui-ux-design", label: "Free UI/UX Design Foundations path" },
  },
  "future-of-ui-design": {
    related: [
      { href: "/blog/ui-ux/ui-ux-design-in-2026", label: "UI/UX design in 2026" },
      { href: "/blog/ui-ux/saas-dashboard-design-ideas", label: "SaaS dashboard design ideas" },
      { href: "/blog/ui-ux/ui-ux-design-process-explained", label: "UI/UX design process" },
      { href: "/blog/ai-tools/best-ai-tools-for-designers", label: "AI tools for designers" },
    ],
    service: { href: "/services/ui-ux-design", label: "UI/UX design services" },
    learn: { href: "/learn/ui-ux-design", label: "Free UI/UX Design Foundations path" },
  },
  "ui-ux-design-process-explained": {
    related: [
      { href: "/blog/ui-ux/saas-dashboard-design-ideas", label: "SaaS dashboard design ideas" },
      { href: "/blog/ui-ux/ui-ux-design-in-2026", label: "UI/UX trends in 2026" },
      { href: "/blog/ui-ux/accessibility-in-ux-design", label: "Accessibility in UX design" },
      { href: "/blog/ui-ux/future-of-ui-design", label: "Future of UI design" },
    ],
    service: { href: "/services/ui-ux-design", label: "UI/UX design services" },
    learn: { href: "/learn/ui-ux-design", label: "Free UI/UX Design Foundations path" },
  },
  "ui-ux-design-principles": {
    related: [
      { href: "/blog/ui-ux/ui-ux-design-process-explained", label: "UI/UX design process" },
      { href: "/blog/ui-ux/accessibility-in-ux-design", label: "Accessibility in UX design" },
      { href: "/blog/ui-ux/ui-ux-design-in-2026", label: "UI/UX design in 2026" },
      { href: "/blog/ui-ux/future-of-ui-design", label: "Future of UI design" },
    ],
    service: { href: "/services/ui-ux-design", label: "UI/UX design services" },
    learn: { href: "/learn/ui-ux-design", label: "Free UI/UX Design Foundations path" },
  },
  "saas-dashboard-design-ideas": {
    related: [
      { href: "/blog/ui-ux/ui-ux-design-process-explained", label: "UI/UX design process" },
      { href: "/blog/ui-ux/ui-ux-design-in-2026", label: "UI/UX design in 2026" },
      { href: "/blog/ui-ux/future-of-ui-design", label: "Future of UI design" },
      { href: "/blog/ui-ux/accessibility-in-ux-design", label: "Accessibility in UX design" },
    ],
    service: { href: "/services/ui-ux-design", label: "SaaS UI/UX design" },
    learn: { href: "/learn/ui-ux-design", label: "Free UI/UX Design Foundations path" },
  },
  "accessibility-in-ux-design": {
    related: [
      { href: "/blog/ui-ux/ui-ux-design-in-2026", label: "UI/UX design in 2026" },
      { href: "/blog/ui-ux/ui-ux-design-process-explained", label: "UI/UX design process" },
      { href: "/blog/seo/website-optimization-tips", label: "Website optimization tips" },
      { href: "/blog/ui-ux/future-of-ui-design", label: "Future of UI design" },
    ],
    service: { href: "/services/ui-ux-design", label: "Inclusive UI/UX design" },
    learn: { href: "/learn/ui-ux-design", label: "Free UI/UX Design Foundations path" },
  },
  "how-to-become-a-ui-ux-designer": {
    related: [
      { href: "/blog/ui-ux/ui-ux-design-process-explained", label: "UI/UX design process" },
      { href: "/blog/ui-ux/ui-ux-design-principles", label: "UI/UX design principles" },
      { href: "/blog/ui-ux/ui-ux-design-in-2026", label: "UI/UX design in 2026" },
      { href: "/blog/ai-tools/best-ai-tools-for-designers", label: "AI tools for designers" },
    ],
    service: { href: "/ui-ux-internship", label: "UI/UX internship" },
    learn: { href: "/learn/ui-ux-design", label: "Free UI/UX Design Foundations path" },
  },

  // —— AI tools cluster ——
  "best-ai-tools-for-college-students": {
    related: [
      { href: "/blog/ai-tools/best-ai-tools-for-designers", label: "AI tools for designers" },
      { href: "/blog/digital-marketing/digital-marketing-interview-questions", label: "Digital marketing interview prep" },
      { href: "/blog/seo/seo-interview-questions", label: "SEO interview questions" },
      { href: "/blog/affiliate-marketing/affiliate-marketing-for-beginners", label: "Affiliate marketing guide" },
    ],
    service: { href: "/blog", label: "More guides on our blog" },
    learn: { href: "/learn/react-foundations", label: "Free React Foundations path" },
  },

  "how-to-use-chatgpt": {
    related: [
      {
        href: "/blog/ai-tools/best-ai-tools-for-college-students",
        label: "Best AI tools for students",
      },
      {
        href: "/blog/digital-marketing/how-to-earn-money-from-digital-marketing",
        label: "Earn money from digital marketing",
      },
      {
        href: "/blog/affiliate-marketing/affiliate-marketing-for-beginners",
        label: "Affiliate marketing for beginners",
      },
      {
        href: "/blog/seo/seo-interview-questions",
        label: "SEO interview questions",
      },
    ],

    service: {
      href: "/blog",
      label: "Explore more AI guides",
    },
    learn: { href: "/learn/react-foundations", label: "Free React Foundations path" },
  },
  
  "best-ai-tools-for-designers": {
    related: [
      { href: "/blog/ai-tools/best-ai-tools-for-college-students", label: "AI tools for students" },
      { href: "/blog/ui-ux/future-of-ui-design", label: "Future of UI design" },
      { href: "/blog/ui-ux/ui-ux-design-process-explained", label: "UI/UX design process" },
      { href: "/blog/ui-ux/saas-dashboard-design-ideas", label: "SaaS dashboard design" },
    ],
    service: { href: "/services/ui-ux-design", label: "UI/UX design services" },
    learn: { href: "/learn/ui-ux-design", label: "Free UI/UX Design Foundations path" },
  },
  "create-and-sell-digital-products-using-chatgpt": {
  related: [
    {
      href: "/blog/ai-tools/how-to-use-chatgpt",
      label: "How to use ChatGPT",
    },
    {
      href: "/blog/ai-tools/chatgpt-vs-gemini-vs-claude",
      label: "ChatGPT vs Gemini vs Claude",
    },
    {
      href: "/blog/digital-marketing/how-to-earn-money-from-digital-marketing",
      label: "How to earn money from digital marketing",
    },
    {
      href: "/blog/affiliate-marketing/affiliate-marketing-for-beginners",
      label: "Affiliate marketing for beginners",
    },
  ],
  service: {
    href: "/services/digital-marketing",
    label: "Digital marketing services",
  },
},

  // —— YouTube SEO cluster (AI, English, interview, Figma) ——
  "free-ai-tools-for-students-2027": {
    related: [
      { href: "/blog/ai-tools/best-ai-tools-for-college-students", label: "Best AI tools for college students" },
      { href: "/blog/ai-tools/how-to-use-chatgpt", label: "How to use ChatGPT" },
      { href: "/blog/office-english-phrases-that-sound-professional", label: "Office English phrases that sound professional" },
      { href: "/resources/free-chatgpt-prompts-job-seekers-2026", label: "Free ChatGPT prompts for job seekers" },
      { href: "/resources", label: "Free resources library" },
    ],
    learn: { href: "/resources/chatgpt-prompt-pack", label: "ChatGPT prompt pack" },
  },
  "office-english-phrases-that-sound-professional": {
    related: [
      { href: "/blog/tell-me-about-yourself-it-interview", label: "Tell me about yourself in an IT interview" },
      { href: "/blog/how-to-answer-why-should-we-hire-you", label: "How to answer why should we hire you" },
      { href: "/resources/spoken-english-practice-sheet", label: "Spoken English practice sheet" },
      { href: "/resources/500-tongue-twisters-english-pronunciation", label: "500 tongue twisters for pronunciation" },
      { href: "/resources", label: "Free resources library" },
    ],
    learn: { href: "/resources/career/best-english-speaking-courses", label: "English speaking resources for job seekers" },
  },
  "how-to-answer-why-should-we-hire-you": {
    related: [
      { href: "/blog/tell-me-about-yourself-it-interview", label: "Tell me about yourself in an IT interview" },
      { href: "/blog/office-english-phrases-that-sound-professional", label: "Office English phrases that sound professional" },
      { href: "/blog/frontend-web-developer-interview-questions-freshers", label: "Frontend interview questions for freshers" },
      { href: "/blog/ats-resume-format-for-remote-fresher-jobs", label: "ATS resume format for remote fresher jobs" },
      { href: "/resources/career", label: "Career resources hub" },
    ],
    learn: { href: "/resources/career/free-ats-resume-checklist", label: "Free ATS resume checklist" },
  },
  "tell-me-about-yourself-it-interview": {
    related: [
      { href: "/blog/how-to-answer-why-should-we-hire-you", label: "How to answer why should we hire you" },
      { href: "/blog/office-english-phrases-that-sound-professional", label: "Office English phrases that sound professional" },
      { href: "/blog/frontend-web-developer-interview-questions-freshers", label: "Frontend interview questions for freshers" },
      { href: "/blog/ui-ux/how-to-become-a-ui-ux-designer", label: "How to become a UI/UX designer" },
      { href: "/resources/spoken-english-practice-sheet", label: "Spoken English practice sheet" },
    ],
    learn: { href: "/resources/career", label: "Free career resources" },
  },
  "figma-auto-layout-shortcut": {
    related: [
      { href: "/blog/ui-ux/how-to-become-a-ui-ux-designer", label: "How to become a UI/UX designer" },
      { href: "/blog/ui-ux/ui-ux-design-principles", label: "UI/UX design principles" },
      { href: "/blog/ui-ux/ui-ux-design-process-explained", label: "UI/UX design process" },
      { href: "/resources/figma-auto-layout-cheat-sheet", label: "Figma Auto Layout cheat sheet" },
      { href: "/resources/figma-shortcuts-cheat-sheet", label: "Figma shortcuts cheat sheet" },
    ],
    service: { href: "/services/ui-ux-design", label: "UI/UX design services" },
    learn: { href: "/learn/ui-ux-design", label: "Free UI/UX Design Foundations path" },
  },

  "500-bootstrap-5-500-tailwind-html-templates": {
    related: [
      { href: "/free-website-templates", label: "Website templates bundle overview" },
      { href: "/blog/seo/website-optimization-tips", label: "Website optimization tips" },
      { href: "/blog/ui-ux/ui-ux-design-principles", label: "UI/UX design principles" },
      { href: "/blog/ui-ux/future-of-ui-design", label: "Future of UI design" },
    ],
    service: { href: "/services", label: "Web development services" },
  },

};

export function getBlogLinks(slug: string): BlogLinkSet {
  return (
    blogInternalLinks[slug] ?? {
      related: [{ href: "/blog", label: "All blog articles" }],
      service: { href: "/services", label: "Our services" },
    }
  );
}
