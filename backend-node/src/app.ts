import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';

import {
  env,
} from './config/env.js';

import {
  errorHandler,
} from './middlewares/errorHandler.js';

import {
  notFoundHandler,
} from './middlewares/notFoundHandler.js';

import {
  authRouter,
} from './modules/auth/auth.routes.js';

import {
  patientsRouter,
} from './modules/patients/patients.routes.js';

export const app =
  express();

app.disable(
  'x-powered-by',
);

app.use(
  helmet(),
);

app.use(
  cors({
    origin:
      env.FRONTEND_URL,

    credentials:
      true,
  }),
);

app.use(
  express.json(),
);

app.use(
  express.urlencoded({
    extended: true,
  }),
);

app.use(
  cookieParser(),
);

app.get(
  '/api/health',
  (
    _request,
    response,
  ) => {
    return response
      .status(200)
      .json({
        status:
          'UP',

        application:
          'clinica-medica-api',

        runtime:
          'node',

        timestamp:
          new Date()
            .toISOString(),
      });
  },
);

app.use(
  '/api/auth',
  authRouter,
);

app.use(
  '/api/pacientes',
  patientsRouter,
);

app.use(
  notFoundHandler,
);

app.use(
  errorHandler,
);