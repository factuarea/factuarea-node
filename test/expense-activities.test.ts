// Activities of a company and deducted VAT of an expense. The functions with
// `@ts-expect-error` lines are only type-checked: if the types stop rejecting
// them, `npm run typecheck` reports the unused directive.
import { http, HttpResponse } from "msw";
import { describe, expect, it } from "vitest";
import { ValidationError, type CompanyActivity, type Factuarea } from "../src/index.js";
import { COMPANY, COMPANY_URL, server, testClient, useMockServer } from "./helpers.js";

useMockServer();

const EXPENSE = "01931b3e-7c4a-7f2e-9a8b-3c5d6e7f8d01";
const MAIN: CompanyActivity = {
  id: "01931b3e-7c4a-7f2e-9a8b-3c5d6e7fa901",
  object: "company_activity",
  name: "Photography studio",
  iae_epigraph: "973.1",
  activity_type: "empresarial",
  vat_deduction: "full",
  is_main: true,
  archived_at: null,
};
const ARCHIVED: CompanyActivity = {
  ...MAIN,
  id: "01931b3e-7c4a-7f2e-9a8b-3c5d6e7fa902",
  name: "Music lessons",
  iae_epigraph: null,
  activity_type: "profesional",
  vat_deduction: "none",
  is_main: false,
  archived_at: "2026-10-31T09:15:00+01:00",
};
const BODY = {
  external_invoice_number: "F-2026-118",
  issued_on: "2026-12-15",
  lines: [{ description: "Phone line", quantity: 1, unit_price: 100, tax_rate: 21 }],
};

/** Answers the creation of an expense with a `422` and returns what the SDK throws. */
async function rejected(error: Record<string, unknown>): Promise<ValidationError> {
  server.use(
    http.post(`${COMPANY_URL}/purchase-invoices`, () =>
      HttpResponse.json({ error: { type: "invalid_request_error", message: "…", ...error } }, { status: 422 }),
    ),
  );
  const thrown = await testClient().purchaseInvoices.create(COMPANY, BODY).catch((e: unknown) => e);
  expect(thrown).toBeInstanceOf(ValidationError);
  return thrown as ValidationError;
}

describe("companyActivities.list", () => {
  it("reads every activity of the company, archived ones included, as a plain body", async () => {
    const requests: Request[] = [];
    server.use(
      http.get(`${COMPANY_URL}/activities`, ({ request }) => {
        requests.push(request);
        return HttpResponse.json({ data: [MAIN, ARCHIVED] });
      }),
    );

    const { data } = await testClient().companyActivities.list(COMPANY);

    expect(data).toEqual([MAIN, ARCHIVED]);
    expect(requests).toHaveLength(1);
    expect(new URL(requests[0]!.url).search).toBe("");
    expect(requests[0]!.headers.get("Idempotency-Key")).toBeNull();
  });
});

describe("activity and deducted VAT of an expense", () => {
  it("sends the activity and tells a share of 0 from one nobody stated", async () => {
    let sent: unknown;
    server.use(
      http.post(`${COMPANY_URL}/purchase-invoices`, async ({ request }) => {
        sent = await request.json();
        return HttpResponse.json({ data: { id: EXPENSE } }, { status: 201 });
      }),
    );
    const line = BODY.lines[0]!;
    const lines = [
      { ...line, vat_deductible_percentage: 62.5 },
      { ...line, vat_deductible_percentage: 0 },
      { ...line, vat_deductible: true, vat_deductible_percentage: null },
      line,
    ];

    await testClient().purchaseInvoices.create(COMPANY, { ...BODY, activity_id: MAIN.id, lines });

    expect(sent).toEqual({ ...BODY, activity_id: MAIN.id, lines });
  });

  it("sends an explicit null to remove the activity of an expense", async () => {
    let sent: unknown;
    server.use(
      http.patch(`${COMPANY_URL}/purchase-invoices/${EXPENSE}`, async ({ request }) => {
        sent = await request.json();
        return HttpResponse.json({ data: { id: EXPENSE } });
      }),
    );

    await testClient().purchaseInvoices.update(COMPANY, EXPENSE, { activity_id: null, is_common_expense: false });

    expect(sent).toEqual({ activity_id: null, is_common_expense: false });
  });

  it("filters the expenses by activity and by shared expense on every page", async () => {
    const queries: Array<Record<string, string>> = [];
    server.use(
      http.get(`${COMPANY_URL}/purchase-invoices`, ({ request }) => {
        const query = Object.fromEntries(new URL(request.url).searchParams);
        queries.push(query);
        const last = "starting_after" in query;
        return HttpResponse.json({ data: [{ id: last ? "b" : "a" }], has_more: !last, next_cursor: last ? null : "a" });
      }),
    );
    const { purchaseInvoices } = testClient();

    await (await purchaseInvoices.list(COMPANY, { activity_id: "none", is_common_expense: false })).toArray();
    await purchaseInvoices.list(COMPANY, { is_common_expense: true, starting_after: "a" });

    expect(queries).toEqual([
      { activity_id: "none", is_common_expense: "0" },
      { activity_id: "none", is_common_expense: "0", starting_after: "a" },
      { is_common_expense: "1", starting_after: "a" },
    ]);
  });

  it("keeps the code, the subcode, the field and the line of each rejection", async () => {
    expect(await rejected({ code: "common_vat_percentage_required", param: "is_common_expense" })).toMatchObject({
      status: 422,
      code: "common_vat_percentage_required",
      param: "is_common_expense",
      lineIndex: null,
    });
    expect(
      await rejected({ code: "vat_deductibility_conflict", param: "lines.0.vat_deductible_percentage", line_index: 0 }),
    ).toMatchObject({ code: "vat_deductibility_conflict", param: "lines.0.vat_deductible_percentage", lineIndex: 0 });
    expect(
      await rejected({ code: "business_rule_violation", subcode: "invalid_expense_activity", param: "activity_id" }),
    ).toMatchObject({ code: "business_rule_violation", subcode: "invalid_expense_activity", param: "activity_id" });
  });
});

/** Only type-checked, never called. */
export async function typesOfTheExpense(sdk: Factuarea): Promise<void> {
  const { data: activities } = await sdk.companyActivities.list(COMPANY);
  const deduction: "full" | "none" | undefined = activities[0]?.vat_deduction;

  const { data: expense } = await sdk.purchaseInvoices.show(COMPANY, EXPENSE);
  const activity: string | null = expense.activity_id;
  const shared: boolean = expense.is_common_expense;
  const yearly: number | null = expense.common_vat_percentage;
  const shares: Array<number | null> = expense.lines.map((line) => line.vat_deductible_percentage);
  // @ts-expect-error a line can have no stated share, so it is not always a number
  const stated: number[] = expense.lines.map((line) => line.vat_deductible_percentage);
  // @ts-expect-error `common_vat_percentage` is read-only: no request body takes it
  await sdk.purchaseInvoices.update(COMPANY, EXPENSE, { common_vat_percentage: 80 });

  void [deduction, activity, shared, yearly, shares, stated];
}
