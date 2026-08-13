import request from 'supertest';

import {
  afterAll,
  describe,
  expect,
  it,
} from 'vitest';

import {
  prisma,
} from '../../src/database/prisma.js';

import {
  app,
} from '../../src/app.js';

import {
  loginAsAdmin,
} from '../helpers/auth.js';

const TEST_CPF =
  '52998224725';

describe(
  'Patients API',
  () => {
    afterAll(
      async () => {
        await prisma.pacientes
          .deleteMany({
            where: {
              cpf: TEST_CPF,
            },
          });
      },
    );

    it(
      'should reject unauthenticated access',
      async () => {
        const response =
          await request(app)
            .get('/api/pacientes');

        expect(
          response.status,
        ).toBe(401);
      },
    );

    it(
      'should reject invalid CPF',
      async () => {
        const {
          accessToken,
        } =
          await loginAsAdmin();

        const response =
          await request(app)
            .post(
              '/api/pacientes',
            )
            .set(
              'Authorization',
              `Bearer ${accessToken}`,
            )
            .send({
              nomeCompleto:
                'Paciente Teste',

              cpf:
                '11111111111',

              dataNascimento:
                '2000-01-01',

              telefone:
                '11999999999',
            });

        expect(
          response.status,
        ).toBe(400);

        expect(
          response.body.error,
        ).toBe(
          'VALIDATION_ERROR',
        );
      },
    );

    it(
      'should create patient',
      async () => {
        const {
          accessToken,
        } =
          await loginAsAdmin();

        const response =
          await request(app)
            .post(
              '/api/pacientes',
            )
            .set(
              'Authorization',
              `Bearer ${accessToken}`,
            )
            .send({
              nomeCompleto:
                'Paciente Automatizado',

              cpf:
                TEST_CPF,

              dataNascimento:
                '2000-01-01',

              sexo:
                'NAO_INFORMADO',

              telefone:
                '11999999999',

              email:
                'paciente.automatizado@example.com',
            });

        expect(
          response.status,
        ).toBe(201);

        expect(
          response.body.cpf,
        ).toBe(TEST_CPF);

        expect(
          response.body.ativo,
        ).toBe(true);
      },
    );

    it(
      'should find created patient',
      async () => {
        const {
          accessToken,
        } =
          await loginAsAdmin();

        const listResponse =
          await request(app)
            .get(
              `/api/pacientes?cpf=${TEST_CPF}`,
            )
            .set(
              'Authorization',
              `Bearer ${accessToken}`,
            );

        expect(
          listResponse.status,
        ).toBe(200);

        expect(
          listResponse.body
            .totalElements,
        ).toBeGreaterThanOrEqual(
          1,
        );

        expect(
          listResponse.body
            .content[0]
            .cpf,
        ).toBe(TEST_CPF);
      },
    );

    it(
      'should reject duplicate CPF',
      async () => {
        const {
          accessToken,
        } =
          await loginAsAdmin();

        const response =
          await request(app)
            .post(
              '/api/pacientes',
            )
            .set(
              'Authorization',
              `Bearer ${accessToken}`,
            )
            .send({
              nomeCompleto:
                'Paciente Duplicado',

              cpf:
                TEST_CPF,

              dataNascimento:
                '2000-01-01',

              telefone:
                '11988888888',
            });

        expect(
          response.status,
        ).toBe(409);

        expect(
          response.body.error,
        ).toBe(
          'RESOURCE_CONFLICT',
        );
      },
    );
  },
);