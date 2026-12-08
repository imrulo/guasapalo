import { defineConfig, devices } from "@playwright/test";

const local = "http://127.0.0.1:3100";
const remote = process.env.SMOKE_BASE_URL;

export default defineConfig({
  testDir: "./tests/smoke",
  forbidOnly: true,
  use: {
    baseURL: remote ?? local,
    serviceWorkers: "block",
    storageState: process.env.SMOKE_STORAGE_STATE,
  },
  projects: [
    { name: "escritorio", use: { ...devices["Desktop Chrome"] } },
    { name: "móvil", use: { ...devices["Pixel 7"], defaultBrowserType: "chromium" } },
  ],
  webServer: remote ? undefined : {
    command: "npm run start -- --hostname 127.0.0.1 --port 3100",
    url: local,
    reuseExistingServer: false,
  },
});
