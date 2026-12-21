const SCRIPT_ACCESS_DENIED =
  "Service is temporarily unavailable. Please email hello@nsldigitallab.com.";

function looksLikeScriptAccessDenied(status, text) {
  return status === 403 || /Access denied|You need access/i.test(text);
}

/** Only explicit `{ ok: true, id }` counts as confirmed (GA4 + client UX). */
export function interpretScriptResponse(status, text) {
  if (looksLikeScriptAccessDenied(status, text)) {
    return { status: "failed", error: SCRIPT_ACCESS_DENIED };
  }
  if (status < 200 || status >= 300) return { status: "failed" };
  try {
    const data = JSON.parse(text);
    if (data.ok === true && typeof data.id === "string" && data.id) {
      return { status: "confirmed", id: data.id };
    }
    const scriptError =
      typeof data.error === "string" && data.error.trim()
        ? data.error.trim()
        : "Request was not accepted.";
    if (data.ok === false) return { status: "rejected", error: scriptError };
    if (data.success === false) return { status: "rejected", error: scriptError };
  } catch {
    // Legacy non-JSON replies cannot confirm.
  }
  return { status: "unconfirmed" };
}

export function httpStatusForLead(result) {
  switch (result.status) {
    case "confirmed":
      return 200;
    case "unconfirmed":
      return 202;
    case "rejected":
      return 400;
    case "failed":
      return 502;
    default:
      return 502;
  }
}

export const leadJson = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
