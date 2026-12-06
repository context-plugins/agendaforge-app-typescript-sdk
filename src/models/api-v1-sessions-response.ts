import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sessionSchema, type Session } from "./session.js";

export type ApiV1SessionsResponse = {
  data: Session[];
  /** True when another page exists after this one. */
  hasMore: boolean;
  /** Opaque cursor for the next page; pass it back as ?cursor=. Null on the last page. */
  nextCursor: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV1SessionsResponseSchema: Schema<ApiV1SessionsResponse> = s.object<ApiV1SessionsResponse>(
  {
    data: s.array(s.lazy(() => sessionSchema)),
    hasMore: s.boolean(),
    nextCursor: s.nullable(s.string()),
  },
  { additionalProperties: s.json() },
);
