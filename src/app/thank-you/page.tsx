import { useEffect } from "react";
import { CheckCircle2, ArrowRight, Linkedin, Instagram, Briefcase, Youtube, X } from "lucide-react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";

import SEO from "../../seo/SEO";
import {
  trackYoutubeSubscribeClick,
  YOUTUBE_SUBSCRIBE_URL,
} from "../../utils/analytics";

const LINKEDIN_URL = "https://www.linkedin.com/company/nsldigitallab/";
const INSTAGRAM_URL = "https://www.instagram.com/nsldigitallab";
const RESOURCE_LINKS_ID = "career-free-resources";

const MORE_RESOURCES = [
  { title: "SEO interview questions", href: "/resources/seo-interview-questions" },
  {
    title: "Digital marketing interview questions",
    href: "/resources/digital-marketing-interview-questions",
  },
];

export default function ThankYouPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const type = params.get("type");

  const isJobSeeker = type === "career" || type === "newsletter";
  const showYoutubeCard = type === "newsletter" || type === "career";

  const content = {
    career: {
      title: "Application submitted",
      description: "We'll review your application and email you if there's a match.",
    },
    newsletter: {
      title: "You're on the list! 🎉",
      description:
        "Check your inbox. Your welcome email from hello@nsldigitallab.com is on its way with remote & fresher job alerts.",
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
  const closeFallback = isJobSeeker ? "/careers" : "/";

  const closeThankYou = () => {
    const historyIndex = window.history.state?.idx;
    if (typeof historyIndex === "number" && historyIndex > 0) {
      navigate(-1);
      return;
    }
    navigate(closeFallback);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const historyIndex = window.history.state?.idx;
      if (typeof historyIndex === "number" && historyIndex > 0) {
        navigate(-1);
        return;
      }
      navigate(closeFallback);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeFallback, navigate]);

  const scrollToResources = () => {
    document.getElementById(RESOURCE_LINKS_ID)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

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
          <div className="relative rounded-3xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-xl sm:p-10">
            <button
              type="button"
              onClick={closeThankYou}
              aria-label="Close thank you"
              className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-300 transition hover:bg-white/10 hover:text-white sm:right-4 sm:top-4"
            >
              <X className="h-5 w-5" />
            </button>
            <CheckCircle2 className="mx-auto h-14 w-14 text-green-400" />
            <h1 className="mt-6 text-3xl font-bold text-white sm:text-4xl">{page.title}</h1>
            <p className="mt-3 text-base text-slate-300">{page.description}</p>

            {showYoutubeCard ? <YoutubeSubscribeCard onMaybeLater={scrollToResources} /> : null}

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
                id={RESOURCE_LINKS_ID}
                to="/resources/career"
                className="mt-8 inline-flex scroll-mt-24 items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-white"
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

function YoutubeSubscribeCard({ onMaybeLater }: { onMaybeLater: () => void }) {
  return (
    <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6 text-center sm:p-7">
      <Youtube className="mx-auto h-8 w-8 text-red-500" aria-hidden="true" />
      <h2 className="mt-3 text-lg font-semibold text-white sm:text-xl">
        One more step: join us on YouTube
      </h2>
      <p className="mt-2 text-sm leading-6 text-slate-300">
        Free tutorials on UI/UX, SEO, digital marketing and remote job tips. New videos every week.
      </p>
      <a
        href={YOUTUBE_SUBSCRIBE_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackYoutubeSubscribeClick("thank_you")}
        className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-700 sm:w-auto"
      >
        ▶ Subscribe on YouTube
      </a>
      <div className="mt-3">
        <button
          type="button"
          onClick={onMaybeLater}
          className="text-sm text-slate-400 underline-offset-2 transition hover:text-white hover:underline"
        >
          Maybe later
        </button>
      </div>
    </div>
  );
}
