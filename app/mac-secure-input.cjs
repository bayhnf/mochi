const { execFile } = require('node:child_process');
const path = require('node:path');

/**
 * Extracts the PID holding macOS Secure Event Input from `ioreg` output, if any.
 */
function parseSecureInputPid(output) {
  if (typeof output !== 'string') return null;
  const match = output.match(/"kCGSSessionSecureInputPID"\s*=\s*(\d+)/);
  if (!match) return null;
  const pid = Number(match[1]);
  return Number.isInteger(pid) && pid > 0 ? pid : null;
}

/**
 * Extracts a human-readable app name from `ps -p <pid> -o comm=` output.
 */
function parseAppName(commOutput) {
  if (typeof commOutput !== 'string') return null;
  const trimmed = commOutput.trim();
  if (!trimmed) return null;
  const appMatch = trimmed.match(/\/([^/]+)\.app\//);
  if (appMatch) return appMatch[1];
  return path.basename(trimmed);
}

/**
 * Checks asynchronously whether macOS Secure Input is currently blocking global key hooks.
 */
function detectMacSecureInput(runExec = execFile) {
  return new Promise(resolve => {
    runExec('ioreg', ['-l', '-d', '1', '-w', '0'], { timeout: 1500 }, (err, stdout) => {
      if (err) { resolve(null); return; }
      const pid = parseSecureInputPid(stdout);
      if (!pid) { resolve(null); return; }
      runExec('ps', ['-p', String(pid), '-o', 'comm='], { timeout: 1000 }, (psErr, psOut) => {
        const app = !psErr ? parseAppName(psOut) : null;
        resolve({ pid, app: app || `PID ${pid}` });
      });
    });
  });
}

module.exports = { parseSecureInputPid, parseAppName, detectMacSecureInput };
