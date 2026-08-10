import {
  randomUUID,
} from 'node:crypto';

import type {
  ErrorRequestHandler,
} from 'express';

import { ZodError } from 'zod';

import {
  AppError,
} from '../shared/errors/AppError.js';

export const errorHandler:
  ErrorRequestHandler = (
    error,
    request,
    response,
    _next,
  ) => {
    const traceId =
      randomUUID();

    if (error instanceof ZodError) {
      return response
        .status(400)
        .json({
          timestamp:
            new Date().toISOString(),

          status: 400,

          error:
            'VALIDATION_ERROR',

          message:
            'Existem campos inválidos.',

          path:
            request.originalUrl,

          traceId,

          fieldErrors:
            error.issues.map(
              (issue) => ({
                field:
                  issue.path.join('.'),

                message:
                  issue.message,
              }),
            ),
        });
    }

    if (error instanceof AppError) {
      return response
        .status(error.statusCode)
        .json({
          timestamp:
            new Date().toISOString(),

          status:
            error.statusCode,

          error:
            error.code,

          message:
            error.message,

          path:
            request.originalUrl,

          traceId,

          fieldErrors:
            error.fieldErrors,
        });
    }

    console.error({
      traceId,
      error,
    });

    return response
      .status(500)
      .json({
        timestamp:
          new Date().toISOString(),

        status: 500,

        error:
          'INTERNAL_SERVER_ERROR',

        message:
          'Ocorreu um erro inesperado.',

        path:
          request.originalUrl,

        traceId,

        fieldErrors: [],
      });
  };