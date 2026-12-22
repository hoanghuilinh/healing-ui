import { defineConfig, devices } from "@playwright/test"

const PORT = 3100
// Có lệnh riêng: pnpm test:visual, pnpm test:shots.
const OWN_COMMAND = ["**/visual.spec.ts", "**/shots.spec.ts"]

export default defineConfig({
  testDir: "tests",
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    // Máy cloud của Claude có sẵn Chromium: đặt PW_CHROMIUM_PATH=/opt/pw-browsers/chromium.
    launchOptions: process.env.PW_CHROMIUM_PATH
      ? { executablePath: process.env.PW_CHROMIUM_PATH }
      : {},
  },
  // behavior gom mọi file còn lại nên file test mới tự chạy trên CI (pnpm test:a11y), không cần khai báo.
  // Giữ tên "chromium" cho visual: tên project nằm trong tên ảnh gốc.
  projects: [
    { name: "chromium", testMatch: OWN_COMMAND, use: { ...devices["Desktop Chrome"] } },
    { name: "behavior", testIgnore: OWN_COMMAND, use: { ...devices["Desktop Chrome"] } },
  ],
  webServer: {
    command: `pnpm start --port ${PORT}`,
    port: PORT,
    reuseExistingServer: !process.env.CI,
  },
})
