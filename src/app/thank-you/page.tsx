import { CheckCircle2, ArrowRight, Linkedin, Instagram, FileText, Briefcase } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";

import SEO from "../../seo/SEO";

const LINKEDIN_URL = "https://www.linkedin.com/company/nsldigitallab/";
const INSTAGRAM_URL = "https://www.instagram.com/nsldigitallab";

const TOP_CAREER_RESOURCES = [
  {
    title: "Free ATS resume template (freshers 2026)",
    description: "Word + PDF pack formatted for applicant tracking systems.",
    href: "/resources/free-ats-resume-template-freshers-2026",
  },
  {
    title: "Job application tracker",
    description: "Spreadsheet to track roles, status, and follow-ups.",
    href: "/resources/free-job-application-tracker",
  },
  {
    title: "ChatGPT prompts for job seekers",
    description: "AI prompts for resumes, cover letters, and interviews.",
    href: "/resources/free-chatgpt-prompts-job-seekers-2026",
  },
];

const MORE_RESOURCES = [
  { title: "SEO interview questions", href: "/resources/seo-interview-questions" },
  {
    title: "Digital marketing interview questions",
    href: "/resources/digital-marketing-interview-questions",
  },
];

export default function ThankYouPage() {
  const [params] = useSearchParams();
  const type = params.get("type");

  const isJobSeeker = type === "career" || type === "newsletter";

  const content = {
    career: {
      title: "Application submitted",
      description: "We'll review your application and email you if there's a match.",
    },
    newsletter: {
      title: "You're on the list!",
      description:
        "Check your inbox for weekly remote & fresher job alerts. Your free resource links are below.",
    },
    contact: {
      title: "Thank you!",
      description:
        "We've received your enquiry. Our team will contact you within 24 hours.",
    },
    resource: {
      title: "Download started!",
      description:
        "Your resource is ready. We hope it helps you learn and grow.",
    },
  };

  const page = content[type as keyof typeof content] || content.contact;

  return (
    <>
      <SEO
        title={`${page.title} | NSL Digital Lab`}
        description={page.description}
        canonical="/thank-you"
        robots="noindex, follow"
      />

      <main className="min-h-screen bg-[#050816] px-6 py-16">
        <div className="mx-auto w-full max-w-3xl">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-xl sm:p-10">
            <CheckCircle2 className="mx-auto h-14 w-14 text-green-400" />
            <h1 className="mt-6 text-3xl font-bold text-white sm:text-4xl">{page.title}</h1>
            <p className="mt-3 text-base text-slate-300">{page.description}</p>

            {isJobSeeker ? (
              <div className="mt-10 text-left">
                <p className="text-center text-sm font-semibold uppercase tracking-wide text-cyan-300/90">
                  Free career toolkit
                </p>
                <CareerResourceCards />
              </div>
            ) : null}

            <Link
              to="/careers"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:opacity-95 sm:w-auto"
            >
              <Briefcase className="h-4 w-4" />
              Browse open remote roles
            </Link>

            <p className="mt-10 text-sm text-slate-400">Follow NSL Digital Lab</p>
            <div className="mt-3 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0A66C2] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0c75dc]"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#f58529] via-[#dd2a7b] to-[#8134af] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
              >
                <Instagram className="h-4 w-4" />
                Instagram
              </a>
            </div>

            {isJobSeeker ? (
              <Link
                to="/resources/career"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-white"
              >
                Explore all career resources
                <ArrowRight size={18} />
              </Link>
            ) : (
              <Link
                to="/"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-white"
              >
                Back to home
                <ArrowRight size={18} />
              </Link>
            )}
          </div>

          {isJobSeeker ? (
            <ul className="mt-6 flex flex-wrap justify-center gap-4 text-sm text-slate-500">
              {MORE_RESOURCES.map((item) => (
                <li key={item.href}>
                  <Link to={item.href} className="hover:text-cyan-300">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </main>
    </>
  );
}

function CareerResourceCards() {
  return (
    <ul className="mt-6 grid gap-4 sm:grid-cols-3">
      {TOP_CAREER_RESOURCES.map((item) => (
        <li key={item.href}>
          <Link
            to={item.href}
            className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-left transition hover:border-cyan-400/40 hover:bg-white/[0.06]"
          >
            <FileText className="h-5 w-5 text-cyan-400" />
            <span className="mt-3 text-sm font-semibold text-white">{item.title}</span>
            <span className="mt-1 text-xs leading-relaxed text-slate-400">{item.description}</span>
            <span className="mt-3 text-xs font-medium text-cyan-300">Open resource →</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}