import { http, HttpResponse } from "msw";
import { describe, expect, it } from "vitest";
import { COMPANY, COMPANY_URL, server, testClient, useMockServer } from "./helpers.js";
import { Page } from "../src/index.js";

useMockServer();

interface Row {
  id: string;
}

function pageHandler() {
  // Three-page dataset keyed by starting_after.
  return http.get(`${COMPANY_URL}/invoices`, ({ request }) => {
    const url = new URL(request.url);
    const after = url.searchParams.get("starting_after");
    if (after === null) {
      return HttpResponse.json({ data: [{ id: "1" }, { id: "2" }], has_more: true, next_cursor: "2" });
    }
    if (after === "2") {
      return HttpResponse.json({ data: [{ id: "3" }, { id: "4" }], has_more: true, next_cursor: "4" });
    }
    return HttpResponse.json({ data: [{ id: "5" }], has_more: false, next_cursor: null });
  });
}

describe("auto-pagination", () => {
  it("returns a Page with the first page of data", async () => {
    server.use(pageHandler());
    const page = (await testClient().invoices.list(COMPANY)) as Page<Row>;
    expect(page).toBeInstanceOf(Page);
    expect(page.data.map((r) => r.id)).toEqual(["1", "2"]);
    expect(page.hasMore).toBe(true);
    expect(page.nextCursor).toBe("2");
  });

  it("iterates every element across all pages with for await", async () => {
    server.use(pageHandler());
    const page = (await testClient().invoices.list(COMPANY)) as Page<Row>;
    const ids: string[] = [];
    for await (const row of page) {
      ids.push(row.id);
    }
    expect(ids).toEqual(["1", "2", "3", "4", "5"]);
  });

  it("walks pages manually via getNextPage", async () => {
    server.use(pageHandler());
    const first = (await testClient().invoices.list(COMPANY)) as Page<Row>;
    const second = await first.getNextPage();
    expect(second?.data.map((r) => r.id)).toEqual(["3", "4"]);
    const third = await second?.getNextPage();
    expect(third?.data.map((r) => r.id)).toEqual(["5"]);
    expect(third?.hasMore).toBe(false);
    const end = await third?.getNextPage();
    expect(end).toBeNull();
  });

  it("toArray() collects all elements", async () => {
    server.use(pageHandler());
    const page = (await testClient().invoices.list(COMPANY)) as Page<Row>;
    const all = await page.toArray();
    expect(all).toHaveLength(5);
  });

  it("forwards user filters and passes the cursor on subsequent pages", async () => {
    const seenCursors: Array<string | null> = [];
    let sawStatusFilter = false;
    server.use(
      http.get(`${COMPANY_URL}/invoices`, ({ request }) => {
        const url = new URL(request.url);
        seenCursors.push(url.searchParams.get("starting_after"));
        if (url.searchParams.get("status") === "paid") {
          sawStatusFilter = true;
        }
        const after = url.searchParams.get("starting_after");
        if (after === null) {
          return HttpResponse.json({ data: [{ id: "1" }], has_more: true, next_cursor: "1" });
        }
        return HttpResponse.json({ data: [{ id: "2" }], has_more: false, next_cursor: null });
      }),
    );

    const page = (await testClient().invoices.list(COMPANY, { status: "paid" })) as Page<Row>;
    await page.toArray();
    expect(sawStatusFilter).toBe(true);
    expect(seenCursors).toEqual([null, "1"]);
  });

  it("supports the `cursor` param style for purchase-invoice listings", async () => {
    const seen: Array<string | null> = [];
    server.use(
      http.get(`${COMPANY_URL}/purchase-invoices/overdue`, ({ request }) => {
        const url = new URL(request.url);
        seen.push(url.searchParams.get("cursor"));
        if (url.searchParams.get("cursor") === null) {
          return HttpResponse.json({ data: [{ id: "p1" }], has_more: true, next_cursor: "p1" });
        }
        return HttpResponse.json({ data: [{ id: "p2" }], has_more: false, next_cursor: null });
      }),
    );

    const page = (await testClient().purchaseInvoices.overdue(COMPANY)) as Page<Row>;
    const all = await page.toArray();
    expect(all.map((r) => r.id)).toEqual(["p1", "p2"]);
    expect(seen).toEqual([null, "p1"]);
  });
});

describe("listings without has_more", () => {
  it("follow next_cursor until it is null", async () => {
    const seen: (string | null)[] = [];
    server.use(
      http.get(`${COMPANY_URL}/crm/configuration`, ({ request }) => {
        const cursor = new URL(request.url).searchParams.get("cursor");
        seen.push(cursor);
        return HttpResponse.json(
          cursor === null ? { data: [{ id: "1" }], next_cursor: "1" } : { data: [{ id: "2" }], next_cursor: null },
        );
      }),
    );

    const page = await testClient().crm.configuration.list(COMPANY);

    expect(page.hasMore).toBe(true);
    expect((await page.toArray()) as Row[]).toEqual([{ id: "1" }, { id: "2" }]);
    expect(seen).toEqual([null, "1"]);
  });
});

describe("what a listing publishes next to its items", () => {
  const envelope = (page: 1 | 2) => ({
    data: [{ id: String(page) }],
    has_more: page === 1,
    next_cursor: page === 1 ? "1" : null,
    meta: { page },
    summary: { open_total: page },
  });

  function loanPages() {
    return http.get(`${COMPANY_URL}/bank-loans`, ({ request }) =>
      HttpResponse.json(envelope(new URL(request.url).searchParams.has("starting_after") ? 2 : 1)),
    );
  }

  it("is in page.body, and every page brings its own", async () => {
    server.use(loanPages());
    const first = await testClient().bankLoans.list(COMPANY, { include_summary: true });
    const second = await first.getNextPage();

    expect(first.body).toEqual(envelope(1));
    expect(second?.body).toEqual(envelope(2));
  });

  it("leaves the items, the iteration and toArray as they were", async () => {
    server.use(loanPages());
    const page = await testClient().bankLoans.list(COMPANY);
    const iterated: unknown[] = [];
    for await (const item of page) {
      iterated.push(item);
    }

    expect(page.data).toEqual([{ id: "1" }]);
    expect(iterated).toEqual([{ id: "1" }, { id: "2" }]);
    expect(await page.toArray()).toEqual([{ id: "1" }, { id: "2" }]);
  });

  it("is there on every listing, also one that publishes nothing else", async () => {
    server.use(pageHandler());
    const page = await testClient().invoices.list(COMPANY);

    expect(page.body).toEqual({ data: [{ id: "1" }, { id: "2" }], has_more: true, next_cursor: "2" });
  });
});
