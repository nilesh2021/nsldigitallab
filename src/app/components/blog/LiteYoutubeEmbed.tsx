import { useState } from "react";

import { trackEvent } from "../../../utils/analytics";

type LiteYoutubeEmbedProps = {
  videoId: string;
  title: string;
  isShort?: boolean;
  location?: string;
};

export default function LiteYoutubeEmbed({
  videoId,
  title,
  isShort = true,
  location = "blog",
}: LiteYoutubeEmbedProps) {
  const [playing, setPlaying] = useState(false);
  const [thumbStep, setThumbStep] = useState(0);

  const thumbSrc =
    thumbStep === 0
      ? isShort
        ? `https://i.ytimg.com/vi/${videoId}/oar2.jpg`
        : `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`
      : thumbStep === 1
        ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
        : null;

  const play = () => {
    setPlaying(true);
    trackEvent("video_play", {
      video_id: videoId,
      location,
    });
  };

  return (
    <figure className="my-2">
      <div
        className={`relative mx-auto overflow-hidden rounded-[18px] border border-white/10 bg-[#0a101c] ${
          isShort ? "aspect-[9/16] w-full max-w-[280px]" : "aspect-video w-full"
        }`}
      >
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full border-0"
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className="relative block h-full w-full cursor-pointer p-0"
            aria-label={`Play video: ${title}`}
            onClick={play}
          >
            <span
              className="absolute inset-0 flex items-end bg-gradient-to-br from-[#0c1424] to-[#14213d] p-4 text-left text-lg font-bold text-white"
              aria-hidden="true"
            >
              {title}
            </span>
            {thumbSrc ? (
              <img
                src={thumbSrc}
                alt=""
                loading="lazy"
                decoding="async"
                width={isShort ? 360 : 1280}
                height={isShort ? 640 : 720}
                className="relative z-[1] h-full w-full object-cover"
                onError={() => setThumbStep((step) => Math.min(step + 1, 2))}
              />
            ) : null}
            <span
              className="absolute left-1/2 top-1/2 z-[2] flex h-12 w-[68px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[14px] bg-[rgba(220,38,38,0.95)]"
              aria-hidden="true"
            >
              <span className="ml-0.5 border-y-[10px] border-l-[17px] border-y-transparent border-l-white" />
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-2 text-center text-sm text-gray-400">
        {title} · Play. The video loads from YouTube only after you press play.
      </figcaption>
    </figure>
  );
}
