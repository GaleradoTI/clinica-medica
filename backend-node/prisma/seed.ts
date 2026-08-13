import 'dotenv/config';

import {
  PrismaPg,
} from '@prisma/adapter-pg';

import {
  hash,
} from 'bcryptjs';

import {
  PrismaClient,
} from '../generated/prisma/client.js';

const databaseUrl =
  process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error(
    'DATABASE_URL não configurada.',
  );
}

const adapter =
  new PrismaPg({
    connectionString:
      databaseUrl,
  });

const prisma =
  new PrismaClient({
    adapter,
  });

async function main() {
  const adminName =
    process.env.ADMIN_NAME ??
    'Administrador';

  const adminEmail =
    (
      process.env.ADMIN_EMAIL ??
      'admin@clinica.local'
    )
      .trim()
      .toLowerCase();

  const adminPassword =
    process.env.ADMIN_PASSWORD;

  if (!adminPassword) {
    throw new Error(
      'ADMIN_PASSWORD não configurada.',
    );
  }

  if (
    adminPassword.length < 8
  ) {
    throw new Error(
      'ADMIN_PASSWORD deve possuir pelo menos 8 caracteres.',
    );
  }

  const existingAdmin =
    await prisma.usuarios
      .findUnique({
        where: {
          email:
            adminEmail,
        },
      });

  if (!existingAdmin) {
    const passwordHash =
      await hash(
        adminPassword,
        12,
      );

    await prisma.usuarios
      .create({
        data: {
          nome:
            adminName,

          email:
            adminEmail,

          senha:
            passwordHash,

          perfil:
            'ADMIN',

          ativo:
            true,

          criado_em:
            new Date(),
        },
      });

    console.log(
      `Administrador ${adminEmail} criado com sucesso.`,
    );
  } else {
    console.log(
      `Administrador ${adminEmail} já existe. Seed do ADMIN ignorado.`,
    );
  }

  const specialties = [
    'Clínica Geral',
    'Cardiologia',
    'Dermatologia',
    'Pediatria',
    'Ortopedia',
  ];

  for (
    const specialty
    of specialties
  ) {
    await prisma
      .especialidades
      .upsert({
        where: {
          nome:
            specialty,
        },

        update: {},

        create: {
          nome:
            specialty,

          ativo:
            true,
        },
      });
  }

  console.log(
    'Especialidades iniciais verificadas com sucesso.',
  );
}

main()
  .catch((error) => {
    console.error(
      'Erro ao executar seed:',
      error,
    );

    process.exitCode = 1;
  })
  .finally(
    async () => {
      await prisma.$disconnect();
    },
  );