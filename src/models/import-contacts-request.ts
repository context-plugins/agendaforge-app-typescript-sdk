import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  createContactRequestInternalSchema,
  createContactRequestSchema,
  type CreateContactRequest,
} from "./create-contact-request.js";

export type ImportContactsRequest = {
  contacts: CreateContactRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const importContactsRequestProperties: s.Shape<ImportContactsRequest> = {
  contacts: s.array(s.lazy(() => createContactRequestInternalSchema)),
};

export const importContactsRequestInternalSchema: Schema<ImportContactsRequest> =
  s.object<ImportContactsRequest>(importContactsRequestProperties, { additionalProperties: s.json() });

export const importContactsRequestSchema: Schema<ImportContactsRequest> = s.lazySchema(() =>
  s.object<ImportContactsRequest>(
    {
      ...importContactsRequestProperties,
      contacts: s.array(s.lazy(() => createContactRequestSchema)).check(s.minLength(1), s.maxLength(1000)),
    },
    { additionalProperties: s.json() },
  ),
);
