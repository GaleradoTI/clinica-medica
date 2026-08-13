import jwt, {
  type JwtPayload,
} from 'jsonwebtoken';

import { env } from '../../config/env.js';

import type {
  AuthenticatedUser,
  UserRole,
} from './auth.types.js';

const ISSUER =
  'clinica-medica-api';

type AccessTokenPayload =
  JwtPayload & {
    email: string;
    nome: string;
    perfil: UserRole;
    authorities: string[];
  };

export function generateAccessToken(
  user: AuthenticatedUser,
) {
  return jwt.sign(
    {
      email: user.email,
      nome: user.nome,
      perfil: user.perfil,

      authorities: [
        `ROLE_${user.perfil}`,
      ],
    },
    env.JWT_SECRET,
    {
      algorithm: 'HS256',

      issuer: ISSUER,

      subject: user.id,

      expiresIn:
        env.JWT_ACCESS_EXPIRATION_SECONDS,
    },
  );
}

export function verifyAccessToken(
  token: string,
): AuthenticatedUser {
  const decoded = jwt.verify(
    token,
    env.JWT_SECRET,
    {
      algorithms: ['HS256'],
      issuer: ISSUER,
    },
  );

  if (
    typeof decoded === 'string' ||
    !decoded.sub ||
    typeof decoded.email !==
      'string' ||
    typeof decoded.nome !==
      'string' ||
    typeof decoded.perfil !==
      'string'
  ) {
    throw new Error(
      'Token inválido.',
    );
  }

  const payload =
    decoded as AccessTokenPayload;

  if (
    ![
      'ADMIN',
      'RECEPCIONISTA',
      'MEDICO',
    ].includes(payload.perfil)
  ) {
    throw new Error(
      'Perfil inválido.',
    );
  }

  return {
    id: decoded.sub,
    nome: payload.nome,
    email: payload.email,
    perfil: payload.perfil,
  };
}