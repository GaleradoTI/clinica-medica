import {
  onlyNumbers,
} from './cpf.js';

export function normalizeText(
  value:
    | string
    | null
    | undefined,
): string | null {
  if (
    value === null ||
    value === undefined
  ) {
    return null;
  }

  const normalized =
    value.trim();

  return normalized.length > 0
    ? normalized
    : null;
}

export function normalizeEmail(
  value:
    | string
    | null
    | undefined,
): string | null {
  const normalized =
    normalizeText(value);

  return normalized
    ? normalized.toLowerCase()
    : null;
}

export function normalizeNumbers(
  value:
    | string
    | null
    | undefined,
): string | null {
  const normalized =
    normalizeText(value);

  if (!normalized) {
    return null;
  }

  return onlyNumbers(
    normalized,
  );
}

export function normalizeState(
  value:
    | string
    | null
    | undefined,
): string | null {
  const normalized =
    normalizeText(value);

  return normalized
    ? normalized.toUpperCase()
    : null;
}