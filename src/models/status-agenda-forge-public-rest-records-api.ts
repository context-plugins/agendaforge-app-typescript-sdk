import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusAgendaForgePublicRestRecordsApi = {
  Created: "created",
  Error: "error",
} as const;
export type StatusAgendaForgePublicRestRecordsApi =
  | (typeof StatusAgendaForgePublicRestRecordsApi)[keyof typeof StatusAgendaForgePublicRestRecordsApi]
  | (string & {});

export const statusAgendaForgePublicRestRecordsApiSchema: EnumSchema<StatusAgendaForgePublicRestRecordsApi> =
  s.enumOf<StatusAgendaForgePublicRestRecordsApi>(StatusAgendaForgePublicRestRecordsApi);
