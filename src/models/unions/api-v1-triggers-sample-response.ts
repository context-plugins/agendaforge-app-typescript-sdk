import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { contactSchema, type Contact } from "../contact.js";
import { sessionSchema, type Session } from "../session.js";
import { sponsorSchema, type Sponsor } from "../sponsor.js";

export type ApiV1TriggersSampleResponse = Contact | Session | Sponsor | Record<string, unknown>;

export const apiV1TriggersSampleResponseSchema: Schema<ApiV1TriggersSampleResponse> =
  s.of<ApiV1TriggersSampleResponse>(
    s.union([
      s.lazy(() => contactSchema),
      s.lazy(() => sessionSchema),
      s.lazy(() => sponsorSchema),
      s.record(s.string(), s.unknown()),
    ]),
  );
