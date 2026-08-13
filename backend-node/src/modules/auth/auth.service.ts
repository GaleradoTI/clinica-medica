import {
  env,
} from '../../config/env.js';

import {
  compare,
} from 'bcryptjs';

import { prisma } from '../../database/prisma.js';

import {
  unauthorized,
} from '../../shared/errors/errors.js';

import type {
  LoginInput,
} from './auth.schema.js';

import type {
  AuthenticatedUser,
  UserRole,
} from './auth.types.js';

import {
  generateAccessToken,
} from './jwt.service.js';

import {
  createRefreshToken,
  rotateRefreshToken,
} from './refresh-token.service.js';

function mapUser(
  usuario: {
    id: bigint;
    nome: string;
    email: string;
    perfil: string;
  },
): AuthenticatedUser {
  return {
    id:
      usuario.id.toString(),

    nome:
      usuario.nome,

    email:
      usuario.email,

    perfil:
      usuario.perfil as UserRole,
  };
}

export async function login(
  input: LoginInput,
  ipOrigin?: string,
  userAgent?: string,
) {
  const usuario =
    await prisma.usuarios.findFirst({
      where: {
        email: {
          equals:
            input.email,

          mode:
            'insensitive',
        },
      },
    });

  if (!usuario) {
    throw unauthorized(
      'Credenciais inválidas.',
    );
  }

  if (!usuario.ativo) {
    throw unauthorized(
      'Credenciais inválidas.',
    );
  }

  const passwordMatches =
    await compare(
      input.senha,
      usuario.senha,
    );

  if (!passwordMatches) {
    throw unauthorized(
      'Credenciais inválidas.',
    );
  }

  const authenticatedUser =
    mapUser(usuario);

  const accessToken =
    generateAccessToken(
      authenticatedUser,
    );

  const refreshToken =
    await createRefreshToken(
      usuario.id,
      ipOrigin,
      userAgent,
    );

  await prisma.usuarios.update({
    where: {
      id: usuario.id,
    },

    data: {
      ultimo_login_em:
        new Date(),
    },
  });

  return {
    accessToken,

    tokenType:
      'Bearer',

    expiresIn:
       env.JWT_ACCESS_EXPIRATION_SECONDS,

    usuario: {
      id:
        authenticatedUser.id,

      nome:
        authenticatedUser.nome,

      email:
        authenticatedUser.email,

      perfil:
        authenticatedUser.perfil,

      ativo:
        true,
    },

    refreshToken:
      refreshToken.token,

    refreshTokenExpiresAt:
      refreshToken.expiresAt,
  };
}

export async function refresh(
  refreshToken: string,
  ipOrigin?: string,
  userAgent?: string,
) {
  const rotatedToken =
    await rotateRefreshToken(
      refreshToken,
      ipOrigin,
      userAgent,
    );

  const authenticatedUser =
    mapUser(
      rotatedToken.usuario,
    );

  const accessToken =
    generateAccessToken(
      authenticatedUser,
    );

  return {
    accessToken,

    tokenType:
      'Bearer',

    expiresIn:
      900,

    refreshToken:
      rotatedToken.token,

    refreshTokenExpiresAt:
      rotatedToken.expiresAt,
  };
}

export async function getMe(
  userId: string,
) {
  let id: bigint;

  try {
    id = BigInt(userId);
  } catch {
    throw unauthorized(
      'Token inválido.',
    );
  }

  const usuario =
    await prisma.usuarios.findUnique({
      where: {
        id,
      },

      select: {
        id: true,
        nome: true,
        email: true,
        perfil: true,
        ativo: true,
      },
    });

  if (
    !usuario ||
    !usuario.ativo
  ) {
    throw unauthorized(
      'Usuário não encontrado ou inativo.',
    );
  }

  return {
    id:
      usuario.id.toString(),

    nome:
      usuario.nome,

    email:
      usuario.email,

    perfil:
      usuario.perfil,

    ativo:
      usuario.ativo,
  };
}