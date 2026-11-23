/** Extracts a numeric dollar amount from UI label text and throws if missing. */
export function parseAmount(text: string | null): number {
  const match = text?.match(/\$([0-9]+(?:\.[0-9]{1,2})?)/);
  if (!match) {
    throw new Error(`Could not read amount from: "${text}"`);
  }
  return Number(match[1]);
}

/** Rounds currency values to 2 decimal places to prevent floating-point drift. */
export function roundToCents(value: number): number {
  return Math.round(value * 100) / 100;
}