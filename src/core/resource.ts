import type { HttpClient, BinaryOrJsonResponse, BinaryResponse, HttpMethod, ResponseMeta } from "./http-client.js";
import { type CursorParam, fetchPage, Page } from "./pagination.js";

/**
 * Options accepted by every resource method: per-request overrides that flow
 * down to the `HttpClient`.
 */
export interface RequestConfig {
  /** Override the auto-generated `Idempotency-Key` for this request. */
  idempotencyKey?: string;
  /** Per-request timeout (ms). */
  timeout?: number;
  /** Per-request max retries. */
  maxRetries?: number;
  /** Extra headers for this request. */
  headers?: Record<string, string>;
  /** Never retry this request, whatever the client's `maxRetries` (the shared client is not changed). */
  noRetry?: boolean;
  /** Aborts the request without further attempts; it does not undo a mutation the server already accepted. */
  signal?: AbortSignal;
  /** `If-Match` value, verbatim: the `ETag` of the last read of the resource being changed. */
  ifMatch?: string;
  /** `If-None-Match` value, verbatim: the `ETag` of a copy already held, to get a `304`. */
  ifNoneMatch?: string;
  /** Receives status, headers, `etag`, `retryAfter` and `idempotentReplayed` of the response. */
  onResponse?: (meta: ResponseMeta) => void;
}

/**
 * Flattens nested query objects (`{ created: { gte: x } }`) into the bracketed
 * form the API expects (`created[gte]=x`). Top-level scalars and arrays pass
 * through. This lets resource methods accept ergonomic nested filter objects.
 */
export function flattenQuery(
  query: Record<string, unknown> | undefined,
): Record<string, unknown> | undefined {
  if (!query) {
    return undefined;
  }
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === null) {
      continue;
    }
    if (Array.isArray(value)) {
      out[key] = value;
    } else if (typeof value === "object") {
      for (const [subKey, subValue] of Object.entries(value as Record<string, unknown>)) {
        if (subValue !== undefined && subValue !== null) {
          out[`${key}[${subKey}]`] = subValue;
        }
      }
    } else {
      out[key] = value;
    }
  }
  return out;
}

/** Keys of `RequestConfig`: what tells a legacy `(…, config?)` call apart from a query-params object. */
const REQUEST_CONFIG_KEYS: ReadonlySet<string> = new Set(["idempotencyKey", "timeout", "maxRetries", "noRetry", "headers", "signal", "ifMatch", "ifNoneMatch", "onResponse"]);

/**
 * Splits the second and third arguments of an operation that shipped as
 * `(…, config?)` and later gained its first query parameter, so it is now
 * `(…, params?, config?)`. Without this, a call that already passed its
 * request options second would send them as query parameters and drop the
 * options.
 *
 * With a third argument the call is the new shape. With only a second one,
 * a non-empty object whose keys are all `RequestConfig` keys is the legacy
 * `config`; anything else is `params`.
 */
export function splitQueryAndConfig(
  paramsOrConfig: Record<string, unknown> | RequestConfig | undefined,
  config: RequestConfig | undefined,
): { params: Record<string, unknown> | undefined; config: RequestConfig | undefined } {
  if (config === undefined && paramsOrConfig !== undefined) {
    const keys = Object.keys(paramsOrConfig);
    if (keys.length > 0 && keys.every((key) => REQUEST_CONFIG_KEYS.has(key))) {
      return { params: undefined, config: paramsOrConfig as RequestConfig };
    }
  }
  return { params: paramsOrConfig as Record<string, unknown> | undefined, config };
}

/** Per-operation decisions the generator takes from the spec, not from the caller. */
export interface SendOptions {
  /** The spec requires `Idempotency-Key` on this non-`POST` mutation. */
  idempotent?: boolean;
  /** The operation must never be retried automatically (a third party is reached). */
  noRetry?: boolean;
}

/** Only the flags that are set, so a caller's `config` is never overwritten by `undefined`. */
function sendOptions(opts: SendOptions | undefined): SendOptions {
  const out: SendOptions = {};
  if (opts?.idempotent !== undefined) out.idempotent = opts.idempotent;
  if (opts?.noRetry) out.noRetry = true;
  return out;
}

/** Base class shared by every resource namespace. */
export abstract class BaseResource {
  protected readonly client: HttpClient;

  constructor(client: HttpClient) {
    this.client = client;
  }

  /**
   * Interpolates `{name}` path params into a path template, each value
   * percent-encoded into ONE segment. An empty value, `.` and `..` are refused:
   * percent-encoding leaves dots as they are and the URL parser resolves them.
   */
  protected buildPath(template: string, params: Record<string, string | number>): string {
    return template.replace(/\{([^}]+)\}/g, (_match, key: string) => {
      const value = params[key];
      const segment = value === undefined || value === null ? "" : String(value);
      if (segment === "") {
        throw new TypeError(`Factuarea: missing path parameter \`${key}\` for ${template}.`);
      }
      if (segment === "." || segment === "..") {
        throw new TypeError(`Factuarea: path parameter \`${key}\` for ${template} cannot be "." or "..".`);
      }
      return encodeURIComponent(segment);
    });
  }

  protected async _get<T>(
    path: string,
    query?: Record<string, unknown>,
    config?: RequestConfig,
  ): Promise<T> {
    const response = await this.client.request<T>({
      method: "GET",
      path,
      query: flattenQuery(query),
      ...config,
    });
    return response.data;
  }

  protected async _send<T>(
    method: HttpMethod,
    path: string,
    body?: unknown,
    config?: RequestConfig,
    opts?: SendOptions,
  ): Promise<T> {
    const response = await this.client.request<T>({
      method,
      path,
      body,
      ...config,
      ...sendOptions(opts),
    });
    return response.data;
  }

  protected async _delete<T>(
    path: string,
    query?: Record<string, unknown>,
    config?: RequestConfig,
    opts?: SendOptions,
  ): Promise<T> {
    const response = await this.client.request<T>({
      method: "DELETE",
      path,
      query: flattenQuery(query),
      ...config,
      ...sendOptions(opts),
    });
    return response.data;
  }

  protected async _sendForm<T>(
    path: string,
    formData: FormData,
    config?: RequestConfig,
    opts?: SendOptions,
  ): Promise<T> {
    const response = await this.client.request<T>({
      method: "POST",
      path,
      formData,
      ...config,
      ...sendOptions(opts),
    });
    return response.data;
  }

  protected async _paginate<T>(
    path: string,
    query: Record<string, unknown> | undefined,
    cursorParam: CursorParam,
    config?: RequestConfig,
  ): Promise<Page<T>> {
    return fetchPage<T>(this.client, path, flattenQuery(query), cursorParam, config);
  }

  protected async _binary(
    path: string,
    method: HttpMethod = "GET",
    query?: Record<string, unknown>,
    body?: unknown,
    config?: RequestConfig,
  ): Promise<BinaryResponse> {
    return this.client.requestBinary({
      method,
      path,
      query: flattenQuery(query),
      body,
      ...config,
    });
  }

  protected async _binaryOrJson<T>(
    path: string,
    method: HttpMethod = "GET",
    query?: Record<string, unknown>,
    body?: unknown,
    config?: RequestConfig,
  ): Promise<BinaryOrJsonResponse<T>> {
    return this.client.requestBinaryOrJson<T>({
      method,
      path,
      query: flattenQuery(query),
      body,
      ...config,
    });
  }
}
