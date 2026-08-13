import type {
  Request,
  Response,
} from 'express';

import {
  unauthorized,
} from '../../shared/errors/errors.js';

import {
  createPatientSchema,
  listPatientsSchema,
  patientIdSchema,
  updatePatientSchema,
} from './patients.schema.js';

import {
  activatePatient,
  createPatient,
  deactivatePatient,
  getPatientById,
  listPatients,
  updatePatient,
} from './patients.service.js';

function getAuthenticatedUserId(
  request: Request,
): bigint {
  if (!request.auth) {
    throw unauthorized();
  }

  try {
    return BigInt(
      request.auth.id,
    );
  } catch {
    throw unauthorized(
      'Identificador do usuário inválido.',
    );
  }
}

function getPatientId(
  request: Request,
): bigint {
  const params =
    patientIdSchema.parse(
      request.params,
    );

  return BigInt(
    params.id,
  );
}

export async function listPatientsController(
  request: Request,
  response: Response,
) {
  const query =
    listPatientsSchema.parse(
      request.query,
    );

  const result =
    await listPatients(
      query,
    );

  return response
    .status(200)
    .json(result);
}

export async function getPatientController(
  request: Request,
  response: Response,
) {
  const patientId =
    getPatientId(
      request,
    );

  const patient =
    await getPatientById(
      patientId,
    );

  return response
    .status(200)
    .json(patient);
}

export async function createPatientController(
  request: Request,
  response: Response,
) {
  const input =
    createPatientSchema
      .parse(
        request.body,
      );

  const userId =
    getAuthenticatedUserId(
      request,
    );

  const patient =
    await createPatient(
      input,
      userId,
    );

  return response
    .status(201)
    .json(patient);
}

export async function updatePatientController(
  request: Request,
  response: Response,
) {
  const patientId =
    getPatientId(
      request,
    );

  const input =
    updatePatientSchema
      .parse(
        request.body,
      );

  const userId =
    getAuthenticatedUserId(
      request,
    );

  const patient =
    await updatePatient(
      patientId,
      input,
      userId,
    );

  return response
    .status(200)
    .json(patient);
}

export async function activatePatientController(
  request: Request,
  response: Response,
) {
  const patientId =
    getPatientId(
      request,
    );

  const userId =
    getAuthenticatedUserId(
      request,
    );

  await activatePatient(
    patientId,
    userId,
  );

  return response
    .status(204)
    .send();
}

export async function deactivatePatientController(
  request: Request,
  response: Response,
) {
  const patientId =
    getPatientId(
      request,
    );

  const userId =
    getAuthenticatedUserId(
      request,
    );

  await deactivatePatient(
    patientId,
    userId,
  );

  return response
    .status(204)
    .send();
}