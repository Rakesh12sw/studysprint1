const MAX_NAME_LENGTH = 100;

export type Validated = { ok: true; value: string } | { ok: false; error: string };

export function validateDeckName(input: unknown): Validated {
  const value = typeof input === "string" ? input.trim() : "";
  if (!value) return { ok: false, error: "Enter a deck name." };
  // Spread counts an emoji as one character, like Postgres does.
  if ([...value].length > MAX_NAME_LENGTH) {
    return { ok: false, error: `Deck names can be at most ${MAX_NAME_LENGTH} characters.` };
  }
  return { ok: true, value };
}
