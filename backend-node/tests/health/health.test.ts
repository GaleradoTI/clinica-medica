import request from 'supertest';

import {
  describe,
  expect,
  it,
} from 'vitest';

import {
  app,
} from '../../src/app.js';

describe(
  'GET /api/health',
  () => {
    it(
      'should return API status',
      async () => {
        const response =
          await request(app)
            .get('/api/health');

        expect(
          response.status,
        ).toBe(200);

        expect(
          response.body.status,
        ).toBe('UP');

        expect(
          response.body.application,
        ).toBe(
          'clinica-medica-api',
        );

        expect(
          response.body.runtime,
        ).toBe('node');

        expect(
          response.body.timestamp,
        ).toBeDefined();
      },
    );
  },
);