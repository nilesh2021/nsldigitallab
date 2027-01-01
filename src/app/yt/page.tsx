import { useEffect, useState } from "react";

import logo from "../../assets/images/Nsl-digital-lab.png";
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

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 6.82v10.36c0 .79.87 1.27 1.54.84l8.14-5.18a1 1 0 0 0 0-1.68L9.54 5.98C8.87 5.55 8 6.03 8 6.82z" />
    </svg>
  );
}

function TopicIcon({ name }: { name: "ai" | "english" | "career" }) {
  if (name === "ai") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3M6.2 6.2l2.1 2.1M15.7 15.7l2.1 2.1M17.8 6.2l-2.1 2.1M8.3 15.7l-2.1 2.1" />
        <circle cx="12" cy="12" r="3.2" />
      </svg>
    );
  }

  if (name === "english") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v6A2.5 2.5 0 0 1 16.5 15H12l-4 4v-4H7.5A2.5 2.5 0 0 1 5 12.5v-6z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="4" y="7" width="16" height="12" rx="2" />
      <path d="M9 7V6a3 3 0 0 1 6 0v1" />
    </svg>
  );
}

function SubscribeButton({
  location,
  id,
  showIcon = true,
  tabIndex,
}: {
  location: YoutubeSubscribeLocation;
  id?: string;
  showIcon?: boolean;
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
      {showIcon ? <PlayIcon /> : null}
      Subscribe on YouTube
    </a>
  );
}

export default function YoutubeLandingPage({
  theme = "dark",
}: {
  theme?: "dark" | "light";
}) {
  const isLight = theme === "light";
  const canonical = isLight ? "/learn-yt" : "/yt";
  const [samplePlaying, setSamplePlaying] = useState(false);
  const [sampleThumbStep, setSampleThumbStep] = useState(0);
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

  const sampleThumbSrc =
    sampleThumbStep === 0
      ? `https://i.ytimg.com/vi/${SAMPLE_VIDEO_ID}/oar2.jpg`
      : sampleThumbStep === 1
        ? `https://i.ytimg.com/vi/${SAMPLE_VIDEO_ID}/hqdefault.jpg`
        : null;

  return (
    <>
      <SEO
        title="Learn AI, English, Career & Design Tips | NSL Digital Lab on YouTube"
        description="Short, practical videos on free AI tools, spoken English, career tips with Ananya, and Figma/UI-UX from NSL Digital Lab. Subscribe free on YouTube."
        canonical={canonical}
        robots="noindex, follow"
      />

      <div className={`yt-landing${isLight ? " yt-landing-light" : ""}`}>
        <header className="top">
          <div className="wrap">
            <a className="brand" href="/" aria-label="NSL Digital Lab home">
              <img
                className="mark"
                src={logo}
                alt=""
                width={36}
                height={36}
              />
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

            <SubscribeButton location="yt_landing_hero" id="hero-cta" />
            <p className="hint">
              Opens the NSL Digital Lab channel on YouTube. Free, unsubscribe
              anytime.
            </p>
          </section>

          <section className="watch" aria-labelledby="watch-h">
            <h2 id="watch-h">Watch a quick sample</h2>
            <div className="sample">
              {samplePlaying ? (
                <div className="video-frame">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${SAMPLE_VIDEO_ID}?autoplay=1&rel=0&playsinline=1`}
                    title={SAMPLE_VIDEO_TITLE}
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
                  {sampleThumbSrc ? (
                    <img
                      src={sampleThumbSrc}
                      alt=""
                      loading="eager"
                      decoding="async"
                      width={360}
                      height={640}
                      onError={() =>
                        setSampleThumbStep((step) => Math.min(step + 1, 2))
                      }
                    />
                  ) : null}
                  <span className="play" aria-hidden="true" />
                </button>
              )}
            </div>
            <p className="video-note">
              {SAMPLE_VIDEO_TITLE} · Play. The video loads from YouTube only
              after you press play.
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
                  <span className="thumb">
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
                  </span>
                  <span className="title">{short.title}</span>
                </a>
              ))}
            </div>
          </section>

          <section className="topics" aria-labelledby="topics-h">
            <h2 id="topics-h">What you will learn</h2>
            <ul className="benefits">
              <li>
                <span className="ic" aria-hidden="true">
                  <TopicIcon name="ai" />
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
                  <TopicIcon name="english" />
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
                  <TopicIcon name="career" />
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
            tabIndex={stickyVisible ? 0 : -1}
          />
        </div>
      </div>
    </>
  );
}
