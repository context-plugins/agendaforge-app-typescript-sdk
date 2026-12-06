import type { ClientOptions } from "./client-options.js";
import type { AuthScheme } from "./core/api-request.js";
import { apiKeyHeaderAuth, bearerAuth } from "./core/auth/schemes.js";
import { environmentVariable } from "./core/runtime-environment.js";

export type AuthSchemes = {
  readonly bearerApiKey: AuthScheme;
  readonly headerApiKey: AuthScheme;
};

export function buildAuthSchemes(options: ClientOptions): AuthSchemes {
  return {
    bearerApiKey: bearerAuth(
      "bearerApiKey",
      options.bearerApiKey ?? environmentVariable("AGENDAFORGE_APP_BEARER_API_KEY"),
    ),
    headerApiKey: apiKeyHeaderAuth("headerApiKey", {
      name: "X-API-Key",
      secret: options.headerApiKey ?? environmentVariable("AGENDAFORGE_APP_HEADER_API_KEY"),
    }),
  };
}
