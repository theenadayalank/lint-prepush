/**
 * Splits a command string into argv, honouring single/double quotes and
 * backslash escapes (outside single quotes). No shell expansion is performed.
 */
export function splitCommand(command: string): string[] {
  const args: string[] = [];
  let current = '';
  let inToken = false;
  let quote: '"' | "'" | null = null;

  for (let i = 0; i < command.length; i++) {
    const ch = command[i];

    if (quote) {
      if (ch === quote) {
        quote = null;
      } else if (ch === '\\' && quote === '"' && i + 1 < command.length) {
        current += command[++i];
      } else {
        current += ch;
      }
    } else if (ch === '"' || ch === "'") {
      quote = ch;
      inToken = true;
    } else if (ch === '\\' && i + 1 < command.length) {
      current += command[++i];
      inToken = true;
    } else if (/\s/.test(ch)) {
      if (inToken) {
        args.push(current);
        current = '';
        inToken = false;
      }
    } else {
      current += ch;
      inToken = true;
    }
  }

  if (quote) throw new Error(`Unterminated ${quote} quote in command: ${command}`);
  if (inToken) args.push(current);
  return args;
}

/**
 * Groups items into chunks whose combined length stays under `maxBytes`,
 * to avoid exceeding the OS argument-length limit (E2BIG).
 */
export function chunkByLength(items: string[], maxBytes: number): string[][] {
  const chunks: string[][] = [];
  let current: string[] = [];
  let size = 0;

  for (const item of items) {
    const itemSize = Buffer.byteLength(item) + 1;
    if (current.length > 0 && size + itemSize > maxBytes) {
      chunks.push(current);
      current = [];
      size = 0;
    }
    current.push(item);
    size += itemSize;
  }

  if (current.length > 0) chunks.push(current);
  return chunks.length ? chunks : [[]];
}
