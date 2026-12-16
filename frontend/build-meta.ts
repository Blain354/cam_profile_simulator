import { execFileSync, execSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { join } from 'node:path'

type Env = Record<string, string | undefined>

const runGit = (cmd: string) => {
  try { return execSync(cmd, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim() } catch { return '' }
}

/** Version calculée depuis l'historique de main (scripts/app-version.mjs, skill versionner-app). */
const runAppVersion = (git = runGit) => {
  const top = git('git rev-parse --show-toplevel')
  const script = top ? join(top, 'scripts', 'app-version.mjs') : ''
  if (!script || !existsSync(script)) return ''
  try {
    return execFileSync(process.execPath, [script, '--repo', top], { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim()
  } catch { return '' }
}

/**
 * Build data shown by the footer. Docker builds have no .git, so the deploy
 * passes APP_VERSION / APP_COMMIT / APP_COMMIT_DATE as build args; local builds
 * compute the version from git (scripts/app-version.mjs) and read the commit.
 * package.json stays at 0.0.0: the footer shows it only when both paths failed.
 */
export function buildDefines(env: Env = process.env, pkgVersion = '0.0.0', git = runGit, appVersion = () => runAppVersion(git)) {
  return {
    __APP_VERSION__: JSON.stringify(env.APP_VERSION || appVersion() || pkgVersion),
    __APP_COMMIT__: JSON.stringify(env.APP_COMMIT || git('git rev-parse --short HEAD')),
    __APP_COMMIT_DATE__: JSON.stringify(env.APP_COMMIT_DATE || git('git log -1 --format=%cs')),
  }
}
