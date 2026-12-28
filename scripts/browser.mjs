// Chrome for Testing, pinned and kept inside the project so every run uses the same browser.
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Browser, computeExecutablePath, install } from '@puppeteer/browsers';

const VERSION = '159.0.8154.112';
const options = {
  browser: Browser.CHROME,
  buildId: VERSION,
  cacheDir: fileURLToPath(new URL('../.browsers', import.meta.url)),
};

/** Browser entry for the Cypress config. */
export function chromeForTesting() {
  const path = computeExecutablePath(options);
  if (!existsSync(path)) throw new Error('Chrome for Testing is missing. Run "pnpm browser:install".');
  return {
    name: 'chrome-for-testing',
    channel: 'stable',
    family: 'chromium',
    displayName: 'Chrome for Testing',
    version: VERSION,
    majorVersion: VERSION.split('.')[0],
    path,
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await install(options);
  console.log(`Chrome for Testing ${VERSION} is ready.`);
}
