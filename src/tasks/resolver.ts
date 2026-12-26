import { resolve } from 'node:path';
import micromatch from 'micromatch';
import type { CommandList, ResolvedTask } from '../types.ts';

const cwd = process.cwd();

// Splits on commas outside braces (nested braces are not supported):
//   "*.{js,ts}"  -> ["*.{js,ts}"]
//   "*.js,*.ts"  -> ["*.js", "*.ts"]
const PATTERN_SEPARATOR = /,(?![^{}]*\})/;

export function resolveFileLists(
  tasks: Record<string, CommandList>,
  committedFiles: string[],
): ResolvedTask[] {
  return Object.entries(tasks).map(([fileFormat, commandList]) => {
    const patterns = fileFormat.split(PATTERN_SEPARATOR).map((p) => p.trim());
    const fileList = micromatch(committedFiles, patterns, {
      matchBase: patterns.every((p) => !p.includes('/')),
      dot: true,
    }).map((file) => resolve(cwd, file));

    return { fileFormat, commandList, fileList };
  });
}
