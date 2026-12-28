import { defineConfig } from 'cypress';
import { BASE_URL, loadAppConfig } from './scripts/app.mjs';

// Headless browsers have no GPU: render WebGL on the CPU. Electron ignores launch
// arguments, so package.json passes it the same flags through an environment variable.
const SOFTWARE_WEBGL = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];

export default defineConfig({
  expose: { app: await loadAppConfig() },
  viewportWidth: 412,
  viewportHeight: 915,
  // Scenes are lazy loaded, fade for 500 ms and may render WebGL on the CPU.
  defaultCommandTimeout: 10_000,
  e2e: {
    baseUrl: BASE_URL,
    setupNodeEvents(on) {
      on('before:browser:launch', (browser, launchOptions) => {
        if (browser.family === 'chromium' && browser.name !== 'electron') {
          launchOptions.args.push(...SOFTWARE_WEBGL);
        }
        return launchOptions;
      });
    },
  },
});
