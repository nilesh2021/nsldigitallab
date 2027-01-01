import { test, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";

const originalFetch = globalThis.fetch;
const originalKey = process.env.BREVO_API_KEY;
const originalList = process.env.BREVO_LIST_ID;
const originalScript = process.env.APPS_SCRIPT_CAREER_URL;

const api = await import("../api/lead-subscribe.ts");
const brevo = await import("../api/_lib/brevo.mjs");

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

test("lead-subscribe confirms from Brevo even if Apps Script rejects job_alerts", async () => {
  const calls = [];
  globalThis.fetch = async (url, init = {}) => {
    calls.push({ url: String(url), init });
    if (String(url).includes("api.brevo.com")) {
      return new Response(JSON.stringify({ id: 7 }), { status: 201 });
    }
    return new Response(JSON.stringify({ ok: false, error: "Unknown request type" }), { status: 200 });
  };

  const res = await api.POST(
    new Request("http://x/api/lead-subscribe", {
      method: "POST",
      body: JSON.stringify(validBody),
    }),
  );

  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { status: "confirmed", id: "7" });

  const brevoCalls = calls.filter((c) => c.url === "https://api.brevo.com/v3/contacts");
  assert.equal(brevoCalls.length, 1);
  assert.equal(brevoCalls[0].init.method, "POST");
  assert.equal(brevoCalls[0].init.headers["api-key"], "test-brevo-key");
  const payload = JSON.parse(brevoCalls[0].init.body);
  assert.equal(payload.email, validBody.email);
  assert.deepEqual(payload.listIds, [42]);
  assert.equal(payload.updateEnabled, true);
  assert.equal(payload.attributes.ROLE_TAG, validBody.role_tag);
  assert.ok(calls.some((c) => c.url === "https://script.example/exec"));
});

test("Brevo 400 retries once without custom attributes", async () => {
  const bodies = [];
  globalThis.fetch = async (url, init = {}) => {
    if (String(url).includes("api.brevo.com")) {
      bodies.push(JSON.parse(init.body));
      if (bodies.length === 1) {
        return new Response(JSON.stringify({ message: "Invalid attributes" }), { status: 400 });
      }
      return new Response(null, { status: 204 });
    }
    return new Response(JSON.stringify({ ok: false, error: "Unknown request type" }), { status: 200 });
  };

  const result = await brevo.addContactToBrevoList({
    email: validBody.email,
    name: validBody.name,
    roleTag: validBody.role_tag,
    leadType: validBody.lead_type,
    sourcePage: validBody.source_page,
  });

  assert.deepEqual(result, { ok: true });
  assert.equal(bodies.length, 2);
  assert.equal(bodies[0].attributes.ROLE_TAG, validBody.role_tag);
  assert.deepEqual(bodies[1], {
    email: validBody.email,
    listIds: [42],
    updateEnabled: true,
    attributes: { FIRSTNAME: "Priya" },
  });

  const res = await api.POST(
    new Request("http://x/api/lead-subscribe", {
      method: "POST",
      body: JSON.stringify(validBody),
    }),
  );
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { status: "confirmed", id: "brevo" });
});

test("missing Brevo env is skipped and Apps Script can still confirm", async () => {
  delete process.env.BREVO_API_KEY;
  delete process.env.BREVO_LIST_ID;

  globalThis.fetch = async (url) => {
    if (String(url).includes("api.brevo.com")) {
      throw new Error("Brevo should not be called when skipped");
    }
    return new Response(JSON.stringify({ ok: true, id: "lead-9" }), { status: 200 });
  };

  const skipped = await brevo.addContactToBrevoList({ email: validBody.email });
  assert.deepEqual(skipped, { ok: false, skipped: true });

  const res = await api.POST(
    new Request("http://x/api/lead-subscribe", {
      method: "POST",
      body: JSON.stringify(validBody),
    }),
  );
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { status: "confirmed", id: "lead-9" });
});

test("Brevo IP rejection still succeeds when Apps Script stores the lead as newsletter", async () => {
  const scriptTypes = [];
  globalThis.fetch = async (url, init = {}) => {
    if (String(url).includes("api.brevo.com")) {
      return new Response(
        JSON.stringify({
          message: "We have detected you are using an unrecognised IP address",
          code: "unauthorized",
        }),
        { status: 401 },
      );
    }
    const payload = JSON.parse(init.body);
    scriptTypes.push(payload.type);
    if (payload.type === "job_alerts") {
      return new Response(JSON.stringify({ ok: false, error: "Unknown request type" }), { status: 200 });
    }
    return new Response(JSON.stringify({ ok: true, id: "sheet-1" }), { status: 200 });
  };

  const res = await api.POST(
    new Request("http://x/api/lead-subscribe", {
      method: "POST",
      body: JSON.stringify(validBody),
    }),
  );

  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { status: "confirmed", id: "sheet-1" });
  assert.deepEqual(scriptTypes, ["job_alerts", "newsletter"]);
});

test("signup fails only when Brevo and Apps Script both do not accept the lead", async () => {
  globalThis.fetch = async (url) => {
    if (String(url).includes("api.brevo.com")) {
      return new Response("nope", { status: 500 });
    }
    return new Response(JSON.stringify({ ok: false, error: "Unknown request type" }), { status: 200 });
  };

  const res = await api.POST(
    new Request("http://x/api/lead-subscribe", {
      method: "POST",
      body: JSON.stringify(validBody),
    }),
  );
  assert.equal(res.status, 502);
  assert.equal((await res.json()).status, "failed");
});

test("career-application helper imports resolve without .ts specifiers", async () => {
  const career = await import("../api/career-application.ts");
  assert.equal(typeof career.POST, "function");
});
