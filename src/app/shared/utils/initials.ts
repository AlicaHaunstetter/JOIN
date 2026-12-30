/**
 * Returns the initials of a name.
 * @param name - Full name, e.g. "Sofia Müller".
 * @returns One or two uppercase letters, e.g. "SM".
 */
export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  const first = parts[0].charAt(0).toUpperCase();
  if (parts.length === 1) {
    return first;
  }
  return first + parts[parts.length - 1].charAt(0).toUpperCase();
}
