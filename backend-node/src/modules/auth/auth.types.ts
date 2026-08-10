export const USER_ROLES = [
  'ADMIN',
  'RECEPCIONISTA',
  'MEDICO',
] as const;

export type UserRole =
  (typeof USER_ROLES)[number];

export type AuthenticatedUser = {
  id: string;
  nome: string;
  email: string;
  perfil: UserRole;
};