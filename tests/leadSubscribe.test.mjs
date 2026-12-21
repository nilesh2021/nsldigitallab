import { test, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";

const originalFetch = globalThis.fetch;
const originalKey = process.env.BREVO_API_KEY;
const originalList = process.env.BREVO_LIST_ID;
const originalScript = process.env.APPS_SCRIPT_CAREER_URL;

const api = await import("../api/lead-subscribe.ts");

const validBody = {
  email: "alerts@example.com",
  name: "Priya Shah",
  role_tag: "Digital Marketing",
  lead_type: "job_alerts",
  source_page: "careers",
  marketing_opt_in: true,
};

beforeEach(() => {
  process.env.BREVO_API_KEY = "test-brevo-key";
  process.env.BREVO_LIST_ID = "42";
  process.env.APPS_SCRIPT_CAREER_URL = "https://script.example/exec";
});

afterEach(() => {
  globalThis.fetch = originalFetch;
  if (originalKey === undefined) delete process.env.BREVO_API_KEY;
  else process.env.BREVO_API_KEY = originalKey;
  if (originalList === undefined) delete process.env.BREVO_LIST_ID;
  else process.env.BREVO_LIST_ID = originalList;
  if (originalScript === undefined) delete process.env.APPS_SCRIPT_CAREER_URL;
  else process.env.APPS_SCRIPT_CAREER_URL = originalScript;
});

test("lead-subscribe syncs Brevo contacts and confirms Apps Script leads", async () => {
  const calls = [];
  globalThis.fetch = async (url, init = {}) => {
    calls.push({ url: String(url), init });
    if (String(url).includes("api.brevo.com")) {
      return new Response(JSON.stringify({ id: 7 }), { status: 201 });
    }
    return new Response(JSON.stringify({ ok: true, id: "lead-9" }), { status: 200 });
  };

  const res = await api.POST(
    new Request("http://x/api/lead-subscribe", {
      method: "POST",
      body: JSON.stringify(validBody),
    }),
  );

  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { status: "confirmed", id: "lead-9" });

  const brevo = calls.find((c) => c.url === "https://api.brevo.com/v3/contacts");
  assert.ok(brevo, "expected Brevo contacts POST");
  assert.equal(brevo.init.method, "POST");
  assert.equal(brevo.init.headers["api-key"], "test-brevo-key");
  const payload = JSON.parse(brevo.init.body);
  assert.equal(payload.email, validBody.email);
  assert.deepEqual(payload.listIds, [42]);
  assert.equal(payload.updateEnabled, true);
});

test("career-application helper imports resolve without .ts specifiers", async () => {
  const career = await import("../api/career-application.ts");
  assert.equal(typeof career.POST, "function");
});
