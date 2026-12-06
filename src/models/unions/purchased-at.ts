import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Purchase date as a date string (e.g. 2026-11-04) or a millisecond timestamp. */
export type PurchasedAt = string | number;

export const purchasedAtSchema: Schema<PurchasedAt> = s.of<PurchasedAt>(s.union([s.string(), s.float64()]));
