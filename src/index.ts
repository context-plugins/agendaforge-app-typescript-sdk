export { AgendaforgeAppClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { Connection } from "./resources/connection.js";
export { Jobs } from "./resources/jobs.js";
export { Records } from "./resources/records.js";
export { Webhooks } from "./resources/webhooks.js";

export { answerSchema, type Answer } from "./models/answer.js";
export {
  apiV1ContactsResponseSchema,
  type ApiV1ContactsResponse,
} from "./models/api-v1-contacts-response.js";
export { apiV1HooksRequestSchema, type ApiV1HooksRequest } from "./models/api-v1-hooks-request.js";
export { apiV1HooksResponseSchema, type ApiV1HooksResponse } from "./models/api-v1-hooks-response.js";
export {
  apiV1HooksResponseUnsubscribeHookSchema,
  type ApiV1HooksResponseUnsubscribeHook,
} from "./models/api-v1-hooks-response-unsubscribe-hook.js";
export { apiV1JobsResponseSchema, type ApiV1JobsResponse } from "./models/unions/api-v1-jobs-response.js";
export { apiV1MeResponseSchema, type ApiV1MeResponse } from "./models/api-v1-me-response.js";
export {
  apiV1SessionsResponseSchema,
  type ApiV1SessionsResponse,
} from "./models/api-v1-sessions-response.js";
export {
  apiV1SponsorsResponseSchema,
  type ApiV1SponsorsResponse,
} from "./models/api-v1-sponsors-response.js";
export {
  apiV1TriggersSampleResponseSchema,
  type ApiV1TriggersSampleResponse,
} from "./models/unions/api-v1-triggers-sample-response.js";
export { batchContactsRequestSchema, type BatchContactsRequest } from "./models/batch-contacts-request.js";
export { batchContactsResponseSchema, type BatchContactsResponse } from "./models/batch-contacts-response.js";
export { Code, codeSchema } from "./models/code.js";
export { contactSchema, type Contact } from "./models/contact.js";
export { contactEventRefSchema, type ContactEventRef } from "./models/contact-event-ref.js";
export { contactSummarySchema, type ContactSummary } from "./models/contact-summary.js";
export { createContactRequestSchema, type CreateContactRequest } from "./models/create-contact-request.js";
export { createSessionRequestSchema, type CreateSessionRequest } from "./models/create-session-request.js";
export { createSponsorRequestSchema, type CreateSponsorRequest } from "./models/create-sponsor-request.js";
export { errorSchema, type Error } from "./models/error.js";
export { errorErrorSchema, type ErrorError } from "./models/error-error.js";
export { errorResultSchema, type ErrorResult } from "./models/error-result.js";
export {
  errorResultAgendaForgePublicRestRecordsApiSchema,
  type ErrorResultAgendaForgePublicRestRecordsApi,
} from "./models/error-result-agenda-forge-public-rest-records-api.js";
export {
  errorResultTicketsImportJobSchema,
  type ErrorResultTicketsImportJob,
} from "./models/error-result-tickets-import-job.js";
export { errorWithCodeSchema, type ErrorWithCode } from "./models/error-with-code.js";
export { importContactsRequestSchema, type ImportContactsRequest } from "./models/import-contacts-request.js";
export { importJobAcceptedSchema, type ImportJobAccepted } from "./models/import-job-accepted.js";
export { importTicketsRequestSchema, type ImportTicketsRequest } from "./models/import-tickets-request.js";
export { jobSchema, type Job } from "./models/job.js";
export { purchasedAtSchema, type PurchasedAt } from "./models/unions/purchased-at.js";
export { resultSchema, type Result } from "./models/result.js";
export {
  resultAgendaForgePublicRestRecordsApiSchema,
  type ResultAgendaForgePublicRestRecordsApi,
} from "./models/result-agenda-forge-public-rest-records-api.js";
export {
  resultTicketsImportJobSchema,
  type ResultTicketsImportJob,
} from "./models/result-tickets-import-job.js";
export { sessionSchema, type Session } from "./models/session.js";
export { sessionSpeakerRefSchema, type SessionSpeakerRef } from "./models/session-speaker-ref.js";
export { sponsorSchema, type Sponsor } from "./models/sponsor.js";
export { Status, statusSchema } from "./models/status.js";
export {
  StatusAgendaForgePublicRestRecordsApi,
  statusAgendaForgePublicRestRecordsApiSchema,
} from "./models/status-agenda-forge-public-rest-records-api.js";
export { StatusTicketsImportJob, statusTicketsImportJobSchema } from "./models/status-tickets-import-job.js";
export { summarySchema, type Summary } from "./models/summary.js";
export { ticketImportRowSchema, type TicketImportRow } from "./models/ticket-import-row.js";
export { ticketsImportJobSchema, type TicketsImportJob } from "./models/tickets-import-job.js";
export { WebhookEvent, webhookEventSchema } from "./models/webhook-event.js";
export { Source, sourceSchema } from "./models/source.js";

export {
  CoreError as AgendaforgeAppError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
