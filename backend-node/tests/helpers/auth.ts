import request from 'supertest';

import {
  app,
} from '../../src/app.js';

export async function loginAsAdmin() {
  const response =
    await request(app)
      .post('/api/auth/login')
      .send({
        email:
          'admin@clinica.local',

        senha:
          'Admin@123456',
      });

  if (
    response.status !== 200
  ) {
    throw new Error(
      `Falha ao autenticar ADMIN nos testes. Status: ${response.status}`,
    );
  }

  return {
    accessToken:
      response.body
        .accessToken as string,

    cookies:
      response.headers[
        'set-cookie'
      ],
  };
}