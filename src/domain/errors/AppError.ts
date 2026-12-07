export type AppErrorCode =
  | 'VALIDATION'
  | 'NOT_FOUND'
  | 'PERSISTENCE'
  | 'UNAVAILABLE'
  | 'UNEXPECTED'

export class AppError extends Error {
  readonly code: AppErrorCode
  readonly causeValue?: unknown

  constructor(code: AppErrorCode, safeMessage: string, causeValue?: unknown) {
    super(safeMessage)
    this.name = 'AppError'
    this.code = code
    this.causeValue = causeValue
  }
}
