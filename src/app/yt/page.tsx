import { useEffect, useState } from "react";

import SEO from "../../seo/SEO";
import {
  trackEvent,
  trackYoutubeSubscribeClick,
  YOUTUBE_SUBSCRIBE_URL,
  type YoutubeSubscribeLocation,
} from "../../utils/analytics";
import "./yt-landing.css";

const SAMPLE_VIDEO_ID = "cN2UksS9VZs";
const SAMPLE_VIDEO_TITLE =
  "3 Free AI Tools Every Student Should Use in 2027";

const SHORTS = [
  {
    id: "ZUrJVLZjMkU",
    title: "5 Office English Phrases",
  },
  {
    id: "YqXJivL0V1M",
    title: "Why Should We Hire You?",
  },
  {
    id: "M1RftzOPWF8",
    title: "Figma Auto Layout Shortcut",
  },
] as const;

function PlusIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

function SubscribeButton({
  location,
  id,
  showPlus = true,
  tabIndex,
}: {
  location: YoutubeSubscribeLocation;
  id?: string;
  showPlus?: boolean;
  tabIndex?: number;
}) {
  return (
    <a
      id={id}
      className="btn"
      href={YOUTUBE_SUBSCRIBE_URL}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={tabIndex}
      onClick={() => trackYoutubeSubscribeClick(location)}
    >
      {showPlus ? <PlusIcon /> : null}
      Subscribe on YouTube
    </a>
  );
}

export default function YoutubeLandingPage() {
  const [samplePlaying, setSamplePlaying] = useState(false);
  const [sampleThumbFailed, setSampleThumbFailed] = useState(false);
  const [stickyVisible, setStickyVisible] = useState(false);
  const [shortFallbacks, setShortFallbacks] = useState<Record<string, boolean>>(
    {},
  );

  useEffect(() => {
    const hero = document.getElementById("hero-cta");
    if (!hero || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      const visible = entries[0]?.isIntersecting ?? true;
      setStickyVisible(!visible);
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  const playSample = () => {
    setSamplePlaying(true);
    trackEvent("video_play", {
      video_id: SAMPLE_VIDEO_ID,
      location: "yt_landing",
    });
  };

  return (
    <>
      <SEO
        title="Learn AI, English, Career & Design Tips | NSL Digital Lab on YouTube"
        description="Short, practical videos on free AI tools, spoken English, career tips with Ananya, and Figma/UI-UX from NSL Digital Lab. Subscribe free on YouTube."
        canonical="/yt"
        robots="noindex, follow"
      />

      <div className="yt-landing">
        <header className="top">
          <div className="wrap">
            <a className="brand" href="/" aria-label="NSL Digital Lab home">
              <span className="mark" aria-hidden="true">
                NSL
              </span>
              <span className="name">NSL Digital Lab</span>
            </a>
          </div>
        </header>

        <main className="wrap">
          <section className="hero">
            <span className="eyebrow">Free learning videos on YouTube</span>
            <h1>
              Learn AI, English, career & design skills in{" "}
              <span className="accent">short videos</span>
            </h1>
            <p className="lead">
              NSL Digital Lab posts practical Shorts on free AI tools, spoken
              English, career tips with Ananya, and Figma / UI-UX. Subscribe
              free to catch new videos.
            </p>

            <a
              id="hero-cta"
              className="btn"
              href={YOUTUBE_SUBSCRIBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackYoutubeSubscribeClick("yt_landing_hero")}
            >
              <PlusIcon />
              Subscribe on YouTube
            </a>
            <p className="hint">
              Opens the NSL Digital Lab channel on YouTube. Free, unsubscribe
              anytime.
            </p>

            <ul className="benefits">
              <li>
                <span className="ic" aria-hidden="true">
                  1
                </span>
                <div>
                  <strong>Free AI tools you can use today</strong>
                  <span className="d">
                    Simple tips for students and freshers, shown step by step.
                  </span>
                </div>
              </li>
              <li>
                <span className="ic" aria-hidden="true">
                  2
                </span>
                <div>
                  <strong>Spoken English for work and interviews</strong>
                  <span className="d">
                    Office phrases and interview answers you can practise right
                    away.
                  </span>
                </div>
              </li>
              <li>
                <span className="ic" aria-hidden="true">
                  3
                </span>
                <div>
                  <strong>
                    Career tips with Ananya, plus Figma & UI-UX
                  </strong>
                  <span className="d">
                    Resume, job-search and beginner design tips in under a
                    minute.
                  </span>
                </div>
              </li>
            </ul>
          </section>

          <section className="watch" aria-labelledby="watch-h">
            <h2 id="watch-h">Watch a quick sample</h2>
            {samplePlaying ? (
              <div className="video-frame">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${SAMPLE_VIDEO_ID}?autoplay=1&rel=0&playsinline=1`}
                  title="NSL Digital Lab video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            ) : (
              <button
                className="lite"
                type="button"
                aria-label={`Play video: ${SAMPLE_VIDEO_TITLE}`}
                onClick={playSample}
              >
                <span className="fallback" aria-hidden="true">
                  3 Free AI Tools Every Student Should Use
                </span>
                {sampleThumbFailed ? null : (
                  <img
                    src={`https://i.ytimg.com/vi/${SAMPLE_VIDEO_ID}/maxresdefault.jpg`}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    width={480}
                    height={360}
                    onError={() => setSampleThumbFailed(true)}
                  />
                )}
                <span className="play" aria-hidden="true" />
              </button>
            )}
            <p className="video-note">
              3 Free AI Tools Every Student Should Use in 2027 · tap to play.
              The video loads from YouTube only when you tap.
            </p>

            <div className="shorts" aria-label="More Shorts from the channel">
              {SHORTS.map((short) => (
                <a
                  key={short.id}
                  href={`https://www.youtube.com/shorts/${short.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("short_click", {
                      video_id: short.id,
                      location: "yt_landing",
                    })
                  }
                >
                  <img
                    src={
                      shortFallbacks[short.id]
                        ? `https://i.ytimg.com/vi/${short.id}/hqdefault.jpg`
                        : `https://i.ytimg.com/vi/${short.id}/oar2.jpg`
                    }
                    alt=""
                    loading="lazy"
                    decoding="async"
                    onError={() =>
                      setShortFallbacks((prev) =>
                        prev[short.id] ? prev : { ...prev, [short.id]: true },
                      )
                    }
                  />
                  <span>{short.title}</span>
                </a>
              ))}
            </div>
          </section>

          <section className="cta2">
            <SubscribeButton location="yt_landing_bottom" />
            <p className="hint" style={{ marginBottom: 14 }}>
              Prefer reading? Browse our free guides and downloads.
            </p>
            <a
              className="secondary"
              href="/resources"
              onClick={() =>
                trackEvent("resources_click", { location: "yt_landing" })
              }
            >
              See free resources on nsldigitallab.com →
            </a>
          </section>
        </main>

        <footer>
          <div className="wrap">
            <nav aria-label="Footer">
              <a href="/">Home</a>
              <a href="/resources">Resources</a>
              <a href="/privacy-policy">Privacy</a>
              <a href="/disclaimer">Disclaimer</a>
            </nav>
            <div>
              © {new Date().getFullYear()} NSL Digital Lab. YouTube is a
              trademark of Google LLC. This page is not affiliated with or
              endorsed by YouTube.
            </div>
          </div>
        </footer>

        <div
          className={`sticky${stickyVisible ? " show" : ""}`}
          aria-hidden={stickyVisible ? "false" : "true"}
        >
          <SubscribeButton
            location="yt_landing_sticky"
            showPlus={false}
            tabIndex={stickyVisible ? 0 : -1}
          />
        </div>
      </div>
    </>
  );
}
