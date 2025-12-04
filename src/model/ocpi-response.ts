export type OcpiResponse<T> = {
  data?: T;
  status_code: number;
  status_message?: string;
  timestamp: string;
};

export function ocpiSuccess<T>(data: T): OcpiResponse<T> {
  return {
    data,
    status_code: 1000,
    status_message: 'Generic success',
    timestamp: new Date().toISOString(),
  };
}

export function ocpiError(statusCode: number = 2000, statusMessage: string = 'Generic error'): OcpiResponse<null> {
  return {
    status_code: statusCode,
    status_message: statusMessage,
    timestamp: new Date().toISOString(),
  };
}