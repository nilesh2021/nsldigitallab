import { useEffect, useState } from "react";
import { CheckCircle2, ArrowRight, Linkedin, Instagram, Briefcase, Youtube, X } from "lucide-react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";

import SEO from "../../seo/SEO";
import {
  trackEvent,
  trackYoutubeSubscribeClick,
  YOUTUBE_SUBSCRIBE_URL,
} from "../../utils/analytics";

const LINKEDIN_URL = "https://www.linkedin.com/company/nsldigitallab/";
const INSTAGRAM_URL = "https://www.instagram.com/nsldigitallab";
const MAYBE_LATER_COUNT_KEY = "nsl_thank_you_maybe_later_clicks";

function readMaybeLaterCount(): number {
  try {
    const stored = Number.parseInt(window.localStorage.getItem(MAYBE_LATER_COUNT_KEY) ?? "0", 10);
    return Number.isFinite(stored) && stored > 0 ? stored : 0;
  } catch {
    return 0;
  }
}

function incrementMaybeLaterCount(): number {
  const next = readMaybeLaterCount() + 1;
  try {
    window.localStorage.setItem(MAYBE_LATER_COUNT_KEY, String(next));
  } catch {
    // Keep the in-memory count even if storage is blocked.
  }
  return next;
}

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
      title: "You're on the list!",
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

            {showYoutubeCard ? (
              <YoutubeSubscribeCard leadType={type} />
            ) : (
              <>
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

                <Link
                  to="/"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-white"
                >
                  Back to home
                  <ArrowRight size={18} />
                </Link>
              </>
            )}
          </div>
        </div>
      </main>
    </>
  );
}

function YoutubeSubscribeCard({ leadType }: { leadType: string | null }) {
  const [maybeLaterClicks, setMaybeLaterClicks] = useState(0);

  useEffect(() => {
    setMaybeLaterClicks(readMaybeLaterCount());
  }, []);

  const onMaybeLaterClick = () => {
    setMaybeLaterClicks(incrementMaybeLaterCount());
    trackEvent("thank_you_maybe_later_click", {
      location: "thank_you",
      lead_type: leadType ?? "unknown",
    });
  };

  return (
    <div className="mx-auto mt-10 w-full max-w-xl rounded-3xl border border-white/10 bg-white/5 p-7 text-center sm:p-9">
      <Youtube className="mx-auto h-10 w-10 text-red-500" aria-hidden="true" />
      <h2 className="mt-4 text-xl font-semibold text-white sm:text-2xl">
        One more step: join us on YouTube
      </h2>
      <p className="mt-3 text-sm leading-6 text-slate-300 sm:text-base">
        Free tutorials on UI/UX, SEO, digital marketing and remote job tips. New videos every week.
      </p>
      <a
        href={YOUTUBE_SUBSCRIBE_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackYoutubeSubscribeClick("thank_you")}
        className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-red-600 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-red-700 sm:w-auto sm:text-base"
      >
        ▶ Subscribe on YouTube
      </a>
      <p className="mt-5">
        <Link
          to="/careers"
          onClick={onMaybeLaterClick}
          className="text-sm font-medium text-slate-300 underline underline-offset-4 decoration-slate-500 transition hover:text-white hover:decoration-white"
        >
          Maybe later, browse open remote roles
        </Link>
      </p>
      <p className="mt-3 text-xs text-slate-500" aria-live="polite">
        Maybe later clicks: {maybeLaterClicks}
      </p>
    </div>
  );
}
