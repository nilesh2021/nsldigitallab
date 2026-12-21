const BREVO_CONTACTS_URL = "https://api.brevo.com/v3/contacts";

function brevoHeaders(apiKey) {
  return {
    "api-key": apiKey,
    "Content-Type": "application/json",
    Accept: "application/json",
  };
}

async function readBrevoId(res) {
  if (res.status === 204) return undefined;
  try {
    const data = await res.json();
    if (data?.id != null && data.id !== "") return String(data.id);
  } catch {
    // 201/200 replies without JSON still count as success.
  }
  return undefined;
}

async function postBrevoContact(apiKey, body) {
  return fetch(BREVO_CONTACTS_URL, {
    method: "POST",
    headers: brevoHeaders(apiKey),
    body: JSON.stringify(body),
  });
}

function fallbackContactBody(input, listId) {
  const body = {
    email: input.email,
    listIds: [listId],
    updateEnabled: true,
  };
  if (input.name) {
    body.attributes = { FIRSTNAME: String(input.name).split(/\s+/)[0] };
  }
  return body;
}

/** Primary Job Alerts store. Returns `{ ok: true, id? }`, `{ ok: false, skipped: true }`, or `{ ok: false, error }`. */
export async function addContactToBrevoList(input) {
  const apiKey = process.env.BREVO_API_KEY;
  const listIdRaw = process.env.BREVO_LIST_ID;
  if (!apiKey || !listIdRaw) return { ok: false, skipped: true };

  const listId = Number(listIdRaw);
  if (!Number.isFinite(listId)) return { ok: false, skipped: true };

  const attributes = {};
  if (input.roleTag) attributes.ROLE_TAG = input.roleTag;
  if (input.leadType) attributes.LEAD_TYPE = input.leadType;
  if (input.sourcePage) attributes.SOURCE_PAGE = input.sourcePage;
  if (input.name) attributes.FIRSTNAME = String(input.name).split(/\s+/)[0];

  const body = {
    email: input.email,
    attributes,
    listIds: [listId],
    updateEnabled: true,
  };

  try {
    let res = await postBrevoContact(apiKey, body);

    if (res.status === 400) {
      const firstError = await res.text().catch(() => "");
      console.warn("[brevo] contact create returned 400; retrying without custom attributes", firstError.slice(0, 300));
      res = await postBrevoContact(apiKey, fallbackContactBody(input, listId));
    }

    if (res.ok || res.status === 204) {
      const id = await readBrevoId(res);
      return id ? { ok: true, id } : { ok: true };
    }

    const text = await res.text().catch(() => "");
    const error = `Brevo contact sync failed (${res.status})${text ? `: ${text.slice(0, 300)}` : ""}`;
    console.error("[brevo]", error);
    return { ok: false, error };
  } catch (e) {
    const error = e instanceof Error ? e.message : "Brevo contact sync failed";
    console.error("[brevo] contact sync error", e);
    return { ok: false, error };
  }
}
