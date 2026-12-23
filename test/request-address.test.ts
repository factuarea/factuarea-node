// Where a request of the server client goes: each identifier fills exactly one
// path segment, the path never climbs out of its resource and the API key only
// travels over `https:` (or `http:` to this machine). Every case is measured on
// a `fetch` double: a refused call must not reach it.
import { describe, expect, it, vi } from "vitest";
import { BASE_URL, COMPANY, COMPANY_URL, testClient } from "./helpers.js";

function spied(baseUrl: string = BASE_URL) {
  const sent: string[] = [];
  const fetchSpy = vi.fn(async (input: unknown) => {
    sent.push(String(input));
    return new Response("{}", { headers: { "content-type": "application/json" } });
  });
  return { sent, client: testClient({ baseUrl, fetch: fetchSpy as unknown as typeof fetch }) };
}

describe("path parameters", () => {
  it.each(["", ".", ".."])("%j is refused without sending anything", async (value) => {
    const { client, sent } = spied();

    await expect(client.tasks.comments.delete(COMPANY, "task-1", value)).rejects.toThrow(TypeError);
    await expect(client.contacts.removeContactRole(COMPANY, "contact-1", value)).rejects.toThrow(TypeError);
    await expect(client.invoices.show(COMPANY, value)).rejects.toThrow(TypeError);
    await expect(client.invoices.show(value, "invoice-1")).rejects.toThrow(TypeError);
    expect(sent).toEqual([]);
  });

  it.each([[[]], [[".."]]])("a value that reads as %j once written is refused too", async (value) => {
    const { client, sent } = spied();

    await expect(client.invoices.show(COMPANY, value as unknown as string)).rejects.toThrow(TypeError);
    expect(sent).toEqual([]);
  });

  it.each([
    ["invoice.created", "invoice.created"],
    ["F-2026/001 año", "F-2026%2F001%20a%C3%B1o"],
    ["a?limit=1#b", "a%3Flimit%3D1%23b"],
    ["100%2e", "100%252e"],
    ["../contacts", "..%2Fcontacts"],
  ])("%j fills one segment", async (value, segment) => {
    const { client, sent } = spied();

    await client.invoices.show(COMPANY, value);

    expect(sent).toEqual([`${COMPANY_URL}/invoices/${segment}`]);
  });
});

describe("paths written by hand through `client.http`", () => {
  it.each([
    "/companies/c/tasks/t/comments/..",
    "/companies/c/tasks/t/comments/.",
    "/companies/c/invoices/../../other/invoices",
    "/companies/c/tasks/t/comments/%2E%2e",
    "/companies/c/tasks/t/comments/.%2e",
    "/companies/c/tasks/t/comments\\..",
    "/companies/c/tasks/t/comments/.\t.",
    "/companies/c/tasks/t/comments/.. ",
    "/companies/c/tasks/t/comments/..?limit=1",
  ])("%j is refused without sending anything", async (path) => {
    const { client, sent } = spied();

    await expect(client.http.request({ method: "DELETE", path })).rejects.toThrow(TypeError);
    expect(sent).toEqual([]);
  });

  it("leaves dots of a query string or inside a segment alone", async () => {
    const { client, sent } = spied();

    await client.http.request({ method: "GET", path: "/companies/c/invoices/a..b?search=../x" });

    expect(sent).toEqual([`${BASE_URL}/companies/c/invoices/a..b?search=../x`]);
  });
});

describe("base URL", () => {
  it.each([
    "http://api.factuarea.com/v1",
    "http://192.168.1.10/v1",
    "http://127.0.0.1.example.test/v1",
    "http://localhost@api.example.test/v1",
    "ftp://api.example.test/v1",
    "api.factuarea.com/v1",
    "",
  ])("%j is refused when the client is built", (baseUrl) => {
    expect(() => spied(baseUrl)).toThrow(/https:\/\//);
  });

  it.each([
    "https://staging.example.test/v1",
    "http://localhost:8000/v1",
    "http://127.0.0.1:8000/v1",
    "http://[::1]:8000/v1",
  ])("%j is accepted", async (baseUrl) => {
    const { client, sent } = spied(baseUrl);

    await client.account.show();

    expect(sent).toEqual([`${baseUrl}/me`]);
  });
});
