export function isFilled(value: unknown): value is string {
  return typeof value === "string" && value.trim() !== "";
}

export function optionalText(value: unknown): string | undefined {
  return isFilled(value) ? value.trim() : undefined;
}
