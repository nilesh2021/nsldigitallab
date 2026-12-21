# Post-deploy smoke checklist — nsldigitallab.com

Use after Vercel deploy when routing, prerender, sitemap, or career lead capture changed.

---

## Suggested git commit message

Your `main` branch may already include these changes. For the next commit (or to replace a vague message on a local-only commit), use:

```
fix: prerender all public routes, apex canonicals, and career lead capture

Prerender every sitemap route for Vercel static hosting, add www→apex redirect,
regenerate sitemap (147 URLs), unify career apply → thank-you + GA generate_lead,
and add job-alerts marketing opt-in with Apps Script UTM/role fields.
```

---

## 1. Redirect & hosting (2 min)

| Check | How | Expected |
|--------|-----|----------|
| www → apex | `curl -sI https://www.nsldigitallab.com/careers` | `301` → `https://nsldigitallab.com/careers` |
| API still live | Submit one test career form (staging email) | `POST /api/career-application` → `200`, body `{ ok: true, id: "..." }` |
| career-crud not indexed | `curl -s https://nsldigitallab.com/career-crud` | Page loads; HTML contains `noindex` |
| career-crud not in sitemap | `curl -s https://nsldigitallab.com/sitemap.xml \| findstr career-crud` | No match |

---

## 2. Priority direct-load smoke (manual)

Open in **incognito** (hard refresh). Each must be **HTTP 200** with `<title>`, meta description, and canonical `https://nsldigitallab.com/...`.

| URL | Why |
|-----|-----|
| `/` | Home |
| `/thank-you` | Career/newsletter completion (not in sitemap as index target; still must 200) |
| `/seo-internship-mumbai` | Previously 404 |
| `/seo-internship-pune` | Previously 404 |
| `/ui-ux-internship` | Previously 404 |
| `/resources` | Resources hub |
| `/resources/free-ats-resume-template-freshers-2026` | Lead magnet |
| `/resources/free-job-application-tracker` | Thank-you link target |
| `/blog/seo/what-is-seo` | Blog sample |
| `/learn/ui-ux-design` | Learn hub |
| `/services/seo-services` | Fixed canonical (`/services/` not `comservices`) |
| `/careers` | Listing + job alerts bar |
| `/careers/video-creator-freelancer-job` | Reference conversion page |
| `/careers/ui-ux-designer-job` | Previously weak GA path |
| `/careers/digital-marketing-executive-job` | JobPosting eligible |
| `/careers/data-entry-remote-job` | General data entry role |
| `/careers/data-entry-jobs-remote` | Digital catalog role (distinct copy/canonical) |

**Head checks (PowerShell):**

```powershell
$u = "https://nsldigitallab.com/seo-internship-mumbai"
(Invoke-WebRequest -Uri $u -UseBasicParsing).StatusCode
(Invoke-WebRequest -Uri $u -UseBasicParsing).Content -match 'rel="canonical" href="https://nsldigitallab.com/'
```

---

## 3. Full sitemap sweep (147 URLs)

**Local (after build):** `npm run build` already runs `verify-prerender.mjs`.

**Production:**

```bash
node src/scripts/smoke-sitemap-urls.mjs
# or preview/staging:
node src/scripts/smoke-sitemap-urls.mjs https://your-preview.vercel.app
```

Exit code `0` only if every sitemap URL returns HTTP 200.

---

## 4. Career forms & GA4

| Page | Action | Expected |
|------|--------|----------|
| `/careers` | Job alerts bar → valid email + role | Redirect `/thank-you?type=newsletter` |
| `/careers/ui-ux-designer-job` | Full apply + opt-in checked | `/thank-you?type=career`; sheet row with `marketingRole` |
| `/careers/digital-marketing-executive-job` | Same | `generate_lead` in GA4 DebugView (confirmed `ok` + `id` only) |
| `/careers/data-entry-remote-job` | Same | Same |

Apps Script: deploy **New version** after merging `docs/APPS-SCRIPT-REFERENCE.gs` (columns: UTM, `marketingOptIn`, `marketingRole`).

---

## 5. JobPosting JSON-LD

View source on:

- `/careers/data-entry-jobs-remote`
- `/careers/digital-marketing-executive-job`
- `/careers/video-creator-freelancer-job`

Each should contain one `application/ld+json` block with `@type": "JobPosting"`.

---

## 6. All 147 sitemap URLs

Check off after `smoke-sitemap-urls.mjs` passes or spot-verify.

- [ ] https://nsldigitallab.com/
- [ ] https://nsldigitallab.com/affiliate-disclosure
- [ ] https://nsldigitallab.com/blog
- [ ] https://nsldigitallab.com/blog/affiliate-marketing/affiliate-marketing-for-beginners
- [ ] https://nsldigitallab.com/blog/affiliate-marketing/earning-money-with-affiliate-marketing
- [ ] https://nsldigitallab.com/blog/ai-tools/best-ai-tools-for-college-students
- [ ] https://nsldigitallab.com/blog/ai-tools/best-ai-tools-for-designers
- [ ] https://nsldigitallab.com/blog/ai-tools/create-and-sell-digital-products-using-chatgpt
- [ ] https://nsldigitallab.com/blog/ai-tools/how-to-use-chatgpt
- [ ] https://nsldigitallab.com/blog/ai-tools/how-to-use-github-copilot-in-vscode
- [ ] https://nsldigitallab.com/blog/career/data-entry-skills-for-beginners
- [ ] https://nsldigitallab.com/blog/career/how-to-check-if-remote-data-entry-job-is-legit
- [ ] https://nsldigitallab.com/blog/career/how-to-get-remote-data-entry-jobs-in-india
- [ ] https://nsldigitallab.com/blog/digital-marketing/digital-marketing-interview-questions
- [ ] https://nsldigitallab.com/blog/digital-marketing/how-paid-advertising-works
- [ ] https://nsldigitallab.com/blog/digital-marketing/how-to-earn-money-from-digital-marketing
- [ ] https://nsldigitallab.com/blog/digital-marketing/what-is-digital-marketing
- [ ] https://nsldigitallab.com/blog/seo/seo-for-startups
- [ ] https://nsldigitallab.com/blog/seo/seo-interview-questions
- [ ] https://nsldigitallab.com/blog/seo/technical-seo-checklist
- [ ] https://nsldigitallab.com/blog/seo/website-optimization-tips
- [ ] https://nsldigitallab.com/blog/seo/what-is-seo
- [ ] https://nsldigitallab.com/blog/ui-ux/accessibility-in-ux-design
- [ ] https://nsldigitallab.com/blog/ui-ux/future-of-ui-design
- [ ] https://nsldigitallab.com/blog/ui-ux/how-to-become-a-ui-ux-designer
- [ ] https://nsldigitallab.com/blog/ui-ux/saas-dashboard-design-guide
- [ ] https://nsldigitallab.com/blog/ui-ux/saas-dashboard-design-ideas
- [ ] https://nsldigitallab.com/blog/ui-ux/ui-ux-design-in-2026
- [ ] https://nsldigitallab.com/blog/ui-ux/ui-ux-design-principles
- [ ] https://nsldigitallab.com/blog/ui-ux/ui-ux-design-process-explained
- [ ] https://nsldigitallab.com/blog/web-development/500-bootstrap-5-500-tailwind-html-templates
- [ ] https://nsldigitallab.com/careers
- [ ] https://nsldigitallab.com/careers/content-writer-job
- [ ] https://nsldigitallab.com/careers/data-entry-jobs-remote
- [ ] https://nsldigitallab.com/careers/data-entry-remote-job
- [ ] https://nsldigitallab.com/careers/digital-marketing-executive-job
- [ ] https://nsldigitallab.com/careers/seo-executive-job
- [ ] https://nsldigitallab.com/careers/ui-ux-designer-job
- [ ] https://nsldigitallab.com/careers/video-creator-freelancer-job
- [ ] https://nsldigitallab.com/case-studies
- [ ] https://nsldigitallab.com/case-studies/online-wine-shopping
- [ ] https://nsldigitallab.com/cookie-policy
- [ ] https://nsldigitallab.com/disclaimer
- [ ] https://nsldigitallab.com/free-website-templates
- [ ] https://nsldigitallab.com/learn
- [ ] https://nsldigitallab.com/learn/digital-marketing-foundations
- [ ] https://nsldigitallab.com/learn/digital-marketing-foundations/analytics-and-marketing-performance
- [ ] https://nsldigitallab.com/learn/digital-marketing-foundations/audience-and-market-research
- [ ] https://nsldigitallab.com/learn/digital-marketing-foundations/complete-digital-marketing-campaign
- [ ] https://nsldigitallab.com/learn/digital-marketing-foundations/content-marketing-and-social-media
- [ ] https://nsldigitallab.com/learn/digital-marketing-foundations/digital-marketing-fundamentals
- [ ] https://nsldigitallab.com/learn/digital-marketing-foundations/digital-marketing-strategy
- [ ] https://nsldigitallab.com/learn/digital-marketing-foundations/email-marketing-and-conversion
- [ ] https://nsldigitallab.com/learn/digital-marketing-foundations/paid-advertising-and-google-ads
- [ ] https://nsldigitallab.com/learn/digital-marketing-foundations/seo-foundations
- [ ] https://nsldigitallab.com/learn/digital-marketing-foundations/social-media-advertising
- [ ] https://nsldigitallab.com/learn/react-foundations
- [ ] https://nsldigitallab.com/learn/react-foundations/conditional-rendering-and-lists
- [ ] https://nsldigitallab.com/learn/react-foundations/final-react-project-and-deployment
- [ ] https://nsldigitallab.com/learn/react-foundations/forms-and-user-input
- [ ] https://nsldigitallab.com/learn/react-foundations/jsx-and-components
- [ ] https://nsldigitallab.com/learn/react-foundations/props-and-component-composition
- [ ] https://nsldigitallab.com/learn/react-foundations/react-and-modern-frontend
- [ ] https://nsldigitallab.com/learn/react-foundations/reusable-architecture-and-custom-hooks
- [ ] https://nsldigitallab.com/learn/react-foundations/routing
- [ ] https://nsldigitallab.com/learn/react-foundations/state-and-events
- [ ] https://nsldigitallab.com/learn/react-foundations/useeffect-and-api-data
- [ ] https://nsldigitallab.com/learn/spoken-english-communication
- [ ] https://nsldigitallab.com/learn/spoken-english-communication/daily-conversation-skills
- [ ] https://nsldigitallab.com/learn/spoken-english-communication/grammar-for-speaking
- [ ] https://nsldigitallab.com/learn/spoken-english-communication/interview-communication
- [ ] https://nsldigitallab.com/learn/spoken-english-communication/professional-english
- [ ] https://nsldigitallab.com/learn/spoken-english-communication/pronunciation-practice
- [ ] https://nsldigitallab.com/learn/spoken-english-communication/speak-with-confidence
- [ ] https://nsldigitallab.com/learn/ui-ux-design
- [ ] https://nsldigitallab.com/learn/ui-ux-design/complete-ui-ux-case-study
- [ ] https://nsldigitallab.com/learn/ui-ux-design/define-understand-the-user
- [ ] https://nsldigitallab.com/learn/ui-ux-design/discovery-understand-the-problem
- [ ] https://nsldigitallab.com/learn/ui-ux-design/figma-foundations
- [ ] https://nsldigitallab.com/learn/ui-ux-design/ideation-generate-solutions
- [ ] https://nsldigitallab.com/learn/ui-ux-design/introduction-to-ui-ux-design
- [ ] https://nsldigitallab.com/learn/ui-ux-design/prototyping-testing-accessibility
- [ ] https://nsldigitallab.com/learn/ui-ux-design/ui-design-foundations
- [ ] https://nsldigitallab.com/learn/ui-ux-design/ui-ux-principles-and-nielsen-heuristics
- [ ] https://nsldigitallab.com/learn/ui-ux-design/wireframing
- [ ] https://nsldigitallab.com/privacy-policy
- [ ] https://nsldigitallab.com/remote-seo-internship
- [ ] https://nsldigitallab.com/resources
- [ ] https://nsldigitallab.com/resources/500-tongue-twisters-english-pronunciation
- [ ] https://nsldigitallab.com/resources/career
- [ ] https://nsldigitallab.com/resources/career/best-ai-resume-builders
- [ ] https://nsldigitallab.com/resources/career/best-ats-resume-tools
- [ ] https://nsldigitallab.com/resources/career/best-career-courses
- [ ] https://nsldigitallab.com/resources/career/best-career-development-platforms
- [ ] https://nsldigitallab.com/resources/career/best-cover-letter-tools
- [ ] https://nsldigitallab.com/resources/career/best-english-speaking-courses
- [ ] https://nsldigitallab.com/resources/career/best-interview-preparation-tools
- [ ] https://nsldigitallab.com/resources/career/best-job-search-tools
- [ ] https://nsldigitallab.com/resources/career/best-online-courses-for-job-seekers
- [ ] https://nsldigitallab.com/resources/career/best-resume-builders
- [ ] https://nsldigitallab.com/resources/career/best-resume-writing-services
- [ ] https://nsldigitallab.com/resources/career/best-tools-for-freelancers
- [ ] https://nsldigitallab.com/resources/career/best-writing-tools-for-job-seekers
- [ ] https://nsldigitallab.com/resources/career/free-ats-resume-checklist
- [ ] https://nsldigitallab.com/resources/career/resume-io-review
- [ ] https://nsldigitallab.com/resources/career/resume-io-vs-zety
- [ ] https://nsldigitallab.com/resources/career/rezi-review
- [ ] https://nsldigitallab.com/resources/career/rezi-vs-resume-io
- [ ] https://nsldigitallab.com/resources/career/rezi-vs-zety
- [ ] https://nsldigitallab.com/resources/career/topresume-review
- [ ] https://nsldigitallab.com/resources/career/zety-review
- [ ] https://nsldigitallab.com/resources/color-contrast-guide-ui-designers
- [ ] https://nsldigitallab.com/resources/digital-marketing-checklist
- [ ] https://nsldigitallab.com/resources/digital-marketing-interview-questions
- [ ] https://nsldigitallab.com/resources/figma-auto-layout-cheat-sheet
- [ ] https://nsldigitallab.com/resources/figma-shortcuts-cheat-sheet
- [ ] https://nsldigitallab.com/resources/figma-website-wireframe-kit
- [ ] https://nsldigitallab.com/resources/free-ats-resume-template-freshers-2026
- [ ] https://nsldigitallab.com/resources/free-chatgpt-prompts-job-seekers-2026
- [ ] https://nsldigitallab.com/resources/free-job-application-tracker
- [ ] https://nsldigitallab.com/resources/free-ui-ux-design-ebook
- [ ] https://nsldigitallab.com/resources/react-interview-questions
- [ ] https://nsldigitallab.com/resources/seo-checklist
- [ ] https://nsldigitallab.com/resources/seo-interview-questions
- [ ] https://nsldigitallab.com/resources/spoken-english-practice-sheet
- [ ] https://nsldigitallab.com/resources/thank-you
- [ ] https://nsldigitallab.com/resources/typography-cheat-sheet-ui-designers
- [ ] https://nsldigitallab.com/resources/ui-design-checklist
- [ ] https://nsldigitallab.com/resources/ui-ux-design-process-cheat-sheet
- [ ] https://nsldigitallab.com/resources/ui-ux-designer-resume-template
- [ ] https://nsldigitallab.com/resources/ui-ux-internship-starter-kit
- [ ] https://nsldigitallab.com/resources/ui-ux-interview-questions
- [ ] https://nsldigitallab.com/resources/ui-ux-portfolio-checklist
- [ ] https://nsldigitallab.com/resources/ux-case-study-template
- [ ] https://nsldigitallab.com/resources/ux-research-starter-kit
- [ ] https://nsldigitallab.com/resources/website-usability-checklist
- [ ] https://nsldigitallab.com/resources/welcome
- [ ] https://nsldigitallab.com/seo-internship-mumbai
- [ ] https://nsldigitallab.com/seo-internship-pune
- [ ] https://nsldigitallab.com/services
- [ ] https://nsldigitallab.com/services/seo-services
- [ ] https://nsldigitallab.com/services/social-media-marketing
- [ ] https://nsldigitallab.com/services/ui-ux-design
- [ ] https://nsldigitallab.com/services/web-design
- [ ] https://nsldigitallab.com/terms-and-conditions
- [ ] https://nsldigitallab.com/thank-you
- [ ] https://nsldigitallab.com/ui-ux-internship

---

*Regenerate URL list after sitemap changes: `npm run sitemap` then update section 6 from `public/sitemap.xml`.*