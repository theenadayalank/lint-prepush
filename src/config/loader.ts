import chalk from 'chalk';
import { cosmiconfig } from 'cosmiconfig';
import { configSchema, type LintPrepushConfig } from './schema.ts';

function getWarnings({ tasks }: LintPrepushConfig, verbose: unknown): string[] {
  const warnings: string[] = [];
  const entries = Object.entries(tasks);

  if (entries.length === 0) {
    warnings.push('No "tasks" configured, so nothing will be checked.');
  }
  for (const [pattern, list] of entries) {
    const commands = Array.isArray(list) ? list : list.concurrent;
    if (commands.length === 0) {
      warnings.push(`No commands for "${pattern}", so these files will not be checked.`);
    }
  }
  if (verbose !== undefined && !['true', 'false'].includes(String(verbose))) {
    warnings.push('"verbose" should be true or false, so it has been turned off.');
  }

  return warnings;
}

export async function loadConfig(): Promise<LintPrepushConfig> {
  const explorer = cosmiconfig('lint-prepush');
  const result = await explorer.search();

  if (!result?.config) {
    throw new Error(
      'No lint-prepush configuration found.\n' +
        'Add a "lint-prepush" key to package.json or create a .lint-prepushrc file.',
    );
  }

  const parsed = configSchema.safeParse(result.config);

  if (!parsed.success) {
    const issues = parsed.error.issues
      .map((i) => `  ${i.path.join('.') || 'root'}: ${i.message}`)
      .join('\n');
    throw new Error(`Invalid lint-prepush configuration:\n${issues}`);
  }

  for (const warning of getWarnings(parsed.data, result.config.verbose)) {
    console.warn(chalk.yellow(`\n⚠️  ${warning}`));
  }

  return parsed.data;
}
