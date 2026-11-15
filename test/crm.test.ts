import { http, HttpResponse } from "msw";
import { describe, expect, it } from "vitest";
import { COMPANY, COMPANY_URL, server, testClient, useMockServer } from "./helpers.js";
import { AuthenticationError, NotFoundError } from "../src/index.js";

useMockServer();

const CRM_URL = `${COMPANY_URL}/crm`;

describe("CRM company axis (generated layer)", () => {
  it("reads through the company axis path with the company as first argument", async () => {
    let seen = "";
    server.use(
      http.get(`${CRM_URL}/access-context`, ({ request }) => {
        seen = new URL(request.url).pathname;
        return HttpResponse.json({ data: { ok: true } });
      }),
    );
    await testClient().crmAccessContext.crmGetCrmAccessContext(COMPANY);
    expect(seen).toBe(`/v1/companies/${COMPANY}/crm/access-context`);
  });

  it("writes through the company axis path and sends the body", async () => {
    let seen = "";
    let body: unknown;
    server.use(
      http.post(`${CRM_URL}/contact-people`, async ({ request }) => {
        seen = new URL(request.url).pathname;
        body = await request.json();
        return HttpResponse.json({ data: { id: "p1" } }, { status: 201 });
      }),
    );
    await testClient().crmContactPeople.crmContactPeopleCreate(COMPANY, { name: "Ada" } as never);
    expect(seen).toBe(`/v1/companies/${COMPANY}/crm/contact-people`);
    expect(body).toEqual({ name: "Ada" });
  });

  it("turns a plan error of the contract into the typed SDK error", async () => {
    server.use(
      http.get(`${CRM_URL}/access-context`, () =>
        HttpResponse.json(
          { error: { type: "permission_error", code: "feature_not_available_in_plan", subcode: "plan", message: "Plan", request_id: "req_1" } },
          { status: 403 },
        ),
      ),
    );
    const err = await testClient().crmAccessContext.crmGetCrmAccessContext(COMPANY).catch((e: unknown) => e);
    expect(err).toBeInstanceOf(AuthenticationError);
    expect(err).toMatchObject({ status: 403, code: "feature_not_available_in_plan", subcode: "plan", requestId: "req_1" });
  });

  it("turns a module error of the contract (unreleased) into the typed SDK error", async () => {
    server.use(
      http.post(`${CRM_URL}/contact-people`, () =>
        HttpResponse.json(
          { error: { type: "not_found_error", code: "resource_not_found", subcode: "unreleased", message: "Module", request_id: "req_2" } },
          { status: 404 },
        ),
      ),
    );
    const err = await testClient().crmContactPeople.crmContactPeopleCreate(COMPANY, {} as never).catch((e: unknown) => e);
    expect(err).toBeInstanceOf(NotFoundError);
    expect(err).toMatchObject({ status: 404, code: "resource_not_found", subcode: "unreleased" });
  });
});
