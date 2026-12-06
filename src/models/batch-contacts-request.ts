import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  createContactRequestInternalSchema,
  createContactRequestSchema,
  type CreateContactRequest,
} from "./create-contact-request.js";

export type BatchContactsRequest = {
  contacts: CreateContactRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const batchContactsRequestProperties: s.Shape<BatchContactsRequest> = {
  contacts: s.array(s.lazy(() => createContactRequestInternalSchema)),
};

export const batchContactsRequestInternalSchema: Schema<BatchContactsRequest> =
  s.object<BatchContactsRequest>(batchContactsRequestProperties, { additionalProperties: s.json() });

export const batchContactsRequestSchema: Schema<BatchContactsRequest> = s.lazySchema(() =>
  s.object<BatchContactsRequest>(
    {
      ...batchContactsRequestProperties,
      contacts: s.array(s.lazy(() => createContactRequestSchema)).check(s.minLength(1), s.maxLength(100)),
    },
    { additionalProperties: s.json() },
  ),
);
