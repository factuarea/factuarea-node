import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { http, HttpResponse } from "msw";
import { describe, expect, it } from "vitest";
import { BASE_URL, server, testClient, useMockServer } from "./helpers.js";
import { BaseResource } from "../src/core/resource.js";
import { Page } from "../src/core/pagination.js";
import { createResources } from "../src/resources/index.js";

/**
 * Acceptance criterion of a regeneration (spec `sdk-typescript` — "El diff de
 * métodos públicos sale vacío", design D6).
 *
 * `tsc --noEmit` and `tsup` both pass with half the surface missing: a resource
 * file that never gets written, or an operation the generator silently skips
 * because it carries no grouping extension, produce a SMALLER SDK that still
 * typechecks and still builds. The only thing that catches it is comparing the
 * set of public methods the SDK publishes against the set of operations the
 * PINNED contract declares, IN BOTH DIRECTIONS:
 *
 *   • a method with no operation behind it  → invented surface,
 *   • an operation with no method           → lost surface.
 *
 * The SDK side is read at RUNTIME (the resource registry is instantiated and
 * its prototype chain walked), never by grepping source: a text scan would
 * happily accept a method that is commented out or unreachable.
 */

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const HTTP_METHODS = ["get", "post", "put", "patch", "delete"] as const;

/** Public names written by hand for the operations whose operationId does not follow the rule. */
const PUBLIC_NAMES = JSON.parse(readFileSync(join(root, "scripts", "public-names.json"), "utf8")) as Record<string, string>;

type Operation = {
  operationId: string;
  tags?: string[];
  parameters?: Array<{ name: string; in: string }>;
  requestBody?: { content?: Record<string, unknown> };
  responses?: Record<string, { content?: Record<string, unknown> }>;
  "x-speakeasy-group"?: string;
  "x-irreversible"?: boolean;
};
type Spec = { paths: Record<string, Record<string, Operation>> };

function pinnedSpec(): Spec {
  return JSON.parse(readFileSync(join(root, "spec", "openapi.json"), "utf8")) as Spec;
}

/** The same camelCase rule `scripts/build-resources.mjs` applies. */
function camel(segment: string): string {
  const parts = segment.replace(/-/g, "_").split("_");
  return (
    parts[0]! +
    parts
      .slice(1)
      .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
      .join("")
  );
}

type ContractOperation = {
  /** Dotted path of the method the SDK must publish, e.g. `salesOrders.lines.create`. */
  methodPath: string;
  /** Namespace segments, already camelCased. */
  namespace: string[];
  action: string;
  operationId: string;
  method: string;
  path: string;
  pathParams: string[];
  cursorParam: string | null;
  isBinary: boolean;
  declaresIdempotencyKey: boolean;
  /** `x-irreversible` of the contract: the operation cannot be undone. */
  irreversible: boolean;
  tags: string[];
};

function contractOperations(spec: Spec): ContractOperation[] {
  const out: ContractOperation[] = [];
  for (const [path, item] of Object.entries(spec.paths)) {
    for (const [method, op] of Object.entries(item)) {
      if (!(HTTP_METHODS as readonly string[]).includes(method)) continue;
      const group = op["x-speakeasy-group"];
      // An operation with no grouping extension is DROPPED by the resource
      // generator (`if (!group) continue`). Keeping it here with an empty
      // namespace makes the two-way diff report it as lost surface instead of
      // hiding it, which is the whole point of this test.
      const named = PUBLIC_NAMES[op.operationId]?.split(".");
      const namespace = named ? named.slice(0, -1) : (group ?? "").split(".").filter(Boolean).map(camel);
      const action = named ? named[named.length - 1]! : camel(op.operationId.replace("public-api.v1.", "").split(".").pop()!);
      const params = op.parameters ?? [];
      const queryNames = new Set(params.filter((p) => p.in === "query").map((p) => p.name));
      const contentTypes: string[] = [];
      for (const response of Object.values(op.responses ?? {})) {
        contentTypes.push(...Object.keys(response.content ?? {}));
      }
      out.push({
        methodPath: [...namespace, action].join("."),
        namespace,
        action,
        operationId: op.operationId,
        method: method.toUpperCase(),
        path,
        pathParams: params.filter((p) => p.in === "path").map((p) => p.name),
        cursorParam: queryNames.has("starting_after")
          ? "starting_after"
          : queryNames.has("cursor")
            ? "cursor"
            : null,
        isBinary: contentTypes.some(
          (ct) => ct.includes("pdf") || ct.includes("octet-stream") || ct.includes("zip"),
        ),
        declaresIdempotencyKey: params.some(
          (p) => p.in === "header" && p.name.toLowerCase() === "idempotency-key",
        ),
        irreversible: op["x-irreversible"] === true,
        tags: op.tags ?? [],
      });
    }
  }
  return out;
}

/** The namespace tree the SDK actually exposes, instantiated and walked. */
function resourceTree(): Record<string, BaseResource> {
  return createResources(testClient().http) as unknown as Record<string, BaseResource>;
}

function collectMethods(prefix: string, node: BaseResource, out: Set<string>): void {
  const proto = Object.getPrototypeOf(node) as object;
  for (const name of Object.getOwnPropertyNames(proto)) {
    if (name === "constructor") continue;
    const descriptor = Object.getOwnPropertyDescriptor(proto, name);
    if (descriptor && typeof descriptor.value === "function") {
      out.add(prefix === "" ? name : `${prefix}.${name}`);
    }
  }
  for (const [key, value] of Object.entries(node)) {
    const path = prefix === "" ? key : `${prefix}.${key}`;
    if (value instanceof BaseResource) {
      collectMethods(path, value, out);
    } else if (typeof value === "function") {
      collectCallableGroup(path, value, out);
    }
  }
}

/**
 * A group that is also callable (`purchaseInvoices.expenseCategories(company)`
 * lists, `purchaseInvoices.expenseCategories.create(company, body)` writes): the
 * member is a function that carries the methods and namespaces of the group as
 * own properties, so neither an `instanceof BaseResource` check nor the
 * prototype of the parent sees it. The call is the operation named like the
 * group, and each own member is one more method of the group.
 */
function collectCallableGroup(path: string, callable: object, out: Set<string>): void {
  out.add(path);
  for (const [name, member] of Object.entries(callable)) {
    if (typeof member === "function") {
      out.add(`${path}.${name}`);
    } else if (member instanceof BaseResource) {
      collectMethods(`${path}.${name}`, member, out);
    }
  }
}

function publicMethodPaths(): Set<string> {
  const out = new Set<string>();
  for (const [namespace, resource] of Object.entries(resourceTree())) {
    collectMethods(namespace, resource, out);
  }
  return out;
}

/** Resolves a dotted namespace path to its resource instance, or `null`. */
function resolveNamespace(segments: string[]): BaseResource | null {
  let node: BaseResource | undefined = resourceTree()[segments[0]!];
  for (const segment of segments.slice(1)) {
    if (node === undefined) return null;
    const child = (node as unknown as Record<string, unknown>)[segment];
    if (!(child instanceof BaseResource)) return null;
    node = child;
  }
  return node ?? null;
}

// ---------------------------------------------------------------------------
// The ERP universe, read from the tags the contract introduced for it plus the
// operations it added on tags that already existed, rather than re-derived. Tag
// names are the contract's own.
// ---------------------------------------------------------------------------

/** Tags introduced by the ERP surface (measured 2026-12-02 on the final contract). */
const ERP_TAGS = [
  "Sales Orders",
  "Purchase Orders",
  "Goods Receipts",
  "Warehouses",
  "Stock Transfers",
  "Stock Reservations",
  "Stock Availability",
  "Carriers",
  "Returns",
  "Storefront",
  "Storefront Credentials",
] as const;

/**
 * ERP operations that landed on tags that already existed (22 of them).
 * Enumerated by operationId because their tag alone does not identify them.
 */
const ERP_OPERATIONS_ON_PREEXISTING_TAGS = [
  "public-api.v1.delivery_notes.fulfilment_status.transition",
  "public-api.v1.delivery_notes.fulfilment_statuses",
  "public-api.v1.delivery_notes.packages.create",
  "public-api.v1.delivery_notes.packages.delete",
  "public-api.v1.delivery_notes.packages.list",
  "public-api.v1.delivery_notes.packages.update",
  "public-api.v1.delivery_notes.packing_list",
  "public-api.v1.delivery_notes.picking_lines.pick",
  "public-api.v1.delivery_notes.picking_list.open",
  "public-api.v1.delivery_notes.picking_list.pdf",
  "public-api.v1.delivery_notes.picking_list.show",
  "public-api.v1.delivery_notes.picking_queue.list",
  "public-api.v1.delivery_notes.shipment.show",
  "public-api.v1.delivery_notes.shipment.update",
  "public-api.v1.delivery_notes.shipping_label",
  "public-api.v1.proformas.convert_to_sales_order",
  "public-api.v1.purchase_invoices.match.accept",
  "public-api.v1.purchase_invoices.match.link",
  "public-api.v1.purchase_invoices.match.reject",
  "public-api.v1.quotes.convert_to_sales_order",
  "public-api.v1.stores.product_links.list",
  "public-api.v1.stores.product_links.show",
] as const;

function isErp(op: ContractOperation): boolean {
  return (
    op.tags.some((tag) => (ERP_TAGS as readonly string[]).includes(tag)) ||
    (ERP_OPERATIONS_ON_PREEXISTING_TAGS as readonly string[]).includes(op.operationId)
  );
}

const SPEC = pinnedSpec();
const OPERATIONS = contractOperations(SPEC);
const ERP_OPERATIONS = OPERATIONS.filter(isErp);

useMockServer();

// ---------------------------------------------------------------------------
// 5.8 / 5.9 — the two-way diff
// ---------------------------------------------------------------------------

describe("superficie pública del SDK contra el contrato fijado", () => {
  it("cada operación del contrato fijado da un método distinto", () => {
    // Two operations that collapse into one method path would leave the
    // two-way diff below empty while one of them is lost. The pinned copy and
    // its digest are recorded in docs/SPEC_SYNC.md.
    expect(OPERATIONS.length).toBeGreaterThan(0);
    expect(new Set(OPERATIONS.map((op) => op.operationId)).size).toBe(OPERATIONS.length);
    const byMethod = new Map<string, string[]>();
    for (const op of OPERATIONS) {
      byMethod.set(op.methodPath, [...(byMethod.get(op.methodPath) ?? []), op.operationId]);
    }
    const collapsed = [...byMethod].filter(([, ids]) => ids.length > 1).map(([path, ids]) => `${path}: ${ids.join(", ")}`);
    expect(collapsed, `Operaciones que comparten método:\n  ${collapsed.join("\n  ")}`).toEqual([]);
  });

  it("no publica ningún método sin operación detrás (superficie inventada)", () => {
    const declared = new Set(OPERATIONS.map((op) => op.methodPath));
    const extra = [...publicMethodPaths()].filter((m) => !declared.has(m)).sort();
    expect(
      extra,
      `El SDK publica ${extra.length} método(s) que el contrato fijado NO declara. ` +
        `Cada uno es superficie inventada: el consumidor la llama y el servidor responde 404. ` +
        `Sobrantes:\n  ${extra.join("\n  ")}`,
    ).toEqual([]);
  });

  it("no pierde ninguna operación del contrato (superficie perdida)", () => {
    const published = publicMethodPaths();
    const missing = OPERATIONS.filter((op) => !published.has(op.methodPath))
      .map((op) => `${op.methodPath}  (${op.method} ${op.path}, ${op.operationId})`)
      .sort();
    expect(
      missing,
      `El contrato fijado declara ${missing.length} operación(es) que el SDK no publica. ` +
        `\`tsc --noEmit\` y \`tsup\` pasan igual con esta superficie perdida: esta comparación ` +
        `es lo único que la caza. Ausentes:\n  ${missing.join("\n  ")}`,
    ).toEqual([]);
  });

  it("el diff sale vacío en las DOS direcciones sobre el mismo recuento", () => {
    const published = [...publicMethodPaths()].sort();
    const declared = [...new Set(OPERATIONS.map((op) => op.methodPath))].sort();
    expect(published).toEqual(declared);
    expect(published).toHaveLength(OPERATIONS.length);
  });

  it("cada familia del contrato tiene su fichero de recurso instanciado", () => {
    const tops = new Set(OPERATIONS.map((op) => op.namespace[0]!));
    const registry = resourceTree();
    const missing = [...tops].filter((top) => !(registry[top] instanceof BaseResource)).sort();
    expect(missing, `Familias del contrato sin recurso: ${missing.join(", ")}`).toEqual([]);
    expect(Object.keys(registry).sort()).toEqual([...tops].sort());
  });
});

// ---------------------------------------------------------------------------
// 5.10 — nesting of the ERP sub-resources
// ---------------------------------------------------------------------------

describe("anidamiento de los sub-recursos del ERP", () => {
  it("cada grupo ERP se anida en el SDK en el mismo número de niveles que declara", () => {
    const wrong: string[] = [];
    for (const op of ERP_OPERATIONS) {
      const namespace = resolveNamespace(op.namespace);
      if (namespace === null) {
        wrong.push(`${op.namespace.join(".")} no existe como espacio de nombres`);
        continue;
      }
      // The method must live on THAT node, not on an ancestor flattened one.
      const proto = Object.getPrototypeOf(namespace) as object;
      if (typeof (proto as Record<string, unknown>)[op.action] !== "function") {
        wrong.push(`${op.methodPath} no está en el nodo de profundidad ${op.namespace.length}`);
      }
    }
    expect(wrong, `Anidamiento distinto del declarado:\n  ${wrong.join("\n  ")}`).toEqual([]);
  });

  it("ningún sub-recurso ERP colisiona con un método de su padre", () => {
    const collisions: string[] = [];
    for (const op of ERP_OPERATIONS) {
      if (op.namespace.length < 2) continue;
      const parentSegments = op.namespace.slice(0, -1);
      const childName = op.namespace[op.namespace.length - 1]!;
      const parent = resolveNamespace(parentSegments);
      if (parent === null) continue;
      const parentProto = Object.getPrototypeOf(parent) as object;
      if (typeof (parentProto as Record<string, unknown>)[childName] === "function") {
        collisions.push(`${parentSegments.join(".")}.${childName}`);
      }
    }
    expect(
      [...new Set(collisions)].sort(),
      `Un sub-recurso pisa un método de su padre: el campo gana y el método desaparece en silencio.`,
    ).toEqual([]);
  });

  it("los sub-recursos de tres niveles del ERP existen a tres niveles", () => {
    // Medido 2026-09-18 sobre el contrato congelado: CINCO grupos ERP anidan a
    // tres niveles. El generador de recursos ya los soporta (el precedente vivo
    // es `automations.rules.versions`), así que el SDK no los aplana — pero la
    // task 5.4 pide reportarlos al backend, no parchearlos aquí.
    const threeLevel = [...new Set(ERP_OPERATIONS.filter((op) => op.namespace.length === 3).map((op) => op.namespace.join(".")))].sort();
    expect(threeLevel).toEqual([
      "storefront.orders.buyerIdentity",
      "storefront.products.images",
      "storefront.products.options",
      "storefront.products.presentations",
      "storefront.products.variants",
    ]);
    for (const group of threeLevel) {
      expect(resolveNamespace(group.split(".")), group).toBeInstanceOf(BaseResource);
    }
  });
});

// ---------------------------------------------------------------------------
// 5.11 — automatic idempotency key
// ---------------------------------------------------------------------------

/** Calls a generated method with placeholder path params. */
async function invoke(op: ContractOperation, extra: unknown[] = []): Promise<unknown> {
  const namespace = resolveNamespace(op.namespace);
  if (namespace === null) throw new Error(`namespace ${op.namespace.join(".")} not found`);
  const fn = (namespace as unknown as Record<string, (...args: unknown[]) => Promise<unknown>>)[op.action];
  if (typeof fn !== "function") throw new Error(`method ${op.methodPath} not found`);
  const args = op.pathParams.map((_, index) => `p${index + 1}`);
  return fn.call(namespace, ...args, ...extra);
}

/** Substitutes the placeholder path params into the path template for MSW. */
function concretePath(op: ContractOperation): string {
  let index = 0;
  return op.path.replace(/\{[^}]+\}/g, () => `p${++index}`);
}

describe("clave de idempotencia automática en las operaciones del ERP", () => {
  const keyedPosts = ERP_OPERATIONS.filter(
    (op) => op.method === "POST" && op.declaresIdempotencyKey,
  );
  const readOnly = ERP_OPERATIONS.filter((op) => op.method === "GET");

  it("toda operación ERP marcada como irreversible declara la cabecera, y ninguna lectura", () => {
    // `x-irreversible` del contrato fijado: solo POST y DELETE, y todas
    // declaran `Idempotency-Key`.
    const irreversible = ERP_OPERATIONS.filter((op) => op.irreversible);
    expect(irreversible.length).toBeGreaterThan(0);
    expect(
      irreversible.filter((op) => op.method !== "POST" && op.method !== "DELETE").map((op) => op.operationId),
    ).toEqual([]);
    expect(
      irreversible.filter((op) => !op.declaresIdempotencyKey).map((op) => op.operationId),
      "Una operación irreversible sin `Idempotency-Key` en el contrato no se puede reintentar sin " +
        "duplicar: el hueco es del backend, no del SDK.",
    ).toEqual([]);
    expect(irreversible.filter((op) => op.method === "GET")).toHaveLength(0);
    // Ninguna operación de sólo lectura del ERP la declara.
    expect(ERP_OPERATIONS.filter((op) => op.method === "GET" && op.declaresIdempotencyKey)).toHaveLength(0);
  });

  it("toda escritura POST del ERP que declara la cabecera la recibe automáticamente", async () => {
    const withoutKey: string[] = [];
    for (const op of keyedPosts) {
      let key: string | null = null;
      server.use(
        http.post(`${BASE_URL}${concretePath(op)}`, ({ request }) => {
          key = request.headers.get("idempotency-key");
          return HttpResponse.json({ object: "ok" });
        }),
      );
      await invoke(op, op.isBinary ? [undefined, undefined] : []);
      if (key === null) withoutKey.push(`${op.methodPath} (${op.method} ${op.path})`);
      server.resetHandlers();
    }
    expect(
      withoutKey,
      `Escrituras del ERP emitidas SIN \`Idempotency-Key\`: un reintento del cliente duplicaría ` +
        `el pedido, el traspaso o la devolución.\n  ${withoutKey.join("\n  ")}`,
    ).toEqual([]);
  });

  it("ninguna lectura del ERP recibe la clave de idempotencia", async () => {
    const withKey: string[] = [];
    for (const op of readOnly) {
      let key: string | null = "unset";
      server.use(
        http.get(`${BASE_URL}${concretePath(op)}`, ({ request }) => {
          key = request.headers.get("idempotency-key");
          return op.isBinary
            ? HttpResponse.arrayBuffer(new Uint8Array([0x25, 0x50]).buffer as ArrayBuffer, {
                headers: { "Content-Type": "application/pdf" },
              })
            : HttpResponse.json(
                op.cursorParam ? { data: [], has_more: false, next_cursor: null } : { object: "ok" },
              );
        }),
      );
      await invoke(op);
      if (key !== null) withKey.push(`${op.methodPath} -> ${String(key)}`);
      server.resetHandlers();
    }
    expect(
      withKey,
      `Lecturas del ERP que viajan con \`Idempotency-Key\`: la clave sólo tiene sentido en una ` +
        `escritura y aquí sólo sirve para romper la caché del borde.\n  ${withKey.join("\n  ")}`,
    ).toEqual([]);
    expect(readOnly.length).toBe(94);
  });

  it("los borrados irreversibles del ERP reciben clave automática y respetan la manual", async () => {
    // El cliente HTTP genera la clave automática para POST, PUT, PATCH y DELETE
    // (`METHODS_WITH_IDEMPOTENCY`), así que las siete bajas del ERP que declaran
    // `Idempotency-Key` la reciben sin que el consumidor la pase, y una clave
    // manual (`idempotencyKey`) la sustituye.
    const gap = ERP_OPERATIONS.filter(
      (op) => op.declaresIdempotencyKey && op.method !== "POST",
    );
    for (const op of gap) {
      let auto: string | null = "unset";
      let manual: string | null = "unset";
      server.use(
        http.delete(`${BASE_URL}${concretePath(op)}`, ({ request }) => {
          const seen = request.headers.get("idempotency-key");
          if (auto === "unset") auto = seen;
          else manual = seen;
          return HttpResponse.json({ object: "ok" });
        }),
      );
      await invoke(op);
      await invoke(op, [{ idempotencyKey: "idem_manual" }]);
      expect(auto, `${op.methodPath} recibe clave automática`).toEqual(expect.any(String));
      expect(auto).not.toBe("unset");
      expect(manual, `${op.methodPath} ignora la clave manual`).toBe("idem_manual");
      server.resetHandlers();
    }
    expect(gap.map((op) => `${op.method} ${op.path}`).sort()).toEqual([
      "DELETE /companies/{company}/carriers/{carrier}",
      "DELETE /companies/{company}/delivery-notes/{delivery_note}/packages/{package}",
      "DELETE /companies/{company}/purchase-orders/{purchase_order}",
      "DELETE /companies/{company}/returns/{return}",
      "DELETE /companies/{company}/sales-orders/{sales_order}",
      "DELETE /companies/{company}/warehouses/{warehouse}",
      "DELETE /companies/{company}/warehouses/{warehouse}/locations/{location}",
    ]);
  });
});

// ---------------------------------------------------------------------------
// 5.12 — binary downloads
// ---------------------------------------------------------------------------

describe("descargas binarias del ERP", () => {
  const binaries = ERP_OPERATIONS.filter((op) => op.isBinary);

  it("las OCHO descargas del ERP están declaradas como binarias en el contrato", () => {
    // El contrato declara las cabeceras de las ocho; si alguna perdiera su
    // `application/pdf`, el generador emitiría un método que devuelve
    // `unknown` (JSON) y el PDF llegaría como cadena rota.
    expect(binaries.map((op) => op.operationId).sort()).toEqual([
      "public-api.v1.delivery_notes.packing_list",
      "public-api.v1.delivery_notes.picking_list.pdf",
      "public-api.v1.delivery_notes.shipping_label",
      "public-api.v1.goods_receipts.sheet",
      "public-api.v1.purchase_orders.pdf",
      "public-api.v1.returns.pdf",
      "public-api.v1.sales_orders.pdf",
      "public-api.v1.stock_transfers.pdf",
    ]);
  });

  it("devuelven el tipo binario del SDK y no una cadena", async () => {
    const wrong: string[] = [];
    const bytes = new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d]); // "%PDF-"
    for (const op of binaries) {
      server.use(
        http.get(`${BASE_URL}${concretePath(op)}`, () =>
          HttpResponse.arrayBuffer(bytes.buffer as ArrayBuffer, {
            headers: { "Content-Type": "application/pdf", "X-Request-Id": "req_bin" },
          }),
        ),
      );
      const result = (await invoke(op)) as {
        body?: unknown;
        contentType?: unknown;
        toBuffer?: unknown;
      };
      if (
        typeof result !== "object" ||
        result === null ||
        !(result.body instanceof ArrayBuffer) ||
        result.contentType !== "application/pdf" ||
        typeof result.toBuffer !== "function"
      ) {
        wrong.push(`${op.methodPath} -> ${typeof result}`);
      } else {
        expect(Buffer.from(result.body).subarray(0, 5).toString("latin1")).toBe("%PDF-");
      }
      server.resetHandlers();
    }
    expect(
      wrong,
      `Descargas que no devuelven \`BinaryResponse\`: síntoma de una declaración binaria ausente ` +
        `en el contrato (1.20).\n  ${wrong.join("\n  ")}`,
    ).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// 5.13 — cursor pagination
// ---------------------------------------------------------------------------

describe("paginación por cursor de los listados del ERP", () => {
  const paginated = ERP_OPERATIONS.filter((op) => op.cursorParam !== null);

  it("los dieciocho listados ERP con cursor lo declaran con el nombre del contrato", () => {
    expect(paginated).toHaveLength(18);
    expect([...new Set(paginated.map((op) => op.cursorParam))]).toEqual(["starting_after"]);
  });

  it("se exponen por el iterador del SDK y avanzan con el nombre del contrato", async () => {
    const wrong: string[] = [];
    for (const op of paginated) {
      const seen: string[] = [];
      server.use(
        http.get(`${BASE_URL}${concretePath(op)}`, ({ request }) => {
          const url = new URL(request.url);
          const cursor = url.searchParams.get(op.cursorParam!);
          seen.push(cursor ?? "");
          return HttpResponse.json(
            cursor === null
              ? { data: [{ id: "a" }], has_more: true, next_cursor: "cur_2" }
              : { data: [{ id: "b" }], has_more: false, next_cursor: null },
          );
        }),
      );
      const page = (await invoke(op)) as Page<{ id: string }>;
      if (!(page instanceof Page)) {
        wrong.push(`${op.methodPath} no devuelve Page`);
        server.resetHandlers();
        continue;
      }
      const all = await page.toArray();
      if (all.length !== 2 || seen.length !== 2 || seen[1] !== "cur_2") {
        wrong.push(`${op.methodPath} no avanzó por \`${op.cursorParam}\` (vio ${JSON.stringify(seen)})`);
      }
      server.resetHandlers();
    }
    expect(
      wrong,
      `Listados del ERP que no paginan por el nombre del contrato:\n  ${wrong.join("\n  ")}`,
    ).toEqual([]);
  });

  it("no inventa paginación donde el contrato no declara cursor", () => {
    // Trece colecciones anidadas del ERP (`…lines.list`, `…variants.list`, …)
    // no declaran cursor: el SDK debe devolverlas enteras, no envolverlas en un
    // iterador que pediría una página siguiente que el servidor no sirve.
    const noCursor = ERP_OPERATIONS.filter(
      (op) => op.action === "list" && op.cursorParam === null,
    ).map((op) => op.methodPath);
    expect(noCursor.sort()).toEqual([
      "deliveryNotes.packages.list",
      "goodsReceipts.lines.list",
      "purchaseOrders.lines.list",
      "purchaseReorderSuggestions.list",
      "returns.correctiveCandidates.list",
      "salesOrders.lines.list",
      "stockAvailability.commitments.list",
      "stockTransfers.lines.list",
      "storefront.categories.list",
      "storefront.products.images.list",
      "storefront.products.options.list",
      "storefront.products.presentations.list",
      "storefront.products.variants.list",
    ]);
  });
});

// ---------------------------------------------------------------------------
// Cableado del cliente — hueco medido que la reconciliación de §14 encontrará
// ---------------------------------------------------------------------------

describe("cableado de los espacios de nombres en el cliente público", () => {
  it("`Factuarea` cablea todos los espacios de nombres que `createResources()` construye", () => {
    // HUECO CERRADO por §6 (task 6.27, 2026-09-18). `src/client.ts` enumeraba
    // sus campos a mano y se había quedado en 17 de 62 —45 inalcanzables,
    // entre ellos los TRECE del ERP: el comerciante no podía escribir
    // `factuarea.salesOrders.list(...)`—. Ahora la clase extiende la interfaz
    // del registro (`ResourceNamespaces`) y asigna en bloque lo que
    // `createResources()` construye, así que la lista no puede volver a
    // desfasarse. Si esto se pone rojo, alguien volvió a enumerar a mano:
    // arréglalo en `src/client.ts`, no aquí.
    const wired = Object.entries(testClient()).filter(([, v]) => v instanceof BaseResource);
    const all = Object.keys(resourceTree());
    const unreachable = all.filter((name) => !wired.some(([field]) => field === name)).sort();

    expect(all.length).toBeGreaterThan(0);
    expect(wired).toHaveLength(all.length);
    expect(unreachable, `Espacios de nombres inalcanzables: ${unreachable.join(", ")}`).toEqual([]);

    const client = testClient() as unknown as Record<string, unknown>;
    expect(
      [
        "carriers",
        "contacts",
        "goodsReceipts",
        "purchaseOrders",
        "purchaseReorderSuggestions",
        "returns",
        "salesOrders",
        "stockAvailability",
        "stockReservations",
        "stockTransfers",
        "storefront",
        "storefrontKeys",
        "warehouses",
      ].filter((name) => client[name] instanceof BaseResource),
      `Los TRECE recursos del ERP tienen que ser alcanzables desde \`new Factuarea(...)\`.`,
    ).toHaveLength(13);
  });
});

// ---------------------------------------------------------------------------
// Banca y tesorería
// ---------------------------------------------------------------------------

// Las listas van escritas a mano a propósito: el diff en las dos direcciones
// sigue en verde si el contrato pinado PIERDE una operación de banca y se
// regenera (por ejemplo, al sincronizar con un documento que no la trae). Estas
// no: nombran lo que falta.

const BANKING_GROUPS = [
  "bankAccounts",
  "bankConnectionAccounts",
  "bankConnectionAuthorizations",
  "bankConnections",
  "bankDetectionFindings",
  "bankInstitutions",
  "bankInternalTransfers",
  "bankLoans",
  "bankPayments",
  "bankPosition",
  "bankReconciliationBatches",
  "bankReconciliations",
  "bankRuleProposals",
  "bankRules",
  "bankSettlementGroups",
  "bankStatements",
  "bankTransactionAttachments",
  "bankTransactions",
  "collectionAccountAssignments",
  "sepaBatches",
  "sepaCreditorIdentifiers",
  "sepaMandates",
  "taxReportPayments",
  "treasuryAlertRules",
  "treasuryBudgets",
  "treasuryDetectedRecurrences",
  "treasuryForecast",
  "treasuryOverview",
  "treasuryReports",
  "treasuryScenarios",
  "treasuryScheduledItems",
];

const BANKING_METHODS = [
  "bankAccounts.archive",
  "bankAccounts.create",
  "bankAccounts.list",
  "bankAccounts.setDefault",
  "bankAccounts.show",
  "bankAccounts.update",
  "bankConnectionAccounts.link",
  "bankConnectionAccounts.list",
  "bankConnectionAccounts.unlink",
  "bankConnectionAuthorizations.create",
  "bankConnectionAuthorizations.show",
  "bankConnections.list",
  "bankConnections.reauthorize",
  "bankConnections.revoke",
  "bankConnections.show",
  "bankConnections.sync",
  "bankDetectionFindings.confirm",
  "bankDetectionFindings.dismiss",
  "bankDetectionFindings.list",
  "bankDetectionFindings.show",
  "bankInstitutions.list",
  "bankInternalTransfers.list",
  "bankInternalTransfers.show",
  "bankLoans.archive",
  "bankLoans.create",
  "bankLoans.earlyRepayment",
  "bankLoans.installments.list",
  "bankLoans.installments.update",
  "bankLoans.list",
  "bankLoans.schedulePreview",
  "bankLoans.show",
  "bankLoans.update",
  "bankPayments.approve",
  "bankPayments.cancel",
  "bankPayments.create",
  "bankPayments.list",
  "bankPayments.show",
  "bankPayments.verifyPayees",
  "bankPosition.show",
  "bankReconciliationBatches.create",
  "bankReconciliationBatches.show",
  "bankReconciliations.preview",
  "bankRuleProposals.accept",
  "bankRuleProposals.dismiss",
  "bankRuleProposals.list",
  "bankRules.create",
  "bankRules.delete",
  "bankRules.list",
  "bankRules.reorder",
  "bankRules.show",
  "bankRules.update",
  "bankSettlementGroups.list",
  "bankSettlementGroups.show",
  "bankStatements.delete",
  "bankStatements.importConfirm",
  "bankStatements.importPreview",
  "bankStatements.list",
  "bankStatements.show",
  "bankTransactionAttachments.delete",
  "bankTransactionAttachments.download",
  "bankTransactionAttachments.list",
  "bankTransactionAttachments.upload",
  "bankTransactions.allocations",
  "bankTransactions.categorize",
  "bankTransactions.createExpense",
  "bankTransactions.createManual",
  "bankTransactions.deleteManual",
  "bankTransactions.export",
  "bankTransactions.ignore",
  "bankTransactions.list",
  "bankTransactions.reconcile",
  "bankTransactions.reconciliationSuggestions",
  "bankTransactions.reconciliationSuggestionsDismiss",
  "bankTransactions.restore",
  "bankTransactions.show",
  "bankTransactions.split",
  "bankTransactions.suggestCategories",
  "bankTransactions.suggestions",
  "bankTransactions.unreconcile",
  "bankTransactions.update",
  "collectionAccountAssignments.invoiceAssign",
  "collectionAccountAssignments.invoiceRemove",
  "collectionAccountAssignments.list",
  "collectionAccountAssignments.seriesAssign",
  "collectionAccountAssignments.seriesRemove",
  "sepaBatches.addItems",
  "sepaBatches.cancel",
  "sepaBatches.close",
  "sepaBatches.create",
  "sepaBatches.delete",
  "sepaBatches.downloadFile",
  "sepaBatches.issue",
  "sepaBatches.list",
  "sepaBatches.markSent",
  "sepaBatches.removeItem",
  "sepaBatches.show",
  "sepaBatches.statusReport",
  "sepaBatches.updateItem",
  "sepaCreditorIdentifiers.archive",
  "sepaCreditorIdentifiers.create",
  "sepaCreditorIdentifiers.list",
  "sepaMandates.confirmB2b",
  "sepaMandates.create",
  "sepaMandates.delete",
  "sepaMandates.evidence",
  "sepaMandates.list",
  "sepaMandates.pdf",
  "sepaMandates.recordEvidence",
  "sepaMandates.revoke",
  "sepaMandates.show",
  "sepaMandates.signatureLink",
  "sepaMandates.signatureLinkGenerate",
  "sepaMandates.signatureLinkRegenerate",
  "sepaMandates.signatureLinkRevoke",
  "sepaMandates.signatureLinkSend",
  "taxReportPayments.list",
  "taxReportPayments.show",
  "treasuryAlertRules.create",
  "treasuryAlertRules.delete",
  "treasuryAlertRules.list",
  "treasuryAlertRules.show",
  "treasuryAlertRules.update",
  "treasuryBudgets.create",
  "treasuryBudgets.delete",
  "treasuryBudgets.list",
  "treasuryBudgets.show",
  "treasuryBudgets.update",
  "treasuryDetectedRecurrences.dismiss",
  "treasuryDetectedRecurrences.list",
  "treasuryDetectedRecurrences.restore",
  "treasuryForecast.show",
  "treasuryOverview.show",
  "treasuryReports.budgetVsActual",
  "treasuryReports.position",
  "treasuryReports.realVsForecast",
  "treasuryReports.unreconciledAging",
  "treasuryScenarios.create",
  "treasuryScenarios.delete",
  "treasuryScenarios.list",
  "treasuryScenarios.show",
  "treasuryScenarios.update",
  "treasuryScheduledItems.create",
  "treasuryScheduledItems.delete",
  "treasuryScheduledItems.list",
  "treasuryScheduledItems.show",
  "treasuryScheduledItems.update",
];

/** Escrituras con `Idempotency-Key` obligatoria en el contrato (ningún PATCH de banca la exige). */
const BANKING_KEYED = [
  "bank_accounts.archive",
  "bank_connections.revoke",
  "bank_detection_findings.confirm",
  "bank_loans.archive",
  "bank_loans.early_repayment",
  "bank_loans.schedule_preview",
  "bank_payments.approve",
  "bank_payments.create",
  "bank_reconciliation_batches.create",
  "bank_rules.delete",
  "bank_statements.delete",
  "bank_statements.import_confirm",
  "bank_statements.import_preview",
  "bank_transaction_attachments.delete",
  "bank_transaction_attachments.upload",
  "bank_transactions.create_expense",
  "bank_transactions.delete_manual",
  "bank_transactions.export",
  "bank_transactions.reconcile",
  "bank_transactions.suggest_categories",
  "bank_transactions.unreconcile",
  "sepa_batches.cancel",
  "sepa_batches.close",
  "sepa_batches.issue",
  "sepa_batches.mark_sent",
  "sepa_batches.status_report",
  "sepa_mandates.revoke",
  "sepa_mandates.signature_link_regenerate",
  "sepa_mandates.signature_link_revoke",
  "sepa_mandates.signature_link_send",
  "treasury_alert_rules.delete",
  "treasury_budgets.delete",
  "treasury_scenarios.delete",
  "treasury_scheduled_items.delete",
];

/** Listados con cursor. */
const BANKING_PAGINATED = [
  "bankAccounts.list",
  "bankConnections.list",
  "bankDetectionFindings.list",
  "bankInternalTransfers.list",
  "bankLoans.installments.list",
  "bankLoans.list",
  "bankPayments.list",
  "bankRuleProposals.list",
  "bankRules.list",
  "bankSettlementGroups.list",
  "bankStatements.list",
  "bankTransactions.list",
  "collectionAccountAssignments.list",
  "sepaBatches.list",
  "sepaMandates.list",
  "taxReportPayments.list",
  "treasuryAlertRules.list",
  "treasuryBudgets.list",
  "treasuryDetectedRecurrences.list",
  "treasuryScenarios.list",
  "treasuryScheduledItems.list",
];

/** Listados que el contrato no pagina: se devuelven enteros. */
const BANKING_UNPAGINATED_LISTS = [
  "bankConnectionAccounts.list",
  "bankInstitutions.list",
  "bankTransactionAttachments.list",
  "sepaCreditorIdentifiers.list",
];

const BANKING_DOWNLOADS = [
  "bank_transaction_attachments.download",
  "bank_transactions.export",
  "sepa_batches.download_file",
  "sepa_mandates.pdf",
];

/** Subidas; ninguna ofrece además un cuerpo JSON. */
const BANKING_UPLOADS = [
  "bank_loans.create",
  "bank_loans.schedule_preview",
  "bank_statements.import_confirm",
  "bank_statements.import_preview",
  "bank_transaction_attachments.upload",
  "sepa_batches.status_report",
];

const BANKING_OPERATIONS = OPERATIONS.filter((op) => BANKING_GROUPS.includes(op.namespace[0]!));

/** Lo que `contractOperations` no lee y estas pruebas necesitan. */
const BANKING_DETAILS = new Map(
  Object.values(SPEC.paths).flatMap((item) =>
    Object.values(item).map((operation) => {
      const parameters = (operation.parameters ?? []) as Array<{ name: string; in: string; required?: boolean }>;
      const successes = Object.entries(operation.responses ?? {}).filter(([status]) => status.startsWith("2"));
      return [
        operation.operationId,
        {
          hasBody: operation.requestBody !== undefined,
          hasQuery: parameters.some((p) => p.in === "query"),
          requestTypes: Object.keys(operation.requestBody?.content ?? {}),
          responseTypes: successes.flatMap(([, response]) => Object.keys(response.content ?? {})),
          requiresKey: parameters.some(
            (p) => p.in === "header" && p.name.toLowerCase() === "idempotency-key" && p.required === true,
          ),
        },
      ] as const;
    }),
  ),
);

const details = (op: ContractOperation) => BANKING_DETAILS.get(op.operationId)!;
const shortId = (op: ContractOperation) => op.operationId.replace("public-api.v1.", "");
const isMultipartUpload = (op: ContractOperation) =>
  details(op).requestTypes.some((type) => type.includes("multipart"));

/** Respuestas que llegan como fichero. Local a banca: no cambia el `isBinary` que comparte el ERP. */
const answersWithBytes = (type: string) => /pdf|xml|zip|csv|spreadsheetml|octet-stream|^image\//.test(type);

/** Argumentos tras los parámetros de ruta: cuerpo, `FormData` o consulta, y las opciones si se pasan. */
function bankingArgs(op: ContractOperation, options?: Record<string, unknown>): unknown[] {
  const { hasBody, hasQuery } = details(op);
  const slot: unknown[] = isMultipartUpload(op) ? [new FormData()] : hasBody ? [{}] : hasQuery ? [undefined] : [];
  return options === undefined ? slot : [...slot, options];
}

/** Registra todo lo que sale del SDK y responde con `respond`. */
function captureRequests(respond: () => Response): Array<{ method: string; pathname: string; contentType: string | null; key: string | null }> {
  const seen: Array<{ method: string; pathname: string; contentType: string | null; key: string | null }> = [];
  server.use(
    http.all(`${BASE_URL}/*`, ({ request }) => {
      seen.push({
        method: request.method,
        pathname: new URL(request.url).pathname,
        contentType: request.headers.get("content-type"),
        key: request.headers.get("idempotency-key"),
      });
      return respond();
    }),
  );
  return seen;
}

const bytesResponse = (contentType: string) =>
  HttpResponse.arrayBuffer(new Uint8Array([1, 2, 3]).buffer as ArrayBuffer, {
    headers: { "Content-Type": contentType },
  });

function answerFor(op: ContractOperation): Response {
  const fileType = details(op).responseTypes.find(answersWithBytes);
  if (fileType !== undefined) return bytesResponse(fileType);
  return HttpResponse.json(op.cursorParam ? { data: [], has_more: false, next_cursor: null } : { data: {} });
}

describe("superficie de banca y tesorería", () => {
  it("publica exactamente estos métodos", () => {
    expect(BANKING_OPERATIONS.map((op) => op.methodPath).sort()).toEqual(BANKING_METHODS);
    const published = publicMethodPaths();
    expect(BANKING_METHODS.filter((method) => !published.has(method))).toEqual([]);
  });

  it("cada familia es un recurso y ninguna pisa un miembro propio del cliente", () => {
    const own = Object.entries(testClient())
      .filter(([, value]) => !(value instanceof BaseResource))
      .map(([name]) => name);
    expect(own.length).toBeGreaterThan(0);
    for (const group of BANKING_GROUPS) {
      expect(resolveNamespace([group]), group).toBeInstanceOf(BaseResource);
      expect(own, group).not.toContain(group);
    }
    expect(resolveNamespace(["bankLoans", "installments"]), "bankLoans.installments").toBeInstanceOf(BaseResource);
  });

  it("cada operación envía el verbo y la ruta del contrato, con su cuerpo y su tipo de respuesta", async () => {
    const wrong: string[] = [];
    for (const op of BANKING_OPERATIONS) {
      const seen = captureRequests(() => answerFor(op));
      const result = (await invoke(op, bankingArgs(op))) as { body?: unknown; contentType?: unknown } | undefined;
      const sent = seen[0];
      const expectedPath = new URL(`${BASE_URL}${concretePath(op)}`).pathname;
      if (seen.length !== 1 || sent?.method !== op.method || sent.pathname !== expectedPath) {
        wrong.push(`${op.operationId}: ${sent?.method} ${sent?.pathname}`);
      }
      if (isMultipartUpload(op) !== (sent?.contentType?.startsWith("multipart/form-data") ?? false)) {
        wrong.push(`${op.operationId}: Content-Type ${String(sent?.contentType)}`);
      }
      const fileType = details(op).responseTypes.find(answersWithBytes);
      const gotBytes = result?.body instanceof ArrayBuffer;
      if (gotBytes !== (fileType !== undefined) || (gotBytes && result?.contentType !== fileType)) {
        wrong.push(`${op.operationId}: respuesta ${String(result?.contentType)}`);
      }
      server.resetHandlers();
    }
    expect(wrong).toEqual([]);
  });

  it("las que exigen Idempotency-Key son exactamente estas", () => {
    expect(BANKING_OPERATIONS.filter((op) => details(op).requiresKey).map(shortId).sort()).toEqual(BANKING_KEYED);
    expect(BANKING_KEYED).toEqual(
      expect.arrayContaining([
        "bank_payments.approve",
        "bank_payments.create",
        "bank_transactions.reconcile",
        "bank_transactions.unreconcile",
        "sepa_batches.issue",
      ]),
    );
  });

  it("cada una la envía sola, y una clave manual la sustituye", async () => {
    const wrong: string[] = [];
    for (const op of BANKING_OPERATIONS.filter((candidate) => details(candidate).requiresKey)) {
      const seen = captureRequests(() => answerFor(op));
      await invoke(op, bankingArgs(op));
      await invoke(op, bankingArgs(op, { idempotencyKey: "idem_manual" }));
      const [automatic, manual] = seen.map((request) => request.key);
      if (typeof automatic !== "string" || automatic === "idem_manual" || manual !== "idem_manual") {
        wrong.push(`${shortId(op)}: ${JSON.stringify([automatic, manual])}`);
      }
      server.resetHandlers();
    }
    expect(wrong).toEqual([]);
  });

  it("ninguna lectura envía Idempotency-Key", async () => {
    const reads = BANKING_OPERATIONS.filter((op) => op.method === "GET");
    expect(reads.length).toBeGreaterThan(0);
    const withKey: string[] = [];
    for (const op of reads) {
      const seen = captureRequests(() => answerFor(op));
      await invoke(op, bankingArgs(op));
      if (seen.length !== 1 || seen[0]!.key !== null) withKey.push(shortId(op));
      server.resetHandlers();
    }
    expect(withKey).toEqual([]);
  });

  it("las descargas del contrato son estas cuatro", () => {
    const downloads = BANKING_OPERATIONS.filter((op) => details(op).responseTypes.some(answersWithBytes));
    expect(downloads.map(shortId).sort()).toEqual(BANKING_DOWNLOADS);
  });

  it("devuelven los bytes con el tipo de contenido del servidor", async () => {
    const wrong: string[] = [];
    for (const op of BANKING_OPERATIONS.filter((candidate) => BANKING_DOWNLOADS.includes(shortId(candidate)))) {
      for (const type of details(op).responseTypes) {
        captureRequests(() => bytesResponse(type));
        const result = (await invoke(op, bankingArgs(op))) as { body?: ArrayBuffer; contentType?: string };
        const bytes = result.body instanceof ArrayBuffer ? [...new Uint8Array(result.body)] : [];
        if (result.contentType !== type || bytes.join() !== "1,2,3") wrong.push(`${shortId(op)}: ${type}`);
        server.resetHandlers();
      }
    }
    expect(wrong).toEqual([]);
  });

  it("las subidas del contrato son estas seis y solo admiten multipart", () => {
    const uploads = BANKING_OPERATIONS.filter(isMultipartUpload);
    expect(uploads.map(shortId).sort()).toEqual(BANKING_UPLOADS);
    for (const op of uploads) expect(details(op).requestTypes, shortId(op)).toEqual(["multipart/form-data"]);
  });

  it("entregan el FormData entero, con su frontera y sin JSON", async () => {
    for (const op of BANKING_OPERATIONS.filter(isMultipartUpload)) {
      let contentType: string | null = null;
      let received = new FormData();
      server.use(
        http.all(`${BASE_URL}/*`, async ({ request }) => {
          contentType = request.headers.get("content-type");
          received = await request.formData();
          return HttpResponse.json({ data: {} });
        }),
      );
      const form = new FormData();
      form.append("file", new Blob(["a;b\n1;2\n"], { type: "text/csv" }), "upload.csv");
      form.append("note", "valor");
      await invoke(op, [form]);
      expect(contentType, shortId(op)).toMatch(/^multipart\/form-data; boundary=/);
      expect(received.get("note"), shortId(op)).toBe("valor");
      expect((received.get("file") as File).name, shortId(op)).toBe("upload.csv");
      server.resetHandlers();
    }
  });

  it("los listados con cursor son estos", () => {
    const paginated = BANKING_OPERATIONS.filter((op) => op.cursorParam !== null);
    expect(paginated.map((op) => op.methodPath).sort()).toEqual(BANKING_PAGINATED);
    expect([...new Set(paginated.map((op) => op.cursorParam))]).toEqual(["starting_after"]);
  });

  it("avanzan por starting_after hasta agotar las dos páginas", async () => {
    const wrong: string[] = [];
    for (const op of BANKING_OPERATIONS.filter((candidate) => candidate.cursorParam !== null)) {
      const cursors: Array<string | null> = [];
      server.use(
        http.all(`${BASE_URL}/*`, ({ request }) => {
          const cursor = new URL(request.url).searchParams.get(op.cursorParam!);
          cursors.push(cursor);
          return HttpResponse.json(
            cursor === null
              ? { data: [{ id: "a" }], has_more: true, next_cursor: "cur_2" }
              : { data: [{ id: "b" }], has_more: false, next_cursor: null },
          );
        }),
      );
      const page = (await invoke(op)) as Page<{ id: string }>;
      const all = page instanceof Page ? await page.toArray() : [];
      if (all.length !== 2 || cursors.length !== 2 || cursors[1] !== "cur_2") {
        wrong.push(`${op.methodPath}: ${JSON.stringify(cursors)}`);
      }
      server.resetHandlers();
    }
    expect(wrong).toEqual([]);
  });

  it("los demás listados se devuelven enteros", async () => {
    const plain = BANKING_OPERATIONS.filter((op) => op.action === "list" && op.cursorParam === null);
    expect(plain.map((op) => op.methodPath).sort()).toEqual(BANKING_UNPAGINATED_LISTS);
    for (const op of plain) {
      const seen = captureRequests(() => answerFor(op));
      expect(await invoke(op), op.methodPath).not.toBeInstanceOf(Page);
      expect(seen, op.methodPath).toHaveLength(1);
      server.resetHandlers();
    }
  });
});

// ---------------------------------------------------------------------------
// CRM
// ---------------------------------------------------------------------------

// Escritas a mano, como las de banca. Aquí además fijan los nombres públicos:
// una vez publicados no se pueden cambiar.

const CRM_METHODS = [
  "automations.stats.show",
  "contacts.lead.assign",
  "contacts.lead.bulkUpdate",
  "contacts.lead.changeStage",
  "contacts.lead.disqualify",
  "contacts.lead.export",
  "contacts.lead.history",
  "contacts.lead.previewErasure",
  "contacts.lead.qualify",
  "contacts.lead.recordConsent",
  "contacts.lead.reopen",
  "contacts.lead.show",
  "contacts.lead.stats",
  "contacts.lead.update",
  "crm.accessContext.show",
  "crm.accessPolicies.list",
  "crm.accessPolicies.set",
  "crm.activities.attachments.delete",
  "crm.activities.attachments.show",
  "crm.activities.attachments.upload",
  "crm.activities.comments.create",
  "crm.activities.create",
  "crm.activities.createResult",
  "crm.activities.list",
  "crm.activities.logEmail",
  "crm.activities.responseSla",
  "crm.activities.show",
  "crm.activities.stats",
  "crm.activities.transition",
  "crm.activities.update",
  "crm.captureForms.list",
  "crm.captureForms.metrics",
  "crm.captureForms.metricsSummary",
  "crm.captureForms.prepareSave",
  "crm.captureForms.publish",
  "crm.captureForms.reauthorize",
  "crm.captureForms.rotateAccess",
  "crm.captureForms.save",
  "crm.captureForms.saveResult",
  "crm.captureForms.show",
  "crm.captureSubmissions.list",
  "crm.captureSubmissions.replay",
  "crm.captureSubmissions.show",
  "crm.captureSubmissions.submit",
  "crm.configuration.enableContactLifecycle",
  "crm.configuration.fieldDefinitions.archive",
  "crm.configuration.fieldDefinitions.save",
  "crm.configuration.fieldOptions.save",
  "crm.configuration.list",
  "crm.configuration.options",
  "crm.configuration.values.export",
  "crm.configuration.values.preview",
  "crm.configuration.values.show",
  "crm.configuration.values.update",
  "crm.contactPeople.archive",
  "crm.contactPeople.create",
  "crm.contactPeople.duplicates",
  "crm.contactPeople.interactions",
  "crm.contactPeople.list",
  "crm.contactPeople.merge",
  "crm.contactPeople.options",
  "crm.contactPeople.previewMerge",
  "crm.contactPeople.previewNormalization",
  "crm.contactPeople.setRelationships",
  "crm.contactPeople.show",
  "crm.contactPeople.update",
  "crm.credentialContext.show",
  "crm.documents.archive",
  "crm.documents.download",
  "crm.documents.invoiceConversion",
  "crm.documents.link",
  "crm.documents.list",
  "crm.documents.rename",
  "crm.documents.restore",
  "crm.documents.restoreResult",
  "crm.documents.revokeShare",
  "crm.documents.share",
  "crm.documents.show",
  "crm.documents.upload",
  "crm.documents.uploadVersion",
  "crm.exports.download",
  "crm.exports.request",
  "crm.exports.show",
  "crm.forecast.series",
  "crm.forecast.show",
  "crm.imports.apply",
  "crm.imports.applyResult",
  "crm.imports.preview",
  "crm.imports.recoveryPreview",
  "crm.imports.show",
  "crm.insights.exports.create",
  "crm.insights.exports.download",
  "crm.insights.exports.show",
  "crm.insights.funnel",
  "crm.insights.stageFlow",
  "crm.insights.stalledOpportunities",
  "crm.makeWebhooks.attach",
  "crm.makeWebhooks.deliveries.show",
  "crm.makeWebhooks.detach",
  "crm.makeWebhooks.prepare",
  "crm.opportunities.bulkUpdate",
  "crm.opportunities.close",
  "crm.opportunities.create",
  "crm.opportunities.createResult",
  "crm.opportunities.documents.candidates",
  "crm.opportunities.documents.link",
  "crm.opportunities.documents.list",
  "crm.opportunities.documents.unlink",
  "crm.opportunities.export",
  "crm.opportunities.financialSummary",
  "crm.opportunities.health",
  "crm.opportunities.lines.create",
  "crm.opportunities.lines.createResult",
  "crm.opportunities.lines.delete",
  "crm.opportunities.lines.deleteResult",
  "crm.opportunities.lines.replace",
  "crm.opportunities.lines.replaceResult",
  "crm.opportunities.lines.totals",
  "crm.opportunities.lines.update",
  "crm.opportunities.lines.updateResult",
  "crm.opportunities.list",
  "crm.opportunities.move",
  "crm.opportunities.moveResult",
  "crm.opportunities.quotes.convertToInvoice",
  "crm.opportunities.quotes.create",
  "crm.opportunities.quotes.preview",
  "crm.opportunities.reopen",
  "crm.opportunities.setParticipants",
  "crm.opportunities.show",
  "crm.opportunities.timeline",
  "crm.opportunities.trend",
  "crm.opportunities.update",
  "crm.pipelines.archive",
  "crm.pipelines.create",
  "crm.pipelines.list",
  "crm.pipelines.lossReasons.save",
  "crm.pipelines.previewArchive",
  "crm.pipelines.show",
  "crm.pipelines.stages.archive",
  "crm.pipelines.stages.reorder",
  "crm.pipelines.stages.save",
  "crm.pipelines.stages.saveHealthConfiguration",
  "crm.pipelines.update",
  "crm.salesGoals.archive",
  "crm.salesGoals.breakdown",
  "crm.salesGoals.create",
  "crm.salesGoals.drillThrough",
  "crm.salesGoals.list",
  "crm.salesGoals.progress",
  "crm.salesGoals.series",
  "crm.salesGoals.update",
  "crm.salesTeams.archive",
  "crm.salesTeams.create",
  "crm.salesTeams.list",
  "crm.salesTeams.members.set",
  "crm.salesTeams.show",
  "crm.salesTeams.update",
  "crm.savedViews.create",
  "crm.savedViews.createResult",
  "crm.savedViews.delete",
  "crm.savedViews.deleteResult",
  "crm.savedViews.exports.create",
  "crm.savedViews.exports.createResult",
  "crm.savedViews.exports.show",
  "crm.savedViews.list",
  "crm.savedViews.records",
  "crm.savedViews.show",
  "crm.savedViews.update",
  "crm.savedViews.updateResult",
  "crm.stagePlaybooks.create",
  "crm.stagePlaybooks.publish",
  "crm.stagePlaybooks.show",
  "crm.stagePlaybooks.update",
  "crm.taskLinks.availability",
  "crm.taskLinks.create",
  "crm.taskLinks.list",
  "crm.taskLinks.unlink",
  "crm.taskLinks.update",
];

/** Escrituras con `Idempotency-Key` obligatoria en el contrato. */
const CRM_KEYED_WRITES = [
  "contacts.lead.bulkUpdate",
  "crm.activities.attachments.upload",
  "crm.captureForms.rotateAccess",
  "crm.exports.request",
  "crm.insights.exports.create",
  "crm.opportunities.bulkUpdate",
  "crm.opportunities.quotes.convertToInvoice",
  "crm.savedViews.create",
  "crm.savedViews.delete",
  "crm.savedViews.exports.create",
  "crm.savedViews.update",
];

/** Consultas del resultado de una escritura: el contrato exige la clave de aquella. */
const CRM_KEYED_READS = [
  "crm.activities.createResult",
  "crm.documents.restoreResult",
  "crm.imports.applyResult",
  "crm.opportunities.createResult",
  "crm.opportunities.moveResult",
];

const CRM_DOWNLOADS = [
  "crm.documents.download",
  "crm.exports.download",
  "crm.imports.show",
  "crm.insights.exports.download",
];

const CRM_UPLOADS = [
  "crm.activities.attachments.upload",
  "crm.documents.upload",
  "crm.documents.uploadVersion",
];

/** Listados con cursor y dónde trae cada uno sus elementos (`null`: en `data`, como el resto del SDK). */
const CRM_PAGINATED: Record<string, string | null> = {
  "contacts.lead.history": "data",
  "crm.accessPolicies.list": "items",
  "crm.activities.list": "items",
  "crm.captureForms.list": null,
  "crm.captureSubmissions.list": null,
  "crm.configuration.list": null,
  "crm.configuration.options": null,
  "crm.insights.stalledOpportunities": "items",
  "crm.opportunities.documents.candidates": "items",
  "crm.opportunities.documents.list": "items",
  "crm.opportunities.list": "items",
  "crm.opportunities.timeline": "items",
  "crm.pipelines.list": "items",
  "crm.salesGoals.drillThrough": "items",
  "crm.salesGoals.list": "items",
  "crm.salesTeams.list": "items",
  "crm.savedViews.list": "items",
  "crm.savedViews.records": "subject_ids",
  "crm.taskLinks.list": "items",
};

const CRM_OPERATIONS = OPERATIONS.filter(
  (op) =>
    op.namespace[0] === "crm" ||
    op.methodPath.startsWith("contacts.lead.") ||
    op.methodPath.startsWith("automations.stats."),
);

// El tipo comodín del contrato es un fichero guardado de cualquier tipo.
const crmAnswersWithBytes = (type: string) => type === "*/*" || answersWithBytes(type);
const crmFileType = (op: ContractOperation) => details(op).responseTypes.find(crmAnswersWithBytes);

function crmAnswer(op: ContractOperation): Response {
  const fileType = crmFileType(op);
  if (fileType !== undefined) return bytesResponse(fileType === "*/*" ? "application/pdf" : fileType);
  const itemsKey = CRM_PAGINATED[op.methodPath];
  if (itemsKey === undefined) return HttpResponse.json({ data: {} });
  return HttpResponse.json(
    itemsKey === null ? { data: [], next_cursor: null } : { data: { [itemsKey]: [], next_cursor: null } },
  );
}

/** Sigue los `$ref` de un nodo del contrato. */
function resolveRef(node: unknown): { type?: string; properties?: Record<string, unknown> } {
  let current = node as { $ref?: string } | undefined;
  while (current?.$ref !== undefined) {
    current = current.$ref
      .replace("#/", "")
      .split("/")
      .reduce<unknown>((at, key) => (at as Record<string, unknown>)[key], SPEC) as { $ref?: string };
  }
  return (current ?? {}) as { type?: string; properties?: Record<string, unknown> };
}

/** Propiedades del objeto del contrato que lleva la página de un listado. */
function pageProperties(op: ContractOperation): Record<string, unknown> {
  const response = SPEC.paths[op.path]![op.method.toLowerCase()]!.responses!["200"]!;
  const schema = resolveRef((response.content!["application/json"] as { schema: unknown }).schema);
  const itemsKey = CRM_PAGINATED[op.methodPath];
  return (itemsKey === null ? schema : resolveRef(schema.properties!.data)).properties!;
}

describe("superficie del CRM", () => {
  it("publica exactamente estos métodos", () => {
    expect(CRM_OPERATIONS.map((op) => op.methodPath).sort()).toEqual(CRM_METHODS);
    const published = publicMethodPaths();
    expect(CRM_METHODS.filter((method) => !published.has(method))).toEqual([]);
  });

  it("cada operación del CRM tiene su nombre escrito en la tabla, y la tabla no guarda sobrantes", () => {
    const ids = Object.values(SPEC.paths)
      .flatMap((item) => Object.values(item))
      .filter((op) => op["x-speakeasy-group"]?.startsWith("crm"))
      .map((op) => op.operationId)
      .sort();
    expect(Object.keys(PUBLIC_NAMES).sort()).toEqual(ids);
  });

  it("todo cuelga de un solo recurso `crm`, salvo el rol lead y las estadísticas de automatizaciones", () => {
    expect(Object.keys(resourceTree()).filter((name) => /crm/i.test(name))).toEqual(["crm"]);
    expect(resolveNamespace(["contacts", "lead"])).toBeInstanceOf(BaseResource);
    expect(resolveNamespace(["automations", "stats"])).toBeInstanceOf(BaseResource);
  });

  it("cada operación envía el verbo y la ruta del contrato, con su cuerpo y su tipo de respuesta", async () => {
    const wrong: string[] = [];
    for (const op of CRM_OPERATIONS) {
      const seen = captureRequests(() => crmAnswer(op));
      const result = (await invoke(op, bankingArgs(op))) as { body?: unknown } | undefined;
      const sent = seen[0];
      const expectedPath = new URL(`${BASE_URL}${concretePath(op)}`).pathname;
      if (seen.length !== 1 || sent?.method !== op.method || sent.pathname !== expectedPath) {
        wrong.push(`${op.methodPath}: ${sent?.method} ${sent?.pathname}`);
      }
      if (isMultipartUpload(op) !== (sent?.contentType?.startsWith("multipart/form-data") ?? false)) {
        wrong.push(`${op.methodPath}: Content-Type ${String(sent?.contentType)}`);
      }
      if ((result?.body instanceof ArrayBuffer) !== (crmFileType(op) !== undefined)) {
        wrong.push(`${op.methodPath}: tipo de respuesta`);
      }
      server.resetHandlers();
    }
    expect(wrong).toEqual([]);
  });

  it("las que exigen Idempotency-Key son exactamente estas", () => {
    const keyed = CRM_OPERATIONS.filter((op) => details(op).requiresKey);
    const paths = (reads: boolean) =>
      keyed.filter((op) => (op.method === "GET") === reads).map((op) => op.methodPath).sort();
    expect(paths(false)).toEqual(CRM_KEYED_WRITES);
    expect(paths(true)).toEqual(CRM_KEYED_READS);
    const irreversible = CRM_OPERATIONS.filter((op) => op.irreversible).map((op) => op.methodPath);
    expect(irreversible.length).toBeGreaterThan(0);
    expect(CRM_KEYED_WRITES).toEqual(expect.arrayContaining(irreversible));
  });

  it("las escrituras la envían solas, y una clave manual la sustituye", async () => {
    const wrong: string[] = [];
    for (const op of CRM_OPERATIONS.filter((candidate) => CRM_KEYED_WRITES.includes(candidate.methodPath))) {
      const seen = captureRequests(() => crmAnswer(op));
      await invoke(op, bankingArgs(op));
      await invoke(op, bankingArgs(op, { idempotencyKey: "idem_manual" }));
      const [automatic, manual] = seen.map((request) => request.key);
      if (typeof automatic !== "string" || automatic === "idem_manual" || manual !== "idem_manual") {
        wrong.push(`${op.methodPath}: ${JSON.stringify([automatic, manual])}`);
      }
      server.resetHandlers();
    }
    expect(wrong).toEqual([]);
  });

  it("las lecturas no la inventan, y las consultas de un resultado envían la que se les pasa", async () => {
    const wrong: string[] = [];
    for (const op of CRM_OPERATIONS.filter((candidate) => candidate.method === "GET")) {
      const seen = captureRequests(() => crmAnswer(op));
      await invoke(op, bankingArgs(op));
      if (seen[0]?.key !== null) wrong.push(`${op.methodPath}: ${String(seen[0]?.key)}`);
      if (CRM_KEYED_READS.includes(op.methodPath)) {
        await invoke(op, bankingArgs(op, { idempotencyKey: "idem_original" }));
        if (seen[1]?.key !== "idem_original") wrong.push(`${op.methodPath}: ${String(seen[1]?.key)}`);
      }
      server.resetHandlers();
    }
    expect(wrong).toEqual([]);
  });

  it("las descargas son estas cuatro y devuelven los bytes con el tipo del servidor", async () => {
    const downloads = CRM_OPERATIONS.filter((op) => crmFileType(op) !== undefined);
    expect(downloads.map((op) => op.methodPath).sort()).toEqual(CRM_DOWNLOADS);
    const wrong: string[] = [];
    for (const op of downloads) {
      for (const declared of details(op).responseTypes.filter(crmAnswersWithBytes)) {
        const type = declared === "*/*" ? "image/png" : declared;
        captureRequests(() => bytesResponse(type));
        const result = (await invoke(op, bankingArgs(op))) as { body?: ArrayBuffer; contentType?: string };
        const bytes = result.body instanceof ArrayBuffer ? [...new Uint8Array(result.body)] : [];
        if (result.contentType !== type || bytes.join() !== "1,2,3") wrong.push(`${op.methodPath}: ${type}`);
        server.resetHandlers();
      }
    }
    expect(wrong).toEqual([]);
  });

  it("los filtros de objetivos de venta van como claves con corchetes, que es lo que lee la API", async () => {
    const seen: string[] = [];
    server.use(
      http.get(`${BASE_URL}/companies/c1/crm/sales-goals`, ({ request }) => {
        seen.push(decodeURIComponent(new URL(request.url).search));
        return HttpResponse.json({ data: { items: [], next_cursor: null } });
      }),
    );
    await testClient().crm.salesGoals.list("c1", { filters: { status: "all" } });
    expect(seen).toEqual(["?filters[status]=all"]);
  });

  it("crm.imports.show distingue el estado en JSON del informe en CSV", async () => {
    const sdk = testClient();
    captureRequests(() => HttpResponse.json({ data: { state: "completed" } }));
    const state = await sdk.crm.imports.show("c1", "r1");
    expect(state.kind === "json" && state.data.data.state).toBe("completed");
    server.resetHandlers();
    captureRequests(() => bytesResponse("text/csv; charset=UTF-8"));
    const report = await sdk.crm.imports.show("c1", "r1", { report_format: "csv", expected_version: 3 });
    expect(report.kind).toBe("binary");
  });

  it("las subidas son estas tres y entregan el FormData entero", async () => {
    const uploads = CRM_OPERATIONS.filter(isMultipartUpload);
    expect(uploads.map((op) => op.methodPath).sort()).toEqual(CRM_UPLOADS);
    for (const op of uploads) {
      expect(details(op).requestTypes, op.methodPath).toEqual(["multipart/form-data"]);
      let received = new FormData();
      server.use(
        http.all(`${BASE_URL}/*`, async ({ request }) => {
          received = await request.formData();
          return HttpResponse.json({ data: {} });
        }),
      );
      const form = new FormData();
      form.append("file", new Blob(["hola"], { type: "text/plain" }), "nota.txt");
      await invoke(op, [form]);
      expect((received.get("file") as File).name, op.methodPath).toBe("nota.txt");
      server.resetHandlers();
    }
  });

  it("los listados con cursor son estos, con sus elementos donde dice el contrato", () => {
    // `crm.imports.show` declara `cursor` para sus errores, pero es un solo recurso: no es un listado.
    const withCursor = CRM_OPERATIONS.filter((op) => op.cursorParam !== null);
    expect(withCursor.map((op) => op.methodPath).sort()).toEqual(
      [...Object.keys(CRM_PAGINATED), "crm.imports.show"].sort(),
    );
    expect([...new Set(withCursor.map((op) => op.cursorParam))]).toEqual(["cursor"]);
    for (const op of withCursor.filter((candidate) => candidate.methodPath in CRM_PAGINATED)) {
      const properties = pageProperties(op);
      expect(properties, op.methodPath).toHaveProperty("next_cursor");
      expect(resolveRef(properties[CRM_PAGINATED[op.methodPath] ?? "data"]).type, op.methodPath).toBe("array");
    }
  });

  it("cada listado avanza por cursor hasta agotar las dos páginas", async () => {
    const wrong: string[] = [];
    for (const op of CRM_OPERATIONS.filter((candidate) => candidate.methodPath in CRM_PAGINATED)) {
      const itemsKey = CRM_PAGINATED[op.methodPath]!;
      const declaresHasMore = "has_more" in pageProperties(op);
      const cursors: Array<string | null> = [];
      server.use(
        http.all(`${BASE_URL}/*`, ({ request }) => {
          const cursor = new URL(request.url).searchParams.get("cursor");
          cursors.push(cursor);
          const next = cursor === null ? "cur_2" : null;
          const page = {
            [itemsKey ?? "data"]: [{ id: cursor === null ? "a" : "b" }],
            next_cursor: next,
            ...(declaresHasMore ? { has_more: next !== null } : {}),
          };
          return HttpResponse.json(itemsKey === null ? page : { data: page });
        }),
      );
      const page = (await invoke(op)) as Page<{ id: string }>;
      const all = page instanceof Page ? await page.toArray() : [];
      if (all.map((item) => item.id).join() !== "a,b" || cursors.join() !== ",cur_2") {
        wrong.push(`${op.methodPath}: ${JSON.stringify(cursors)}`);
      }
      server.resetHandlers();
    }
    expect(wrong).toEqual([]);
  });

  it("assignContactRole y contacts.stats siguen aceptando las opciones donde iban", async () => {
    const sent: Array<{ search: string; body: string; key: string | null }> = [];
    server.use(
      http.all(`${BASE_URL}/*`, async ({ request }) => {
        sent.push({
          search: new URL(request.url).search,
          body: await request.text(),
          key: request.headers.get("idempotency-key"),
        });
        return HttpResponse.json({ data: {} });
      }),
    );
    const sdk = testClient();
    await sdk.contacts.assignContactRole("c1", "k1", "customer", { idempotencyKey: "idem_previa" });
    await sdk.contacts.assignContactRole("c1", "k1", "customer", { tax_id: "B00000000" });
    await sdk.contacts.stats("c1", { timeout: 5000 });
    await sdk.contacts.stats("c1", { lead_status: ["open"] });
    expect(sent[0]).toMatchObject({ body: "", key: "idem_previa" });
    expect(JSON.parse(sent[1]!.body)).toEqual({ tax_id: "B00000000" });
    expect(sent[2]!.search).toBe("");
    expect(sent[3]!.search).toBe("?lead_status%5B%5D=open");
  });
});
