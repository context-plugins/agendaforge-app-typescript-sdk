import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactSchema, type Contact } from "./contact.js";

export type ApiV1ContactsResponse = {
  data: Contact[];
  /** True when another page exists after this one. */
  hasMore: boolean;
  /** Opaque cursor for the next page; pass it back as ?cursor=. Null on the last page. */
  nextCursor: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV1ContactsResponseSchema: Schema<ApiV1ContactsResponse> = s.object<ApiV1ContactsResponse>(
  {
    data: s.array(s.lazy(() => contactSchema)),
    hasMore: s.boolean(),
    nextCursor: s.nullable(s.string()),
  },
  { additionalProperties: s.json() },
);
