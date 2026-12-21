/** Lists what differs between a `src/data` constant and the values the live API has. */
export function findDrift(label: string, file: readonly string[], present: Set<string>): string[] {
  const listed = new Set(file);
  const missing = [...present].filter((value) => !listed.has(value)).toSorted();
  const stale = file.filter((value) => !present.has(value)).toSorted();

  const problems: string[] = [];
  if (missing.length) problems.push(`${label} MISSING (in API, not listed in src/data): ${missing.join(", ")}`);
  if (stale.length) problems.push(`${label} STALE (listed in src/data, not in API): ${stale.join(", ")}`);
  return problems;
}

/** Reports drift without failing. Raw stderr because Vitest can hide console output of passing tests. */
export function warnDrift(problems: string[]): void {
  for (const problem of problems) process.stderr.write(`::warning::${problem}\n`);
}
