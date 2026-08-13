export type FieldError = {
  field: string;
  message: string;
};

type AppErrorOptions = {
  statusCode: number;
  code: string;
  message: string;
  fieldErrors?: FieldError[];
};

export class AppError extends Error {
  readonly statusCode: number;

  readonly code: string;

  readonly fieldErrors: FieldError[];

  constructor({
    statusCode,
    code,
    message,
    fieldErrors = [],
  }: AppErrorOptions) {
    super(message);

    this.name = 'AppError';
    this.statusCode = statusCode;
    this.code = code;
    this.fieldErrors = fieldErrors;
  }
}