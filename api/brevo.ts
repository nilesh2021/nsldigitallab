/** Optional Brevo list sync when BREVO_API_KEY + BREVO_LIST_ID are set. */
export async function addContactToBrevoList(input: {
  email: string;
  name?: string;
  roleTag?: string;
  leadType?: string;
  sourcePage?: string;
}): Promise<void> {
  const apiKey = process.env.BREVO_API_KEY;
  const listIdRaw = process.env.BREVO_LIST_ID;
  if (!apiKey || !listIdRaw) return;

  const listId = Number.parseInt(listIdRaw, 10);
  if (!Number.isFinite(listId)) return;

  const attributes: Record<string, string> = {};
  if (input.roleTag) attributes.ROLE_TAG = input.roleTag;
  if (input.leadType) attributes.LEAD_TYPE = input.leadType;
  if (input.sourcePage) attributes.SOURCE_PAGE = input.sourcePage;

  const body = {
    email: input.email,
    attributes: {
      ...attributes,
      ...(input.name ? { FIRSTNAME: input.name.split(/\s+/)[0] } : {}),
    },
    listIds: [listId],
    updateEnabled: true,
  };

  const res = await fetch("https://api.brevo.com/v3/contacts", {
    method: "POST",
    headers: {
      "api-key": apiKey,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(body),
  });

  if (res.ok || res.status === 204) return;

  const text = await res.text().catch(() => "");
  console.error("[brevo] contact sync failed", res.status, text.slice(0, 300));
}