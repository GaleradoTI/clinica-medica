import {
  z,
} from 'zod';

import {
  isValidCpf,
  onlyNumbers,
} from './utils/cpf.js';

const optionalText =
  (max: number) =>
    z
      .string()
      .trim()
      .max(max)
      .optional()
      .nullable();

const addressSchema =
  z.object({
    cep: z
      .string()
      .optional()
      .nullable()
      .refine(
        (value) => {
          if (
            !value ||
            value.trim() === ''
          ) {
            return true;
          }

          return (
            onlyNumbers(value)
              .length === 8
          );
        },
        {
          message:
            'O CEP deve possuir oito números.',
        },
      ),

    logradouro:
      optionalText(180),

    numero:
      optionalText(20),

    complemento:
      optionalText(100),

    bairro:
      optionalText(100),

    cidade:
      optionalText(100),

    estado: z
      .string()
      .optional()
      .nullable()
      .refine(
        (value) => {
          if (
            !value ||
            value.trim() === ''
          ) {
            return true;
          }

          return /^[A-Za-z]{2}$/
            .test(
              value.trim(),
            );
        },
        {
          message:
            'O estado deve possuir duas letras.',
        },
      ),
  });

const patientBaseSchema =
  z.object({
    nomeCompleto: z
      .string()
      .trim()
      .min(
        1,
        'O nome completo é obrigatório.',
      )
      .max(180),

    cpf: z
      .string()
      .trim()
      .min(
        1,
        'O CPF é obrigatório.',
      )
      .refine(
        isValidCpf,
        {
          message:
            'O CPF informado é inválido.',
        },
      ),

    dataNascimento: z
      .string()
      .min(
        1,
        'A data de nascimento é obrigatória.',
      )
      .refine(
        (value) => {
          const date =
            new Date(
              `${value}T00:00:00.000Z`,
            );

          return (
            !Number.isNaN(
              date.getTime(),
            ) &&
            date <= new Date()
          );
        },
        {
          message:
            'A data de nascimento não pode ser futura.',
        },
      ),

    sexo: z
      .enum([
        'FEMININO',
        'MASCULINO',
        'NAO_INFORMADO',
      ])
      .optional()
      .nullable(),

    telefone: z
      .string()
      .trim()
      .min(
        1,
        'O telefone é obrigatório.',
      )
      .max(20),

    telefoneSecundario:
      optionalText(20),

    email: z
      .string()
      .trim()
      .email(
        'O e-mail informado é inválido.',
      )
      .max(180)
      .optional()
      .nullable()
      .or(
        z.literal(''),
      ),

    nomeMae:
      optionalText(180),

    endereco:
      addressSchema
        .optional()
        .nullable(),

    observacoes:
      optionalText(5000),
  });

export const createPatientSchema =
  patientBaseSchema;

export const updatePatientSchema =
  patientBaseSchema;

export const patientIdSchema =
  z.object({
    id: z
      .string()
      .regex(
        /^\d+$/,
        'Identificador inválido.',
      ),
  });

export const listPatientsSchema =
  z.object({
    nome: z
      .string()
      .trim()
      .optional(),

    cpf: z
      .string()
      .trim()
      .optional(),

    telefone: z
      .string()
      .trim()
      .optional(),

    ativo: z
      .enum([
        'true',
        'false',
      ])
      .optional()
      .transform(
        (value) => {
          if (
            value === undefined
          ) {
            return undefined;
          }

          return (
            value === 'true'
          );
        },
      ),

    page: z.coerce
      .number()
      .int()
      .min(0)
      .default(0),

    size: z.coerce
      .number()
      .int()
      .min(1)
      .max(100)
      .default(20),

    sort: z
      .enum([
        'id',
        'nomeCompleto',
        'cpf',
        'dataNascimento',
        'criadoEm',
      ])
      .default(
        'nomeCompleto',
      ),

    direction: z
      .enum([
        'asc',
        'desc',
      ])
      .default('asc'),
  });

export type CreatePatientInput =
  z.infer<
    typeof createPatientSchema
  >;

export type UpdatePatientInput =
  z.infer<
    typeof updatePatientSchema
  >;

export type ListPatientsInput =
  z.infer<
    typeof listPatientsSchema
  >;