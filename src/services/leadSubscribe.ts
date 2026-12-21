import { getStoredCareerAttribution } from "../utils/campaignAttribution.ts";

export type LeadSubscribeStatus = "confirmed" | "unconfirmed" | "rejected" | "failed";

export interface LeadSubscribeResult {
  status: LeadSubscribeStatus;
  id?: string;
  success: boolean;
  error?: string;
}

export interface JobAlertsPayload {
  email: string;
  role_tag: string;
  source_page: string;
  name?: string;
  marketing_opt_in?: boolean;
}

const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxRaUoQNewWCzj8MQHEUkQplWd8oAUBxrCfa-7Optv5jtcEO4U5N_zzPZncjx-LWYLB/exec";

async function submitDirectForDev(payload: JobAlertsPayload): Promise<LeadSubscribeResult> {
  await fetch(SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    body: JSON.stringify({
      type: "job_alerts",
      lead_type: "job_alerts",
      marketing_opt_in: payload.marketing_opt_in !== false,
      created_at: new Date().toISOString(),
      ...payload,
      interest: payload.role_tag,
      source: payload.source_page,
    }),
  });
  return { status: "unconfirmed", success: true };
}

export async function subscribeJobAlerts(
  payload: JobAlertsPayload,
  fetchImpl: typeof fetch = fetch,
): Promise<LeadSubscribeResult> {
  const att = getStoredCareerAttribution();
  const body = {
    ...payload,
    name: payload.name?.trim() || "",
    lead_type: "job_alerts",
    marketing_opt_in: payload.marketing_opt_in !== false,
    website: "",
    ...att,
  };

  try {
    const res = await fetchImpl("/api/lead-subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (res.status === 404 && import.meta.env?.DEV) {
      return submitDirectForDev(payload);
    }

    const json = (await res.json().catch(() => ({}))) as {
      status?: string;
      id?: string;
      error?: string;
    };

    if (res.status === 200 && json.status === "confirmed" && json.id) {
      return { status: "confirmed", id: json.id, success: true };
    }
    if (res.status === 202) return { status: "unconfirmed", success: true };
    if (res.status === 400) {
      return {
        status: "rejected",
        success: false,
        error: json.error ?? "Please check your email and try again.",
      };
    }
    return {
      status: "failed",
      success: false,
      error: json.error ?? "Could not subscribe. Please try again.",
    };
  } catch (error) {
    console.error(error);
    return { status: "failed", success: false, error: "Network error. Check your connection." };
  }
}