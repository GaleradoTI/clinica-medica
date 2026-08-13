import {
  Router,
} from 'express';

import {
  authenticate,
} from '../../middlewares/authenticate.js';

import {
  authorize,
} from '../../middlewares/authorize.js';

import {
  asyncHandler,
} from '../../shared/http/asyncHandler.js';

import {
  activatePatientController,
  createPatientController,
  deactivatePatientController,
  getPatientController,
  listPatientsController,
  updatePatientController,
} from './patients.controller.js';

export const patientsRouter =
  Router();

patientsRouter.use(
  authenticate,
);

patientsRouter.get(
  '/',
  authorize(
    'ADMIN',
    'RECEPCIONISTA',
    'MEDICO',
  ),
  asyncHandler(
    listPatientsController,
  ),
);

patientsRouter.get(
  '/:id',
  authorize(
    'ADMIN',
    'RECEPCIONISTA',
    'MEDICO',
  ),
  asyncHandler(
    getPatientController,
  ),
);

patientsRouter.post(
  '/',
  authorize(
    'ADMIN',
    'RECEPCIONISTA',
  ),
  asyncHandler(
    createPatientController,
  ),
);

patientsRouter.put(
  '/:id',
  authorize(
    'ADMIN',
    'RECEPCIONISTA',
  ),
  asyncHandler(
    updatePatientController,
  ),
);

patientsRouter.patch(
  '/:id/ativar',
  authorize(
    'ADMIN',
    'RECEPCIONISTA',
  ),
  asyncHandler(
    activatePatientController,
  ),
);

patientsRouter.patch(
  '/:id/desativar',
  authorize(
    'ADMIN',
    'RECEPCIONISTA',
  ),
  asyncHandler(
    deactivatePatientController,
  ),
);