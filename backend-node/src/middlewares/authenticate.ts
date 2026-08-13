import type {
  RequestHandler,
} from 'express';

import {
  unauthorized,
} from '../shared/errors/errors.js';

import {
  verifyAccessToken,
} from '../modules/auth/jwt.service.js';

export const authenticate:
  RequestHandler = (
    request,
    _response,
    next,
  ) => {
    const authorization =
      request.headers.authorization;

    if (!authorization) {
      return next(
        unauthorized(
          'Token não informado.',
        ),
      );
    }

    const [
      scheme,
      token,
    ] =
      authorization.split(' ');

    if (
      scheme !== 'Bearer' ||
      !token
    ) {
      return next(
        unauthorized(
          'Token inválido.',
        ),
      );
    }

    try {
      request.auth =
        verifyAccessToken(
          token,
        );

      return next();
    } catch {
      return next(
        unauthorized(
          'Token inválido ou expirado.',
        ),
      );
    }
  };