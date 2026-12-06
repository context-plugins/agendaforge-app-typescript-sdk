import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sponsorSchema, type Sponsor } from "./sponsor.js";

export type ApiV1SponsorsResponse = {
  data: Sponsor[];
  /** True when another page exists after this one. */
  hasMore: boolean;
  /** Opaque cursor for the next page; pass it back as ?cursor=. Null on the last page. */
  nextCursor: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV1SponsorsResponseSchema: Schema<ApiV1SponsorsResponse> = s.object<ApiV1SponsorsResponse>(
  {
    data: s.array(s.lazy(() => sponsorSchema)),
    hasMore: s.boolean(),
    nextCursor: s.nullable(s.string()),
  },
  { additionalProperties: s.json() },
);
