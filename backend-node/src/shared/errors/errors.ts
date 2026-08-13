import { AppError } from './AppError.js';

export function notFound(
  message: string,
) {
  return new AppError({
    statusCode: 404,
    code: 'RESOURCE_NOT_FOUND',
    message,
  });
}

export function conflict(
  message: string,
) {
  return new AppError({
    statusCode: 409,
    code: 'RESOURCE_CONFLICT',
    message,
  });
}

export function businessRule(
  message: string,
) {
  return new AppError({
    statusCode: 422,
    code: 'BUSINESS_RULE_VIOLATION',
    message,
  });
}

export function unauthorized(
  message = 'Não autenticado.',
) {
  return new AppError({
    statusCode: 401,
    code: 'UNAUTHORIZED',
    message,
  });
}

export function forbidden(
  message = 'Acesso negado.',
) {
  return new AppError({
    statusCode: 403,
    code: 'ACCESS_DENIED',
    message,
  });
}