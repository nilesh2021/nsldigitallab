import { useState } from "react";
import { Bell, Loader2 } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

import { subscribeJobAlerts } from "../services/leadSubscribe";
import { trackJobAlertsLead, type YoutubeSubscribeLocation } from "../utils/analytics";
import YoutubeSubscribeNudge from "./YoutubeSubscribeNudge";

export const JOB_ALERT_ROLE_OPTIONS = [
  { value: "Video / Creative", label: "Video / Creative" },
  { value: "UI/UX Design", label: "UI/UX" },
  { value: "Design / Social", label: "Design / Social" },
  { value: "React / Frontend", label: "React / Frontend" },
  { value: "Data Entry", label: "Data Entry" },
  { value: "Digital Marketing", label: "Digital Marketing" },
  { value: "SEO", label: "SEO" },
  { value: "Content Writing", label: "Content Writing" },
  { value: "AI / Content", label: "AI / Content" },
] as const;

type Props = {
  /** Pre-selected role segment (must match a `value` in JOB_ALERT_ROLE_OPTIONS). */
  defaultTrack?: string;
  /** Logical page id for CRM + GA (e.g. `careers/video-creator-freelancer-job`). */
  source?: string;
  /** `bar` = full-width strip; `card` = inset panel on article pages. */
  variant?: "bar" | "card";
  /** Add top offset so the bar sits below the fixed site header. */
  belowHeader?: boolean;
  /** GA4 location for the YouTube subscribe nudge. */
  youtubeLocation?: YoutubeSubscribeLocation;
};

export default function JobAlertsBar({
  defaultTrack = "Video / Creative",
  source,
  variant = "bar",
  belowHeader = false,
  youtubeLocation = "job_alerts_bar",
}: Props) {
  const navigate = useNavigate();
  const location = useLocation();
  const sourcePage = source ?? (location.pathname.replace(/^\//, "") || "site");

  const initialTrack =
    JOB_ALERT_ROLE_OPTIONS.find((o) => o.value === defaultTrack)?.value ??
    JOB_ALERT_ROLE_OPTIONS[0].value;

  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState(initialTrack);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Enter a valid email address.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const result = await subscribeJobAlerts({
        email: trimmed,
        role_tag: interest,
        source_page: sourcePage,
        marketing_opt_in: true,
      });

      if (!result.success) {
        setError(result.error ?? "Could not subscribe. Please try again.");
        return;
      }

      trackJobAlertsLead(result, interest, sourcePage);
      setEmail("");
      navigate("/thank-you?type=newsletter");
    } finally {
      setLoading(false);
    }
  }

  const shell =
    variant === "card"
      ? "rounded-2xl border border-white/10 bg-[#070b14] p-6"
      : belowHeader
        ? "relative z-0 border-b border-white/10 bg-[#070b14] pt-20 sm:pt-28"
        : "border-b border-white/10 bg-[#070b14]";

  const inner =
    variant === "card" ? "" : "mx-auto flex max-w-6xl flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between";

  return (
    <section className={shell}>
      <div className={inner || "flex flex-col gap-4"}>
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300">
            <Bell className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-semibold text-white">
              Get weekly remote &amp; fresher job alerts
            </p>
            <p className="mt-0.5 text-sm text-slate-300">
              Plus free ATS Resume Template &amp; Job Tracker. Pick your track — no spam.
            </p>
          </div>
        </div>

        <div className="flex w-full flex-col gap-2 sm:max-w-xl">
          <form
            onSubmit={handleSubmit}
            className="flex w-full flex-col gap-2 sm:flex-row sm:items-center"
          >
            <select
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
              className="rounded-lg border border-white/15 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-cyan-400/50"
              aria-label="Role interest"
            >
              {JOB_ALERT_ROLE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value} className="bg-slate-900 text-white">
                  {opt.label}
                </option>
              ))}
            </select>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError("");
              }}
              placeholder="you@example.com"
              className="min-w-0 flex-1 rounded-lg border border-white/15 bg-white/5 px-3 py-2.5 text-sm text-white placeholder:text-slate-400 outline-none focus:border-cyan-400/50"
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-cyan-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:opacity-70"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Subscribe"}
            </button>
          </form>
          {error ? <p className="w-full text-sm text-red-300">{error}</p> : null}
          <YoutubeSubscribeNudge location={youtubeLocation} />
        </div>
      </div>
    </section>
  );
}