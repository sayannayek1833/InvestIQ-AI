import { NextResponse } from 'next/server';
import { CustomError } from '../errors/custom.errors';

export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
  message: string;
  timestamp: string;
  requestId: string;
}

export interface ApiErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: Record<string, string>;
  };
  message: string;
  timestamp: string;
  requestId?: string;
}

export function formatSuccessResponse<T>(
  data: T,
  message = 'Request processed successfully',
  requestId = `req-${Date.now()}`
): NextResponse<ApiSuccessResponse<T>> {
  return NextResponse.json(
    {
      success: true,
      data,
      message,
      timestamp: new Date().toISOString(),
      requestId,
    },
    { status: 200 }
  );
}

export function formatErrorResponse(
  error: unknown,
  requestId = `req-${Date.now()}`
): NextResponse<ApiErrorResponse> {
  if (error instanceof CustomError) {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: error.errorCode,
          message: error.message,
          details: 'details' in error ? (error as { details?: Record<string, string> }).details : undefined,
        },
        message: error.message,
        timestamp: new Date().toISOString(),
        requestId,
      },
      { status: error.statusCode }
    );
  }

  const message = error instanceof Error ? error.message : 'An unexpected server error occurred';
  return NextResponse.json(
    {
      success: false,
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message,
      },
      message,
      timestamp: new Date().toISOString(),
      requestId,
    },
    { status: 500 }
  );
}
