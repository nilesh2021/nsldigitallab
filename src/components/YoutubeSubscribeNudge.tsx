import { Youtube } from "lucide-react";

import {
  trackYoutubeSubscribeClick,
  YOUTUBE_SUBSCRIBE_URL,
  type YoutubeSubscribeLocation,
} from "../utils/analytics";

type Props = {
  location: YoutubeSubscribeLocation;
};

export default function YoutubeSubscribeNudge({ location }: Props) {
  return (
    <a
      href={YOUTUBE_SUBSCRIBE_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackYoutubeSubscribeClick(location)}
      className="mt-1 inline-flex w-full items-center gap-2.5 rounded-xl border border-red-500/45 bg-red-500/15 px-3 py-2.5 text-sm text-white shadow-[0_0_0_1px_rgba(239,68,68,0.12)] transition hover:border-red-400/70 hover:bg-red-500/25"
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-600 text-white">
        <Youtube className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="min-w-0 leading-5">
        <span className="font-semibold">Also get free career videos</span>
        <span className="text-red-200"> → </span>
        <span className="font-semibold text-red-300 underline underline-offset-2">
          Subscribe on YouTube
        </span>
      </span>
    </a>
  );
}
