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
  'Authentication',
  () => {
    it(
      'should authenticate valid administrator',
      async () => {
        const response =
          await request(app)
            .post(
              '/api/auth/login',
            )
            .send({
              email:
                'admin@clinica.local',

              senha:
                'Admin@123456',
            });

        expect(
          response.status,
        ).toBe(200);

        expect(
          response.body
            .accessToken,
        ).toBeDefined();

        expect(
          response.body
            .tokenType,
        ).toBe('Bearer');

        expect(
          response.body
            .usuario
            .perfil,
        ).toBe('ADMIN');

        expect(
          response.headers[
            'set-cookie'
          ],
        ).toBeDefined();
      },
    );

    it(
      'should reject invalid password',
      async () => {
        const response =
          await request(app)
            .post(
              '/api/auth/login',
            )
            .send({
              email:
                'admin@clinica.local',

              senha:
                'senha-incorreta',
            });

        expect(
          response.status,
        ).toBe(401);

        expect(
          response.body.error,
        ).toBe(
          'UNAUTHORIZED',
        );
      },
    );

    it(
      'should reject /me without token',
      async () => {
        const response =
          await request(app)
            .get(
              '/api/auth/me',
            );

        expect(
          response.status,
        ).toBe(401);
      },
    );

    it(
      'should return current authenticated user',
      async () => {
        const loginResponse =
          await request(app)
            .post(
              '/api/auth/login',
            )
            .send({
              email:
                'admin@clinica.local',

              senha:
                'Admin@123456',
            });

        const token =
          loginResponse.body
            .accessToken;

        const response =
          await request(app)
            .get('/api/auth/me')
            .set(
              'Authorization',
              `Bearer ${token}`,
            );

        expect(
          response.status,
        ).toBe(200);

        expect(
          response.body.email,
        ).toBe(
          'admin@clinica.local',
        );

        expect(
          response.body.perfil,
        ).toBe('ADMIN');
      },
    );
  },
);