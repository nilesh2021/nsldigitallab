import { addContactToBrevoList } from "./_lib/brevo.mjs";
import { httpStatusForLead, interpretScriptResponse, leadJson } from "./_lib/scriptResponse.mjs";

type LeadResult =
  | { status: "confirmed"; id: string }
  | { status: "unconfirmed" }
  | { status: "rejected"; error: string }
  | { status: "failed"; error?: string };

const DEFAULT_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxRaUoQNewWCzj8MQHEUkQplWd8oAUBxrCfa-7Optv5jtcEO4U5N_zzPZncjx-LWYLB/exec";

const MAX = {
  email: 200,
  name: 120,
  role_tag: 80,
  source_page: 500,
  lead_type: 40,
};

export interface LeadSubscribeInput {
  email: string;
  name: string;
  role_tag: string;
  lead_type: string;
  source_page: string;
  marketing_opt_in: boolean;
  website?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
}

function validateBody(body: unknown): LeadSubscribeInput | string {
  if (!body || typeof body !== "object") return "Invalid request body.";
  const b = body as Record<string, unknown>;
  const str = (k: keyof typeof MAX) => (typeof b[k] === "string" ? (b[k] as string).trim() : "");

  const input: LeadSubscribeInput = {
    email: str("email"),
    name: str("name"),
    role_tag: str("role_tag"),
    lead_type: str("lead_type") || "job_alerts",
    source_page: str("source_page"),
    marketing_opt_in: b.marketing_opt_in !== false,
    website: typeof b.website === "string" ? b.website : "",
    utmSource: typeof b.utmSource === "string" ? b.utmSource.trim() : "",
    utmMedium: typeof b.utmMedium === "string" ? b.utmMedium.trim() : "",
    utmCampaign: typeof b.utmCampaign === "string" ? b.utmCampaign.trim() : "",
    utmTerm: typeof b.utmTerm === "string" ? b.utmTerm.trim() : "",
    utmContent: typeof b.utmContent === "string" ? b.utmContent.trim() : "",
  };

  for (const key of Object.keys(MAX) as (keyof typeof MAX)[]) {
    const val = input[key];
    if (typeof val === "string" && val.length > MAX[key]) return `${key} is too long.`;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) return "A valid email is required.";
  if (!input.role_tag) return "Role interest is required.";
  return input;
}

export async function POST(request: Request): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return leadJson(400, { status: "rejected", error: "Invalid JSON." });
  }

  const input = validateBody(body);
  if (typeof input === "string") return leadJson(400, { status: "rejected", error: input });

  if (input.website) return leadJson(202, { status: "unconfirmed" });

  const created_at = new Date().toISOString();
  const scriptUrl = process.env.APPS_SCRIPT_CAREER_URL || DEFAULT_SCRIPT_URL;

  const payload = {
    type: "job_alerts",
    email: input.email,
    name: input.name,
    role_tag: input.role_tag,
    lead_type: input.lead_type,
    source_page: input.source_page,
    marketing_opt_in: input.marketing_opt_in,
    interest: input.role_tag,
    source: input.source_page,
    created_at,
    utmSource: input.utmSource,
    utmMedium: input.utmMedium,
    utmCampaign: input.utmCampaign,
    utmTerm: input.utmTerm,
    utmContent: input.utmContent,
  };

  const brevoPromise = addContactToBrevoList({
    email: input.email,
    name: input.name,
    roleTag: input.role_tag,
    leadType: input.lead_type,
    sourcePage: input.source_page,
  }).catch((error: unknown) => {
    const message = error instanceof Error ? error.message : "Brevo contact sync failed";
    console.error("[lead-subscribe] Brevo sync error", error);
    return { ok: false as const, error: message };
  });

  const scriptPromise = logLeadToAppsScript(scriptUrl, payload);

  const [brevoResult, scriptResult] = await Promise.all([brevoPromise, scriptPromise]);

  if (brevoResult.ok) {
    return leadJson(200, { status: "confirmed", id: brevoResult.id || "brevo" });
  }

  if (scriptResult.status === "confirmed" || scriptResult.status === "unconfirmed") {
    return leadJson(httpStatusForLead(scriptResult), scriptResult);
  }

  if (brevoResult.skipped) {
    return leadJson(httpStatusForLead(scriptResult), scriptResult);
  }

  return leadJson(502, {
    status: "failed",
    error: "We could not save this subscription. Please try again in a few minutes.",
  });
}

function isUnknownRequestType(result: LeadResult, scriptText: string): boolean {
  return (
    result.status === "rejected" &&
    (/Unknown request type/i.test(scriptText) ||
      ("error" in result && /Unknown request type/i.test(result.error ?? "")))
  );
}

async function postLeadToAppsScript(
  scriptUrl: string,
  payload: Record<string, unknown>,
): Promise<{ result: LeadResult; scriptText: string }> {
  const res = await fetch(scriptUrl, {
    method: "POST",
    redirect: "follow",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload),
  });
  const scriptText = await res.text();
  let result: LeadResult = interpretScriptResponse(res.status, scriptText);

  // Legacy script success without id — treat as unconfirmed but still stored.
  if (result.status === "unconfirmed" && scriptText.includes('"success":true')) {
    result = { status: "unconfirmed" };
  }

  return { result, scriptText };
}

async function logLeadToAppsScript(
  scriptUrl: string,
  payload: Record<string, unknown>,
): Promise<LeadResult> {
  try {
    let { result, scriptText } = await postLeadToAppsScript(scriptUrl, payload);

    // Live Apps Script currently accepts newsletter, not job_alerts.
    if (isUnknownRequestType(result, scriptText)) {
      ({ result, scriptText } = await postLeadToAppsScript(scriptUrl, {
        ...payload,
        type: "newsletter",
        interest: payload.role_tag,
        source: payload.source_page,
      }));
    }

    if (result.status === "rejected" || result.status === "failed") {
      console.warn(
        "[lead-subscribe] Apps Script secondary log failed",
        result.status,
        "error" in result ? result.error : "",
        scriptText.slice(0, 240),
      );
    }

    return result;
  } catch (error) {
    console.warn("[lead-subscribe] Apps Script fetch failed", error);
    return { status: "failed" };
  }
}