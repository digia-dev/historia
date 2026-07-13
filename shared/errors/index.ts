export class AppError extends Error {
  constructor(
    public code: string,
    message: string,
    public statusCode: number = 500,
    public details?: unknown
  ) {
    super(message)
    this.name = this.constructor.name
  }
}

export class ValidationError extends AppError {
  constructor(message: string, details?: unknown) {
    super('VALIDATION_ERROR', message, 400, details)
  }
}

export class AuthError extends AppError {
  constructor(message: string = 'Unauthorized') {
    super('AUTH_ERROR', message, 401)
  }
}

export class ForbiddenError extends AppError {
  constructor(message: string = 'Forbidden') {
    super('FORBIDDEN', message, 403)
  }
}

export class NotFoundError extends AppError {
  constructor(resource: string = 'Resource') {
    super('NOT_FOUND', `${resource} tidak ditemukan`, 404)
  }
}

export class ComplianceError extends AppError {
  constructor(message: string) {
    super('COMPLIANCE_ERROR', message, 422)
  }
}

export class ConsentRequiredError extends AppError {
  constructor() {
    super(
      'CONSENT_REQUIRED',
      'Persetujuan pemrosesan data diperlukan. Silakan periksa pengaturan privasi Anda.',
      403
    )
  }
}

export class DataPortabilityError extends AppError {
  constructor(message: string = 'Gagal mengekspor data') {
    super('DATA_PORTABILITY_ERROR', message, 500)
  }
}

export class PaymentError extends AppError {
  constructor(message: string, details?: unknown) {
    super('PAYMENT_ERROR', message, 402, details)
  }
}
