import { useState } from "react";
import { Bell, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { subscribeNewsletter } from "../../../services/newsletter";

const ROLE_OPTIONS = [
  { value: "Video / Creative", label: "Video / Creative" },
  { value: "UI/UX Design", label: "UI/UX" },
  { value: "Data Entry", label: "Data Entry" },
  { value: "Digital Marketing", label: "Digital Marketing" },
  { value: "SEO", label: "SEO" },
  { value: "Content Writing", label: "Content Writing" },
];

export default function CareerJobAlertsBar() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState(ROLE_OPTIONS[0].value);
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
      const result = await subscribeNewsletter(
        trimmed,
        interest,
        "Careers — Weekly Job Alerts",
        "newsletter",
      );

      if (!result.success) {
        setError("Could not subscribe. Please try again.");
        return;
      }

      setEmail("");
      navigate("/thank-you?type=newsletter");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="border-b border-white/[0.06] bg-gradient-to-r from-cyan-950/40 via-slate-950 to-violet-950/30">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300">
            <Bell className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-semibold text-white">Get weekly remote job alerts</p>
            <p className="mt-0.5 text-sm text-slate-400">
              New freelance and remote roles — pick your track. No spam.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex w-full flex-col gap-2 sm:max-w-xl sm:flex-row sm:items-center"
        >
          <select
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            className="rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-cyan-400/50"
            aria-label="Role interest"
          >
            {ROLE_OPTIONS.map((opt) => (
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
            className="min-w-0 flex-1 rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none focus:border-cyan-400/50"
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
      </div>
    </section>
  );
}