export const PATIENT_SEXES = [
  'FEMININO',
  'MASCULINO',
  'NAO_INFORMADO',
] as const;

export type PatientSex =
  (typeof PATIENT_SEXES)[number];

export const PATIENT_SORT_FIELDS = [
  'id',
  'nomeCompleto',
  'cpf',
  'dataNascimento',
  'criadoEm',
] as const;

export type PatientSortField =
  (typeof PATIENT_SORT_FIELDS)[number];

export type SortDirection =
  | 'asc'
  | 'desc';