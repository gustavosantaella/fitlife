import { HttpStatus } from '@nestjs/common';

export interface IResponse {
  success: boolean;
  message: string;
  data?: any;
  error?: any;
  statusCode: number;
}

/**
 * Standardizes the server response format.
 * @param success Whether the operation was successful.
 * @param message A descriptive message for the user/developer.
 * @param data The payload to return (optional).
 * @param error Error details if success is false (optional).
 * @param statusCode The HTTP status code (default: 200).
 */
export function response(
  success: boolean,
  message: string,
  data: any = null,
  error: any = null,
  statusCode: number = HttpStatus.OK,
): IResponse {
  return {
    success,
    message,
    data,
    error,
    statusCode,
  };
}
