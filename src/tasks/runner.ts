import { Listr, type ListrTask } from 'listr2';
import { execTask } from './executor.ts';
import { resolveFileLists } from './resolver.ts';
import type { LintPrepushConfig, RunOptions } from '../types.ts';

type Ctx = Record<string, never>;

export function createRunner(
  config: LintPrepushConfig,
  committedFiles: string[],
  options: RunOptions,
): Listr<Ctx> {
  const resolved = resolveFileLists(config.tasks, committedFiles);

  const tasks: ListrTask<Ctx>[] = resolved.map(({ fileFormat, commandList, fileList }) => {
    const isConcurrent = !Array.isArray(commandList);
    const commands = isConcurrent ? commandList.concurrent : commandList;

    return {
      title: `Checking ${fileFormat} files`,
      skip: () => {
        if (commands.length === 0) return `No commands for ${fileFormat} files`;
        return fileList.length === 0 ? `No ${fileFormat} files found` : false;
      },
      task: (_, task) =>
        task.newListr(
          commands.map((command) => ({
            title: command,
            task: (__, t) => execTask({ command, fileList, task: t, options }),
          })),
          { exitOnError: true, concurrent: isConcurrent },
        ),
    };
  });

  return new Listr<Ctx>(tasks, {
    exitOnError: false,
    concurrent: true,
    collectErrors: 'full',
    rendererOptions: { collapseSubtasks: false },
  });
}
