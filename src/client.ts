import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Connection } from "./resources/connection.js";
import { Jobs } from "./resources/jobs.js";
import { Records } from "./resources/records.js";
import { Webhooks } from "./resources/webhooks.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * The HTTP API that powers the AgendaForge Zapier, Make.com, and n8n integrations, and any custom
 * server-to-server integration.
 *
 * Every request is authenticated with an organization API key (created in Settings > API Tokens;
 * keys begin with afk_live_ and are shown once). Keys carry named scopes chosen at creation:
 * public_api (this API, on by default), mcp:read and mcp:write (the AgendaForge MCP server for AI
 * clients), and tickets:import (ticket imports, never on by default). Every endpoint here requires
 * the public_api scope, except POST /api/v1/imports/tickets, which requires tickets:import;
 * requests with a key that lacks the required scope receive 403 FORBIDDEN.
 *
 * All requests and responses are JSON. Every error, 4xx and 5xx alike, is JSON of the shape {
 * "error": { "code": "...", "message": "..." } } with a machine-readable code and a human-readable
 * resolution hint. Unknown paths under /api/v1 return 404 NOT_FOUND with the list of valid
 * endpoints.
 *
 * Pagination: list endpoints (GET /contacts, GET /sessions, GET /sponsors) are cursor-based.
 * Request a page with ?limit= (1-100, default 25), then follow nextCursor via ?cursor= until
 * hasMore is false. Cursors are opaque continuation tokens; never construct one.
 *
 * Long-running work: POST /api/v1/imports/contacts answers 202 Accepted with a job id and a
 * statusUrl (also in the Location header); poll GET /api/v1/jobs/{id} until status reaches
 * completed or failed. For up to 100 items in one synchronous call, use POST /api/v1/contacts/batch
 * instead. POST /api/v1/imports/tickets finishes up to 100 tickets inside the request (200, job
 * already completed) and queues 101 to 1,000 tickets (202, poll the same way).
 *
 * Rate limits: 120 requests per minute per API key (fixed window), and 30 requests per minute per
 * IP for unauthenticated requests. Every response carries RateLimit-Limit, RateLimit-Remaining,
 * RateLimit-Reset (seconds until the window resets), and RateLimit-Policy headers so clients can
 * self-throttle; exceeding the window returns 429 RATE_LIMITED with a Retry-After header.
 *
 * Versioning and deprecation: the API is versioned in the URL path (/api/v1). Additive changes (new
 * endpoints, new optional fields, new webhook events) happen within a version and are never
 * breaking; breaking changes ship only as a new version path. If an endpoint or version is ever
 * deprecated it will be announced in the changelog at least 180 days before removal and signaled
 * with Deprecation and Sunset headers on affected responses. Nothing is deprecated today.
 *
 * Human-readable reference: https://agendaforge.app/docs/api. Developer portal:
 * https://agendaforge.app/developers. Site content for agents: https://agendaforge.app/llms.txt.
 */
export class AgendaforgeAppClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #connection?: Connection;
  #jobs?: Jobs;
  #records?: Records;
  #webhooks?: Webhooks;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AGENDAFORGE_APP_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AgendaforgeAppClient/1.0.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "1.0.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  /**
   * Validate a key and identify the organization it is scoped to.
   */
  get connection(): Connection {
    return (this.#connection ??= new Connection(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Async work: 202 Accepted imports and the pollable job resource.
   */
  get jobs(): Jobs {
    return (this.#jobs ??= new Jobs(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Cursor-paginated lists, create actions, and batch create for contacts, sessions, and sponsors.
   */
  get records(): Records {
    return (this.#records ??= new Records(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * REST Hook subscriptions for trigger events, plus sample records for field mapping.
   */
  get webhooks(): Webhooks {
    return (this.#webhooks ??= new Webhooks(this.#rawClient, this.#servers, this.#auth));
  }
}
