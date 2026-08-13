import 'dotenv/config';

import { z } from 'zod';

const environmentSchema = z.object({
  NODE_ENV: z
    .enum([
      'development',
      'test',
      'production',
    ])
    .default('development'),

  PORT: z.coerce
    .number()
    .int()
    .positive()
    .default(3000),

  DATABASE_URL: z
    .string()
    .min(
      1,
      'DATABASE_URL é obrigatória.',
    ),

  DIRECT_URL: z
    .string()
    .min(
      1,
      'DIRECT_URL é obrigatória.',
    ),

  JWT_SECRET: z
    .string()
    .min(
      32,
      'JWT_SECRET deve possuir no mínimo 32 caracteres.',
    ),

  JWT_ACCESS_EXPIRATION_SECONDS:
    z.coerce
      .number()
      .int()
      .positive()
      .default(900),

  REFRESH_TOKEN_EXPIRATION_DAYS:
    z.coerce
      .number()
      .int()
      .positive()
      .default(7),

  FRONTEND_URL: z
    .string()
    .url(),

  COOKIE_SECURE: z
    .enum([
      'true',
      'false',
    ])
    .default('false')
    .transform(
      (value) =>
        value === 'true',
    ),

  COOKIE_SAME_SITE: z
    .enum([
      'strict',
      'lax',
      'none',
    ])
    .default('lax'),

  ADMIN_NAME: z
    .string()
    .min(1)
    .optional(),

  ADMIN_EMAIL: z
    .string()
    .email()
    .optional(),

  ADMIN_PASSWORD: z
    .string()
    .min(8)
    .optional(),
});

const parsedEnvironment =
  environmentSchema.safeParse(
    process.env,
  );

if (!parsedEnvironment.success) {
  console.error(
    'Variáveis de ambiente inválidas:',
    parsedEnvironment.error.flatten(),
  );

  throw new Error(
    'Falha na configuração das variáveis de ambiente.',
  );
}

export const env =
  parsedEnvironment.data;