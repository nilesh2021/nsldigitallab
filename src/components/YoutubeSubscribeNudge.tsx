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
    <p className="text-xs leading-5 text-slate-400">
      Also get free career videos →{" "}
      <a
        href={YOUTUBE_SUBSCRIBE_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackYoutubeSubscribeClick(location)}
        className="font-medium text-slate-300 underline-offset-2 transition hover:text-white hover:underline"
      >
        Subscribe on YouTube
      </a>
    </p>
  );
}
