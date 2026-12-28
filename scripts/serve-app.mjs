// Starts the app's own Vite dev server. `?scene=N` only exists in development mode.
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { appDir, HOST, PORT } from './app.mjs';

const cwd = appDir();
const vite = join(cwd, 'node_modules/vite/bin/vite.js');
if (!existsSync(vite)) throw new Error(`Run "npm ci" in ${cwd} first.`);

const server = spawn(process.execPath, [vite, '--host', HOST, '--port', String(PORT), '--strictPort'], {
  cwd,
  stdio: 'inherit',
});
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => server.kill(signal));
server.on('exit', (code) => process.exit(code ?? 0));
