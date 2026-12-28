import { defineConfig } from 'cypress';
import htmlReport from 'cypress-mochawesome-reporter/plugin.js';
import { chromeForTesting } from './scripts/browser.mjs';
import { BASE_URL, loadAppConfig } from './scripts/app.mjs';

// Headless Chrome has no GPU: render WebGL on the CPU.
const SOFTWARE_WEBGL = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];

export default defineConfig({
  defaultBrowser: 'chrome-for-testing',
  // One self-contained HTML file for all specs, with the screenshots of any failure.
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    reportDir: 'cypress-report',
    reportPageTitle: 'para-choti E2E',
    charts: true,
    embeddedScreenshots: true,
    inlineAssets: true,
  },
  expose: { app: await loadAppConfig() },
  viewportWidth: 412,
  viewportHeight: 915,
  // Scenes are lazy loaded, fade for 500 ms and may render WebGL on the CPU.
  defaultCommandTimeout: 10_000,
  e2e: {
    baseUrl: BASE_URL,
    setupNodeEvents(on, config) {
      htmlReport(on);
      on('before:browser:launch', (browser, launchOptions) => {
        if (browser.family === 'chromium') {
          launchOptions.args.push(...SOFTWARE_WEBGL);
        }
        return launchOptions;
      });
      // Electron is deprecated as a test browser, so it is not offered.
      const others = config.browsers.filter(({ name }) => !['electron', 'chrome-for-testing'].includes(name));
      return { browsers: [chromeForTesting(), ...others] };
    },
  },
});
