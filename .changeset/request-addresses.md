---
"@factuarea/sdk": patch
---

How the SDK writes the address of each request. Same pinned contract, same default `Factuarea-Version` and no signature changes.

- **Identifiers fill one path segment.** `""`, `"."` and `".."` are not accepted as path parameters, and `client.http.request` and `transport.request` do not accept `.` or `..` segments in `path` either: the call rejects with a `TypeError` and nothing is sent. Any other value is percent-encoded as before, so pass it without encoding it first.
- **`baseUrl` must be `https://`.** `http://` is accepted for `localhost` and loopback addresses only. `new Factuarea()` and `new FactuareaStorefront()` throw a `TypeError` for any other address.
- **Webhook verification needs a signing secret** that is not empty or blank. A `toleranceSeconds` that is not a number means the default of 300 seconds; `0` still skips the timestamp check.
- **The resource generator treats the OpenAPI document as data:** its text is escaped where it is copied into the code, and a group, operation or parameter name that cannot be written as code stops the generation.
