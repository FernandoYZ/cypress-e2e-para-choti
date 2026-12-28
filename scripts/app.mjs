// Locates the app under test. Shared by the server script and the Cypress config.
import { existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const HOST = '127.0.0.1';
export const PORT = 5199; // not Vite's default, so a running `npm run dev` never collides
export const BASE_URL = `http://${HOST}:${PORT}`;

const ROOT = fileURLToPath(new URL('..', import.meta.url));

export function appDir() {
  const envFile = join(ROOT, '.env');
  if (!process.env.APP_DIR && existsSync(envFile)) process.loadEnvFile(envFile);
  if (!process.env.APP_DIR) throw new Error('APP_DIR is not set. Copy .env.example to .env.');

  const dir = resolve(ROOT, process.env.APP_DIR.replace(/^~(?=\/|$)/, homedir()));
  if (!existsSync(join(dir, 'src/config.js'))) throw new Error(`para-choti was not found in ${dir}`);
  return dir;
}

/**
 * The app's own config, so the PIN and texts are never duplicated here.
 * Specs run in the browser and only receive JSON, so text functions are resolved now.
 */
export async function loadAppConfig() {
  const { config } = await import(pathToFileURL(join(appDir(), 'src/config.js')).href);
  return JSON.parse(
    JSON.stringify({
      ...config,
      garden: { ...config.garden, after100Days: config.garden.daysLabel(100) },
      cake: {
        ...config.cake,
        title: config.cake.title(config.herName),
        happy: config.cake.happy(config.herName, config.age),
      },
      finale: { ...config.finale, closing: config.finale.closing(config.herName) },
    }),
  );
}
