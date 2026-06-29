export abstract class CustomError extends Error {
  abstract readonly statusCode: number;
  abstract readonly errorCode: string;

  constructor(message: string) {
    super(message);
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class ValidationError extends CustomError {
  readonly statusCode = 400;
  readonly errorCode = 'VALIDATION_ERROR';

  constructor(message: string, public readonly details?: Record<string, string>) {
    super(message);
  }
}

export class ApiError extends CustomError {
  readonly statusCode: number;
  readonly errorCode = 'API_ERROR';

  constructor(message: string, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
  }
}

export class ConfigurationError extends CustomError {
  readonly statusCode = 500;
  readonly errorCode = 'CONFIGURATION_ERROR';
}

export class NetworkError extends CustomError {
  readonly statusCode = 503;
  readonly errorCode = 'NETWORK_ERROR';
}

export class CompanyNotFoundError extends CustomError {
  readonly statusCode = 404;
  readonly errorCode = 'COMPANY_NOT_FOUND';

  constructor(tickerOrName: string) {
    super(`Company profile not found for identifier: ${tickerOrName}`);
  }
}

export class FinancialDataUnavailableError extends CustomError {
  readonly statusCode = 404;
  readonly errorCode = 'FINANCIAL_DATA_UNAVAILABLE';

  constructor(ticker: string) {
    super(`Financial statements unavailable for ticker: ${ticker}`);
  }
}
