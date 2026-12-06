import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Code = {
  Unauthenticated: "UNAUTHENTICATED",
  Forbidden: "FORBIDDEN",
  ValidationError: "VALIDATION_ERROR",
  PaymentRequired: "PAYMENT_REQUIRED",
  NotFound: "NOT_FOUND",
  RateLimited: "RATE_LIMITED",
  Conflict: "CONFLICT",
  Internal: "INTERNAL",
} as const;
export type Code = (typeof Code)[keyof typeof Code] | (string & {});

export const codeSchema: EnumSchema<Code> = s.enumOf<Code>(Code);
