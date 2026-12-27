import type { HttpClient, RequestOptions } from "./http-client.js";
import type { RequestConfig } from "./resource.js";

/** The cursor-paginated envelope of the v1 listings. */
export interface PaginatedList<T> {
  data: T[];
  has_more: boolean;
  next_cursor: string | null;
}

/**
 * Which query parameter carries the forward cursor for a listing.
 *
 * Most v1 listings use `starting_after`; a few (overdue/pending purchase
 * invoices, CRM) use `cursor`. Both return `{ data, has_more, next_cursor }`,
 * except the CRM listings that nest the page inside `data`.
 */
export type CursorParam = "starting_after" | "cursor";

/**
 * A single page of results plus helpers to walk the rest of the collection.
 *
 * `Page` is itself an async-iterable: `for await (const item of page)` yields
 * every element across all following pages transparently. For page-by-page
 * control, use `.data`, `.hasMore` and `.getNextPage()`.
 *
 * `B` is the shape of the response body, typed by the listings that publish
 * something next to their items.
 */
export class Page<T, B = Record<string, unknown>> implements AsyncIterable<T> {
  /** Items on this page. */
  readonly data: T[];
  /** Whether another page exists after this one. */
  readonly hasMore: boolean;
  /** Opaque cursor for the next page, or `null`. */
  readonly nextCursor: string | null;
  /** Request id of the response that produced this page. */
  readonly requestId: string | null;
  /**
   * The whole response body of this page, for what a listing publishes next to
   * its items (`meta`, `summary`, `highlights`, `counts`…). Every page has its
   * own.
   */
  readonly body: B;

  readonly #client: HttpClient;
  readonly #baseOptions: RequestOptions;
  readonly #cursorParam: CursorParam;
  readonly #itemsKey: string | undefined;

  /**
   * `itemsKey` is for the listings that nest the page inside `data`
   * (`{ data: { items, next_cursor } }`): it names the array of items there.
   */
  constructor(
    client: HttpClient,
    baseOptions: RequestOptions,
    cursorParam: CursorParam,
    payload: PaginatedList<T>,
    requestId: string | null,
    itemsKey?: string,
  ) {
    this.#client = client;
    this.#baseOptions = baseOptions;
    this.#cursorParam = cursorParam;
    this.#itemsKey = itemsKey;
    const list = itemsKey === undefined ? payload : nestedList<T>(payload, itemsKey);
    this.data = list.data ?? [];
    this.nextCursor = list.next_cursor ?? null;
    // Some listings publish no `has_more`: they end when `next_cursor` is `null`.
    this.hasMore = list.has_more ?? this.nextCursor !== null;
    this.requestId = requestId;
    this.body = payload as unknown as B;
  }

  /** Fetches the next page, or `null` if there are no more pages. */
  async getNextPage(): Promise<Page<T, B> | null> {
    if (!this.hasMore || this.nextCursor === null) {
      return null;
    }
    const options: RequestOptions = {
      ...this.#baseOptions,
      query: {
        ...this.#baseOptions.query,
        [this.#cursorParam]: this.nextCursor,
      },
    };
    const response = await this.#client.request<PaginatedList<T>>(options);
    return new Page<T, B>(this.#client, options, this.#cursorParam, response.data, response.requestId, this.#itemsKey);
  }

  /** Async iterator over every element across all pages. */
  async *[Symbol.asyncIterator](): AsyncIterator<T> {
    let current: Page<T, B> | null = this;
    while (current !== null) {
      for (const item of current.data) {
        yield item;
      }
      current = await current.getNextPage();
    }
  }

  /** Collects every element across all pages into a single array. */
  async toArray(): Promise<T[]> {
    const all: T[] = [];
    for await (const item of this) {
      all.push(item);
    }
    return all;
  }
}

/** The page a `{ data: { <itemsKey>, next_cursor, has_more? } }` body carries. */
function nestedList<T>(payload: unknown, itemsKey: string): Partial<PaginatedList<T>> {
  const page = (payload as { data?: Record<string, unknown> }).data;
  return {
    data: page?.[itemsKey] as T[] | undefined,
    next_cursor: page?.next_cursor as string | null | undefined,
    has_more: page?.has_more as boolean | undefined,
  };
}

/**
 * Fetches the first page of a listing and wraps it in an auto-paginating
 * `Page`. Used by resource list methods.
 */
export async function fetchPage<T, B = Record<string, unknown>>(
  client: HttpClient,
  path: string,
  query: Record<string, unknown> | undefined,
  cursorParam: CursorParam = "starting_after",
  config?: RequestConfig,
  itemsKey?: string,
): Promise<Page<T, B>> {
  const options: RequestOptions = { method: "GET", path, query, ...config };
  const response = await client.request<PaginatedList<T>>(options);
  return new Page<T, B>(client, options, cursorParam, response.data, response.requestId, itemsKey);
}
