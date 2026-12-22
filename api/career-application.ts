const DEFAULT_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxRaUoQNewWCzj8MQHEUkQplWd8oAUBxrCfa-7Optv5jtcEO4U5N_zzPZncjx-LWYLB/exec";

const MAX = {
  name: 120,
  email: 200,
  phone: 30,
  resume: 500,
  jobTitle: 150,
  jobSlug: 80,
  message: 2000,
  utmSource: 100,
  utmMedium: 100,
  utmCampaign: 100,
  utmTerm: 100,
  utmContent: 100,
  landingPage: 500,
  marketingRole: 80,
};

export interface CareerApplicationInput {
  name: string;
  email: string;
  phone: string;
  resume: string;
  jobTitle: string;
  jobSlug: string;
  message: string;
  website?: string;
  marketingOptIn: boolean;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmTerm: string;
  utmContent: string;
  landingPage: string;
  marketingRole: string;
}

import { addContactToBrevoList } from "./_lib/brevo.mjs";
import {
  httpStatusForLead,
  interpretScriptResponse,
  leadJson,
} from "./_lib/scriptResponse.mjs";

export type ApplicationResult =
  | { status: "confirmed"; id: string }
  | { status: "unconfirmed" }
  | { status: "rejected"; error: string }
  | { status: "failed"; error?: string };

const SCRIPT_ACCESS_DENIED =
  "Applications are temporarily unavailable. Please email hello@nsldigitallab.com with the role name and your resume link.";

function looksLikeAccessDenied(text: string, status: number): boolean {
  return status === 403 || /Access denied|You need access/i.test(text);
}

export function validateApplication(body: unknown): CareerApplicationInput | string {
  if (!body || typeof body !== "object") return "Invalid request body.";
  const b = body as Record<string, unknown>;
  const str = (k: keyof typeof MAX) => (typeof b[k] === "string" ? (b[k] as string).trim() : "");

  const input: CareerApplicationInput = {
    name: str("name"),
    email: str("email"),
    phone: str("phone"),
    resume: str("resume"),
    jobTitle: str("jobTitle"),
    jobSlug: str("jobSlug"),
    message: str("message"),
    website: typeof b.website === "string" ? b.website : "",
    marketingOptIn: b.marketingOptIn === true,
    utmSource: str("utmSource"),
    utmMedium: str("utmMedium"),
    utmCampaign: str("utmCampaign"),
    utmTerm: str("utmTerm"),
    utmContent: str("utmContent"),
    landingPage: str("landingPage"),
    marketingRole: str("marketingRole"),
  };

  for (const key of Object.keys(MAX) as (keyof typeof MAX)[]) {
    if (typeof input[key] === "string" && (input[key] as string).length > MAX[key]) {
      return `${key} is too long.`;
    }
  }
  if (!input.name) return "Name is required.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) return "A valid email is required.";
  if (!input.jobTitle || !/^[a-z0-9-]+$/.test(input.jobSlug)) return "Job is required.";
  if (input.resume && !/^https?:\/\/\S+$/i.test(input.resume)) return "Resume must be a URL.";
  return input;
}

export { interpretScriptResponse };

export async function POST(request: Request): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return leadJson(400, { status: "rejected", error: "Invalid JSON." });
  }

  const input = validateApplication(body);
  if (typeof input === "string") return leadJson(400, { status: "rejected", error: input });

  // Honeypot: pretend success to bots without forwarding.
  if (input.website) return leadJson(202, { status: "unconfirmed" });

  const { website: _ignored, ...payload } = input;
  const scriptUrl = process.env.APPS_SCRIPT_CAREER_URL || DEFAULT_SCRIPT_URL;
  const created_at = new Date().toISOString();

  try {
    const res = await fetch(scriptUrl, {
      method: "POST",
      redirect: "follow",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        type: "career",
        ...payload,
        role_tag: payload.marketingRole || marketingRoleFromSlug(payload.jobSlug),
        source_page: payload.landingPage,
        marketing_opt_in: payload.marketingOptIn,
        created_at,
        source: payload.landingPage || "Career Page",
        createdAt: created_at,
      }),
    });
    const scriptText = await res.text();
    const result = interpretScriptResponse(res.status, scriptText);
    if (result.status === "failed") {
      if (!result.error) {
        console.error("[career-application] Apps Script HTTP", res.status, scriptText.slice(0, 240));
      }
      if (looksLikeAccessDenied(scriptText, res.status)) {
        return leadJson(502, { status: "failed", error: SCRIPT_ACCESS_DENIED });
      }
    }
    await syncOptedInApplicantToBrevo(input, result);
    return leadJson(httpStatusForLead(result), result);
  } catch (error) {
    console.error("[career-application] Apps Script fetch failed", error);
    return leadJson(502, {
      status: "failed",
      error: "We could not reach the application server. Please try again in a few minutes.",
    });
  }
}

async function syncOptedInApplicantToBrevo(
  input: CareerApplicationInput,
  result: ApplicationResult,
): Promise<void> {
  if (!input.marketingOptIn) return;
  if (result.status !== "confirmed" && result.status !== "unconfirmed") return;

  try {
    await addContactToBrevoList({
      email: input.email,
      name: input.name,
      roleTag: input.marketingRole || marketingRoleFromSlug(input.jobSlug),
      leadType: "career_application",
      sourcePage: input.landingPage || "/careers/" + input.jobSlug,
    });
  } catch (error) {
    console.error("[career-application] Brevo sync error", error);
  }
}

function marketingRoleFromSlug(slug: string): string {
  const map: Record<string, string> = {
    "video-creator-freelancer-job": "Video / Creative",
    "reels-shorts-video-editor-job": "Video / Creative",
    "youtube-thumbnail-designer-job": "Video / Creative",
    "canva-social-media-designer-job": "Design / Social",
    "junior-react-developer-job": "React / Frontend",
    "ai-content-assistant-job": "AI / Content",
    "ui-ux-designer-job": "UI/UX Design",
    "data-entry-remote-job": "Data Entry",
    "data-entry-jobs-remote": "Data Entry",
    "digital-marketing-executive-job": "Digital Marketing",
    "seo-executive-job": "SEO",
    "content-writer-job": "Content Writing",
  };
  return map[slug] ?? "General";
}
