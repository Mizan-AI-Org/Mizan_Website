/** Lists every text that a translation lacks, compared with the English reference. */
export function missingTexts(ref: unknown, other: unknown, path = ''): string[] {
  if (typeof ref !== typeof other || Array.isArray(ref) !== Array.isArray(other)) return [`${path}: missing`];
  if (typeof ref === 'string') {
    return ref.trim() && !(other as string).trim() && !/\.(fixed|prefix|suffix)$/.test(path) ? [`${path}: empty`] : [];
  }
  if (!ref || typeof ref !== 'object') return [];
  const a = ref as Record<string, unknown>;
  const b = other as Record<string, unknown>;
  const extra = Object.keys(b).filter((k) => !(k in a));
  return [
    ...extra.map((k) => `${path}.${k}: not in English`),
    ...Object.keys(a).flatMap((k) => missingTexts(a[k], b[k], `${path}.${k}`)),
  ];
}
