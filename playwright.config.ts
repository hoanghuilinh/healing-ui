import { defineConfig, devices } from "@playwright/test"

const PORT = 3100
// Có lệnh riêng: pnpm test:visual, pnpm test:shots.
const OWN_COMMAND = ["**/visual.spec.ts", "**/shots.spec.ts"]

const LAUNCH = process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : {}

export default defineConfig({
  testDir: "tests",
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    // Máy cloud của Claude có sẵn Chromium: đặt PW_CHROMIUM_PATH=/opt/pw-browsers/chromium.
    launchOptions: LAUNCH,
  },
  // behavior gom mọi file còn lại nên file test mới tự chạy trên CI (pnpm test:a11y), không cần khai báo.
  // Giữ tên "chromium" cho visual: tên project nằm trong tên ảnh gốc.
  projects: [
    { name: "chromium", testMatch: OWN_COMMAND, use: { ...devices["Desktop Chrome"] } },
    {
      name: "behavior",
      testIgnore: OWN_COMMAND,
      // Test nào cũng tự mở trang riêng nên chạy song song được; CI chia đều cho các shard theo số test, không theo tệp.
      fullyParallel: true,
      use: {
        ...devices["Desktop Chrome"],
        // Font hinting mỗi máy một kiểu (CI là full) làm chữ rộng hẹp khác nhau, xuống dòng khác, chiều cao đo lệch 20 đến 56 px.
        // Tắt để máy nào cũng đo như nhau. Visual giữ nguyên vì ảnh gốc chụp với hinting của CI.
        launchOptions: { ...LAUNCH, args: ["--font-render-hinting=none"] },
      },
    },
    // Cùng bộ test, chạy trên bộ máy của Safari và trên Firefox. Màn hình 1x như Chrome để các phép đo từng điểm ảnh dùng chung.
    {
      name: "webkit",
      testIgnore: OWN_COMMAND,
      fullyParallel: true,
      use: { ...devices["Desktop Safari"], deviceScaleFactor: 1, launchOptions: {} },
    },
    {
      name: "firefox",
      testIgnore: OWN_COMMAND,
      fullyParallel: true,
      use: { ...devices["Desktop Firefox"], launchOptions: {} },
    },
  ],
  webServer: {
    command: `pnpm start --port ${PORT}`,
    port: PORT,
    reuseExistingServer: !process.env.CI,
  },
})
