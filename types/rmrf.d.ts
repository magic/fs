export function rmrf(
  dir: string,
  rmrfOptions?: import('node:fs').RmOptions & {
    dryRun?: boolean
  },
): Promise<boolean | undefined>
