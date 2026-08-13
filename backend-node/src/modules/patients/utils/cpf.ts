export function onlyNumbers(
  value: string,
): string {
  return value.replace(/\D/g, '');
}

export function isValidCpf(
  value: string,
): boolean {
  const cpf =
    onlyNumbers(value);

  if (cpf.length !== 11) {
    return false;
  }

  if (/^(\d)\1{10}$/.test(cpf)) {
    return false;
  }

  function calculateDigit(
    base: string,
    initialWeight: number,
  ): number {
    let sum = 0;

    for (
      let index = 0;
      index < base.length;
      index += 1
    ) {
      sum +=
        Number(base[index]) *
        (initialWeight - index);
    }

    const remainder =
      sum % 11;

    return remainder < 2
      ? 0
      : 11 - remainder;
  }

  const firstDigit =
    calculateDigit(
      cpf.substring(0, 9),
      10,
    );

  const secondDigit =
    calculateDigit(
      cpf.substring(0, 10),
      11,
    );

  return (
    firstDigit ===
      Number(cpf[9]) &&
    secondDigit ===
      Number(cpf[10])
  );
}