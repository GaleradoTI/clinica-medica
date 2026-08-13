import {
  prisma,
} from '../../database/prisma.js';

import {
  businessRule,
  conflict,
  notFound,
} from '../../shared/errors/errors.js';

import type {
  CreatePatientInput,
  ListPatientsInput,
  UpdatePatientInput,
} from './patients.schema.js';

import {
  normalizeEmail,
  normalizeNumbers,
  normalizeState,
  normalizeText,
} from './utils/normalize.js';

function toDateOnly(
  value: string,
): Date {
  return new Date(
    `${value}T00:00:00.000Z`,
  );
}

function formatDateOnly(
  value: Date,
): string {
  return value
    .toISOString()
    .slice(0, 10);
}

function mapSummary(
  patient: {
    id: bigint;
    nome_completo: string;
    cpf: string;
    data_nascimento: Date;
    sexo: string | null;
    telefone: string;
    email: string | null;
    ativo: boolean;
  },
) {
  return {
    id:
      Number(patient.id),

    nomeCompleto:
      patient.nome_completo,

    cpf:
      patient.cpf,

    dataNascimento:
      formatDateOnly(
        patient.data_nascimento,
      ),

    sexo:
      patient.sexo,

    telefone:
      patient.telefone,

    email:
      patient.email,

    ativo:
      patient.ativo,
  };
}

function mapPatient(
  patient: {
    id: bigint;
    nome_completo: string;
    cpf: string;
    data_nascimento: Date;
    sexo: string | null;
    telefone: string;
    telefone_secundario:
      string | null;
    email: string | null;
    nome_mae: string | null;
    cep: string | null;
    logradouro: string | null;
    numero: string | null;
    complemento: string | null;
    bairro: string | null;
    cidade: string | null;
    estado: string | null;
    observacoes: string | null;
    ativo: boolean;
    criado_em: Date;
    atualizado_em: Date | null;
  },
) {
  return {
    id:
      Number(patient.id),

    nomeCompleto:
      patient.nome_completo,

    cpf:
      patient.cpf,

    dataNascimento:
      formatDateOnly(
        patient.data_nascimento,
      ),

    sexo:
      patient.sexo,

    telefone:
      patient.telefone,

    telefoneSecundario:
      patient
        .telefone_secundario,

    email:
      patient.email,

    nomeMae:
      patient.nome_mae,

    endereco: {
      cep:
        patient.cep,

      logradouro:
        patient.logradouro,

      numero:
        patient.numero,

      complemento:
        patient.complemento,

      bairro:
        patient.bairro,

      cidade:
        patient.cidade,

      estado:
        patient.estado,
    },

    observacoes:
      patient.observacoes,

    ativo:
      patient.ativo,

    criadoEm:
      patient.criado_em
        .toISOString(),

    atualizadoEm:
      patient.atualizado_em
        ?.toISOString() ??
      null,
  };
}

function createData(
  input:
    | CreatePatientInput
    | UpdatePatientInput,
) {
  const address =
    input.endereco;

  return {
    nome_completo:
      input.nomeCompleto
        .trim(),

    cpf:
      normalizeNumbers(
        input.cpf,
      )!,

    data_nascimento:
      toDateOnly(
        input.dataNascimento,
      ),

    sexo:
      input.sexo ??
      null,

    telefone:
      normalizeNumbers(
        input.telefone,
      )!,

    telefone_secundario:
      normalizeNumbers(
        input.telefoneSecundario,
      ),

    email:
      normalizeEmail(
        input.email,
      ),

    nome_mae:
      normalizeText(
        input.nomeMae,
      ),

    cep:
      normalizeNumbers(
        address?.cep,
      ),

    logradouro:
      normalizeText(
        address?.logradouro,
      ),

    numero:
      normalizeText(
        address?.numero,
      ),

    complemento:
      normalizeText(
        address?.complemento,
      ),

    bairro:
      normalizeText(
        address?.bairro,
      ),

    cidade:
      normalizeText(
        address?.cidade,
      ),

    estado:
      normalizeState(
        address?.estado,
      ),

    observacoes:
      normalizeText(
        input.observacoes,
      ),
  };
}

export async function listPatients(
  input: ListPatientsInput,
) {
  const where = {
    ...(input.nome
      ? {
          nome_completo: {
            contains:
              input.nome.trim(),

            mode:
              'insensitive' as const,
          },
        }
      : {}),

    ...(input.cpf
      ? {
          cpf: {
            contains:
              normalizeNumbers(
                input.cpf,
              ) ?? '',
          },
        }
      : {}),

    ...(input.telefone
      ? {
          telefone: {
            contains:
              normalizeNumbers(
                input.telefone,
              ) ?? '',
          },
        }
      : {}),

    ...(input.ativo !==
    undefined
      ? {
          ativo:
            input.ativo,
        }
      : {}),
  };

  const orderByField =
    (() => {
      switch (input.sort) {
        case 'id':
          return 'id';

        case 'cpf':
          return 'cpf';

        case 'dataNascimento':
          return 'data_nascimento';

        case 'criadoEm':
          return 'criado_em';

        default:
          return 'nome_completo';
      }
    })();

  const [
    patients,
    totalElements,
  ] =
    await prisma.$transaction([
      prisma.pacientes.findMany({
        where,

        select: {
          id: true,
          nome_completo: true,
          cpf: true,
          data_nascimento: true,
          sexo: true,
          telefone: true,
          email: true,
          ativo: true,
        },

        skip:
          input.page *
          input.size,

        take:
          input.size,

        orderBy: {
          [orderByField]:
            input.direction,
        },
      }),

      prisma.pacientes.count({
        where,
      }),
    ]);

  const totalPages =
    totalElements === 0
      ? 0
      : Math.ceil(
          totalElements /
            input.size,
        );

  return {
    content:
      patients.map(
        mapSummary,
      ),

    page:
      input.page,

    size:
      input.size,

    totalElements,

    totalPages,

    first:
      input.page === 0,

    last:
      totalPages === 0 ||
      input.page >=
        totalPages - 1,
  };
}

export async function getPatientById(
  patientId: bigint,
) {
  const patient =
    await prisma.pacientes
      .findUnique({
        where: {
          id: patientId,
        },
      });

  if (!patient) {
    throw notFound(
      'Paciente não encontrado.',
    );
  }

  return mapPatient(
    patient,
  );
}

export async function createPatient(
  input: CreatePatientInput,
  userId: bigint,
) {
  const cpf =
    normalizeNumbers(
      input.cpf,
    )!;

  const existingPatient =
    await prisma.pacientes
      .findUnique({
        where: {
          cpf,
        },

        select: {
          id: true,
        },
      });

  if (existingPatient) {
    throw conflict(
      'Já existe um paciente cadastrado com esse CPF.',
    );
  }

  const patient =
    await prisma.pacientes.create({
      data: {
        ...createData(input),

        ativo: true,

        criado_por:
          userId,
      },
    });

  return mapPatient(
    patient,
  );
}

export async function updatePatient(
  patientId: bigint,
  input: UpdatePatientInput,
  userId: bigint,
) {
  const patient =
    await prisma.pacientes
      .findUnique({
        where: {
          id: patientId,
        },

        select: {
          id: true,
        },
      });

  if (!patient) {
    throw notFound(
      'Paciente não encontrado.',
    );
  }

  const cpf =
    normalizeNumbers(
      input.cpf,
    )!;

  const duplicate =
    await prisma.pacientes
      .findFirst({
        where: {
          cpf,

          NOT: {
            id:
              patientId,
          },
        },

        select: {
          id: true,
        },
      });

  if (duplicate) {
    throw conflict(
      'Já existe outro paciente cadastrado com esse CPF.',
    );
  }

  const updatedPatient =
    await prisma.pacientes.update({
      where: {
        id:
          patientId,
      },

      data: {
        ...createData(input),

        atualizado_em:
          new Date(),

        atualizado_por:
          userId,
      },
    });

  return mapPatient(
    updatedPatient,
  );
}

export async function activatePatient(
  patientId: bigint,
  userId: bigint,
) {
  const patient =
    await prisma.pacientes
      .findUnique({
        where: {
          id:
            patientId,
        },

        select: {
          ativo: true,
        },
      });

  if (!patient) {
    throw notFound(
      'Paciente não encontrado.',
    );
  }

  if (patient.ativo) {
    throw businessRule(
      'O paciente já está ativo.',
    );
  }

  await prisma.pacientes.update({
    where: {
      id:
        patientId,
    },

    data: {
      ativo: true,

      atualizado_em:
        new Date(),

      atualizado_por:
        userId,
    },
  });
}

export async function deactivatePatient(
  patientId: bigint,
  userId: bigint,
) {
  const patient =
    await prisma.pacientes
      .findUnique({
        where: {
          id:
            patientId,
        },

        select: {
          ativo: true,
        },
      });

  if (!patient) {
    throw notFound(
      'Paciente não encontrado.',
    );
  }

  if (!patient.ativo) {
    throw businessRule(
      'O paciente já está inativo.',
    );
  }

  /*
   * A regra que impede desativar
   * paciente com agendamento futuro
   * será aplicada quando migrarmos
   * o módulo de agendamentos.
   */

  await prisma.pacientes.update({
    where: {
      id:
        patientId,
    },

    data: {
      ativo: false,

      atualizado_em:
        new Date(),

      atualizado_por:
        userId,
    },
  });
}