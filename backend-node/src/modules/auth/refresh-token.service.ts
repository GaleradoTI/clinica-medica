import {
  createHash,
  randomBytes,
} from 'node:crypto';

import { env } from '../../config/env.js';

import { prisma } from '../../database/prisma.js';

import {
  unauthorized,
} from '../../shared/errors/errors.js';

function generateRawToken() {
  return randomBytes(32)
    .toString('base64url');
}

function hashToken(
  token: string,
) {
  return createHash('sha256')
    .update(token)
    .digest('hex');
}

function calculateExpiration() {
  const expiration =
    new Date();

  expiration.setDate(
    expiration.getDate() +
      env.REFRESH_TOKEN_EXPIRATION_DAYS,
  );

  return expiration;
}

export async function createRefreshToken(
  usuarioId: bigint,
  ipOrigin?: string,
  userAgent?: string,
) {
  const rawToken =
    generateRawToken();

  const tokenHash =
    hashToken(rawToken);

  const expiresAt =
    calculateExpiration();

  await prisma.refresh_tokens.create({
    data: {
      usuario_id: usuarioId,

      token_hash: tokenHash,

      expira_em: expiresAt,

      ip_origem:
        ipOrigin?.slice(0, 45),

      user_agent:
        userAgent?.slice(0, 500),
    },
  });

  return {
    token: rawToken,
    expiresAt,
  };
}

export async function rotateRefreshToken(
  rawToken: string,
  ipOrigin?: string,
  userAgent?: string,
) {
  const tokenHash =
    hashToken(rawToken);

  const storedToken =
    await prisma.refresh_tokens.findUnique({
      where: {
        token_hash: tokenHash,
      },

      include: {
        usuarios: true,
      },
    });

  if (!storedToken) {
    throw unauthorized(
      'Refresh token inválido.',
    );
  }

  if (storedToken.revogado_em) {
    throw unauthorized(
      'Refresh token revogado.',
    );
  }

  if (
    storedToken.expira_em <=
    new Date()
  ) {
    throw unauthorized(
      'Refresh token expirado.',
    );
  }

  if (!storedToken.usuarios.ativo) {
    throw unauthorized(
      'Usuário inativo.',
    );
  }

  const newRawToken =
    generateRawToken();

  const newTokenHash =
    hashToken(newRawToken);

  const newExpiration =
    calculateExpiration();

  await prisma.$transaction(
    async (transaction) => {
      await transaction
        .refresh_tokens
        .update({
          where: {
            id: storedToken.id,
          },

          data: {
            revogado_em:
              new Date(),
          },
        });

      await transaction
        .refresh_tokens
        .create({
          data: {
            usuario_id:
              storedToken.usuario_id,

            token_hash:
              newTokenHash,

            expira_em:
              newExpiration,

            ip_origem:
              ipOrigin?.slice(
                0,
                45,
              ),

            user_agent:
              userAgent?.slice(
                0,
                500,
              ),
          },
        });
    },
  );

  return {
    usuario:
      storedToken.usuarios,

    token:
      newRawToken,

    expiresAt:
      newExpiration,
  };
}

export async function revokeRefreshToken(
  rawToken?: string,
) {
  if (!rawToken) {
    return;
  }

  const tokenHash =
    hashToken(rawToken);

  await prisma.refresh_tokens.updateMany({
    where: {
      token_hash: tokenHash,
      revogado_em: null,
    },

    data: {
      revogado_em:
        new Date(),
    },
  });
}