import type { SecretProvider } from "./core/auth/credentials.js";
import type { CoreClientOptions } from "./core/client-options.js";

export type ClientOptions = SdkClientOptions & CoreClientOptions;

type SdkClientOptions = ServerOptions & {
  /**
   * Organization API key sent as "Authorization: Bearer afk_live_...". Keys are created in Settings
   * > API Tokens with named scopes (see x-api-key-scopes): public_api grants this REST API;
   * mcp:read and mcp:write grant the AgendaForge MCP server; tickets:import grants ticket imports.
   * Every endpoint here requires the public_api scope except POST /api/v1/imports/tickets, which
   * requires tickets:import.
   *
   * @remarks
   * Unset, it is read from `AGENDAFORGE_APP_BEARER_API_KEY`.
   */
  readonly bearerApiKey?: SecretProvider | undefined;
  /**
   * The same afk_live_ organization API key sent as an X-API-Key header instead of a Bearer token.
   * Identical scope semantics to bearerApiKey.
   *
   * @remarks
   * Unset, it is read from `AGENDAFORGE_APP_HEADER_API_KEY`.
   */
  readonly headerApiKey?: SecretProvider | undefined;
};

type ServerOptions = {
  /** Production */
  readonly serverOptions?: {
    baseUrl?: string;
  };
};
