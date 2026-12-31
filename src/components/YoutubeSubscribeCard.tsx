import { Youtube } from "lucide-react";

import {
  trackYoutubeSubscribeClick,
  YOUTUBE_SUBSCRIBE_URL,
  type YoutubeSubscribeLocation,
} from "../utils/analytics";

const DEFAULT_HEADING = "Learn free on YouTube";
const DEFAULT_TEXT =
  "UI/UX, SEO, digital marketing and interview tips every week. Join job seekers learning with NSL Digital Lab.";

type Props = {
  location: YoutubeSubscribeLocation;
  heading?: string;
  text?: string;
  compact?: boolean;
};

export default function YoutubeSubscribeCard({
  location,
  heading = DEFAULT_HEADING,
  text = DEFAULT_TEXT,
  compact = false,
}: Props) {
  const onSubscribe = () => trackYoutubeSubscribeClick(location);

  if (compact) {
    const compactText = text !== DEFAULT_TEXT ? text : heading;
    return (
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-white/10 bg-[#070b14] px-3 py-2.5 sm:flex-nowrap sm:px-4">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-600 text-white">
          <Youtube className="h-4 w-4" aria-hidden="true" />
        </span>
        <p className="min-w-0 flex-1 text-sm font-medium leading-5 text-white">{compactText}</p>
        <a
          href={YOUTUBE_SUBSCRIBE_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onSubscribe}
          className="inline-flex shrink-0 items-center justify-center rounded-full bg-red-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-red-700"
        >
          ▶ Subscribe on YouTube
        </a>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-[#070b14]/80 p-6 text-center backdrop-blur-xl sm:p-7">
      <Youtube className="mx-auto h-8 w-8 text-red-500" aria-hidden="true" />
      <h2 className="mt-3 text-lg font-semibold text-white sm:text-xl">{heading}</h2>
      <p className="mt-2 text-sm leading-6 text-slate-300">{text}</p>
      <a
        href={YOUTUBE_SUBSCRIBE_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onSubscribe}
        className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-700 sm:w-auto"
      >
        ▶ Subscribe on YouTube
      </a>
    </div>
  );
}
