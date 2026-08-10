import type {
  RequestHandler,
} from 'express';

export const notFoundHandler:
  RequestHandler = (
    request,
    response,
  ) => {
    return response
      .status(404)
      .json({
        timestamp:
          new Date().toISOString(),

        status: 404,

        error:
          'RESOURCE_NOT_FOUND',

        message:
          'Endpoint não encontrado.',

        path:
          request.originalUrl,

        fieldErrors: [],
      });
  };