import type {
  Request,
  Response,
} from 'express';

import {
  env,
} from '../../config/env.js';

import {
  unauthorized,
} from '../../shared/errors/errors.js';

import {
  loginSchema,
} from './auth.schema.js';

import {
  getMe,
  login,
  refresh,
} from './auth.service.js';

import {
  revokeRefreshToken,
} from './refresh-token.service.js';

const REFRESH_COOKIE =
  'refreshToken';

function getClientIp(
  request: Request,
) {
  const forwardedFor =
    request.headers[
      'x-forwarded-for'
    ];

  if (
    typeof forwardedFor ===
      'string' &&
    forwardedFor.length > 0
  ) {
    return forwardedFor
      .split(',')[0]
      ?.trim();
  }

  return request.ip;
}

function setRefreshCookie(
  response: Response,
  token: string,
  expiresAt: Date,
) {
  response.cookie(
    REFRESH_COOKIE,
    token,
    {
      httpOnly: true,

      secure:
        env.COOKIE_SECURE,

      sameSite:
        env.COOKIE_SAME_SITE,

      path:
        '/api/auth',

      expires:
        expiresAt,
    },
  );
}

export async function loginController(
  request: Request,
  response: Response,
) {
  const input =
    loginSchema.parse(
      request.body,
    );

  const result =
    await login(
      input,
      getClientIp(request),
      request.get('user-agent'),
    );

  setRefreshCookie(
    response,
    result.refreshToken,
    result.refreshTokenExpiresAt,
  );

  return response
    .status(200)
    .json({
      accessToken:
        result.accessToken,

      tokenType:
        result.tokenType,

      expiresIn:
        result.expiresIn,

      usuario:
        result.usuario,
    });
}

export async function refreshController(
  request: Request,
  response: Response,
) {
  const refreshToken =
    request.cookies?.[
      REFRESH_COOKIE
    ];

  if (
    !refreshToken ||
    typeof refreshToken !==
      'string'
  ) {
    throw unauthorized(
      'Refresh token não informado.',
    );
  }

  const result =
    await refresh(
      refreshToken,
      getClientIp(request),
      request.get('user-agent'),
    );

  setRefreshCookie(
    response,
    result.refreshToken,
    result.refreshTokenExpiresAt,
  );

  return response.json({
    accessToken:
      result.accessToken,

    tokenType:
      result.tokenType,

    expiresIn:
      result.expiresIn,
  });
}

export async function logoutController(
  request: Request,
  response: Response,
) {
  const refreshToken =
    request.cookies?.[
      REFRESH_COOKIE
    ];

  if (
    typeof refreshToken ===
    'string'
  ) {
    await revokeRefreshToken(
      refreshToken,
    );
  }

  response.clearCookie(
    REFRESH_COOKIE,
    {
      httpOnly: true,

      secure:
        env.COOKIE_SECURE,

      sameSite:
        env.COOKIE_SAME_SITE,

      path:
        '/api/auth',
    },
  );

  return response
    .status(204)
    .send();
}

export async function meController(
  request: Request,
  response: Response,
) {
  if (!request.auth) {
    throw unauthorized();
  }

  const usuario =
    await getMe(
      request.auth.id,
    );

  return response.json(
    usuario,
  );
}