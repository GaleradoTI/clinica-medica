import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';

import { env } from './config/env.js';
import { prisma } from './database/prisma.js';

import {
  errorHandler,
} from './middlewares/errorHandler.js';

import {
  notFoundHandler,
} from './middlewares/notFoundHandler.js';

export const app = express();

app.disable('x-powered-by');

app.use(helmet());

app.use(
  cors({
    origin: env.FRONTEND_URL,
    credentials: true,
  }),
);

app.use(express.json());

app.use(
  express.urlencoded({
    extended: true,
  }),
);

app.use(cookieParser());

app.use(notFoundHandler);
app.use(errorHandler);

app.get(
  '/api/health',
  (_request, response) => {
    return response
      .status(200)
      .json({
        status: 'UP',
        application:
          'clinica-medica-api',
        runtime: 'node',
        timestamp:
          new Date().toISOString(),
      });
  },
);

app.get(
  '/api/database-health',
  async (_request, response) => {
    await prisma.$queryRaw`
      SELECT 1
    `;

    return response
      .status(200)
      .json({
        status: 'UP',
        database: 'PostgreSQL',
        orm: 'Prisma',
        timestamp:
          new Date().toISOString(),
      });
  },
);

app.get(
  '/api/database-test/especialidades',
  async (_request, response) => {
    const especialidades =
      await prisma.especialidades.findMany({
        select: {
          id: true,
          nome: true,
          ativo: true,
        },
        orderBy: {
          id: 'asc',
        },
      });

    return response.json(
      especialidades.map(
        (especialidade) => ({
          ...especialidade,
          id:
            especialidade.id.toString(),
        }),
      ),
    );
  },
);