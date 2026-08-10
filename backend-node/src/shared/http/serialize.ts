export function serialize<T>(
  value: T,
): T {
  return JSON.parse(
    JSON.stringify(
      value,
      (_key, currentValue) => {
        if (
          typeof currentValue ===
          'bigint'
        ) {
          return currentValue.toString();
        }

        return currentValue;
      },
    ),
  ) as T;
}
