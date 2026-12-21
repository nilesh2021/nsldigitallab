import { Helmet } from "react-helmet-async";
import { CheckCircle2, ArrowRight, Linkedin, Instagram, FileText } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";

import SEO from "../../seo/SEO";

const LINKEDIN_URL = "https://www.linkedin.com/company/nsldigitallab/";
const INSTAGRAM_URL = "https://www.instagram.com/nsldigitallab";

const CAREER_RESOURCES = [
  {
    title: "Free ATS resume template (freshers)",
    href: "/resources/free-ats-resume-template-freshers-2026",
  },
  {
    title: "Job application tracker (spreadsheet)",
    href: "/resources/free-job-application-tracker",
  },
  {
    title: "SEO interview questions",
    href: "/resources/seo-interview-questions",
  },
  {
    title: "Digital marketing interview questions",
    href: "/resources/digital-marketing-interview-questions",
  },
  {
    title: "ChatGPT prompts for job seekers",
    href: "/resources/free-chatgpt-prompts-job-seekers-2026",
  },
];

export default function ThankYouPage() {
  const [params] = useSearchParams();
  const type = params.get("type");

  const content = {
    career: {
      title: "Application submitted",
      description: "We'll review it and get back to you if there's a match.",
      button: "Browse all career resources",
      link: "/resources/career",
      showCareerResources: true,
    },
    contact: {
      title: "Thank You!",
      description:
        "We've received your enquiry. Our team will contact you within 24 hours.",
      button: "Back to Home",
      link: "/",
      showCareerResources: false,
    },
    newsletter: {
      title: "You're subscribed!",
      description:
        "You'll get remote job alerts and career resources for your selected track.",
      button: "Explore career resources",
      link: "/resources/career",
      showCareerResources: false,
    },
    resource: {
      title: "Download started!",
      description:
        "Your resource is ready. We hope it helps you learn and grow.",
      button: "Explore resources",
      link: "/resources",
      showCareerResources: false,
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

      <main className="flex min-h-screen items-center justify-center bg-[#050816] px-6 py-16">
        <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-xl">
          <CheckCircle2 className="mx-auto h-14 w-14 text-green-400" />

          <h1 className="mt-6 text-3xl font-bold text-white sm:text-4xl">{page.title}</h1>

          <p className="mt-3 text-base text-slate-300">{page.description}</p>

          {page.showCareerResources ? (
            <div className="mt-8 text-left">
              <p className="text-center text-sm font-medium text-slate-200">
                Free tools while you wait
              </p>
              <ul className="mt-4 space-y-2">
                {CAREER_RESOURCES.map((item) => (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-400/40 hover:text-white"
                    >
                      <FileText className="h-4 w-4 shrink-0 text-cyan-400" />
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <p className="mt-8 text-sm text-slate-400">Follow us</p>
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

          <Link
            to={page.link}
            className="mt-8 inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-slate-300 transition hover:text-white"
          >
            {page.button}
            <ArrowRight size={18} />
          </Link>
        </div>
      </main>
    </>
  );
}