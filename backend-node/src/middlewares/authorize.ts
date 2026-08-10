import type {
  RequestHandler,
} from 'express';

import type {
  UserRole,
} from '../modules/auth/auth.types.js';

import {
  forbidden,
  unauthorized,
} from '../shared/errors/errors.js';

export function authorize(
  ...roles: UserRole[]
): RequestHandler {
  return (
    request,
    _response,
    next,
  ) => {
    if (!request.auth) {
      return next(
        unauthorized(),
      );
    }

    if (
      !roles.includes(
        request.auth.perfil,
      )
    ) {
      return next(
        forbidden(),
      );
    }

    return next();
  };
}