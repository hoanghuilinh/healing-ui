import { defineConfig, devices } from "@playwright/test"
import { hardMode } from "./tests/hard-mode"

const PORT = 3100
// HARD=closing, freeze, press, slow, late: kéo dài những lúc máy chậm hay làm bài thử đỏ (tests/hard-mode.ts). Mỗi ca được thêm thời gian.
hardMode(process.env.HARD)
const seconds = (n: number) => n * 1000 * (process.env.HARD ? 4 : 1)
const specs = (...names: string[]) => names.map((name) => `**/${name}.spec.ts`)
// Có lệnh riêng: pnpm test:visual, pnpm test:shots.
const OWN_COMMAND = specs("visual", "shots")
// axe đọc cây phần tử nên kết quả không tuỳ trình duyệt: chạy trên Chrome là đủ.
const AXE = specs("a11y", "a11y-open")
// Quét từng trang của cả website, mỗi trình duyệt hơn 40 phút trên máy 4 nhân: Safari, Firefox chỉ quét khi cần (.github/workflows/pages.yml).
const PAGES = specs("first-paint", "focus-visible", "forced-colors", "reflow", "rtl-mirror", "text-spacing")

// Chrome trên Linux có lúc đứng vĩnh viễn: việc tô hình chạy nền xong đúng lúc máy bận thì việc kế tiếp không bao giờ được gọi
// (cc/raster/categorized_worker_pool.cc, có ở mọi bản từ 158 tới 162; docs/lessons.md, 30/12/2026). Cờ này để trình duyệt thử
// không tô trước phần chưa cuộn tới, nên không vấp. Bỏ cờ khi Chromium sửa lỗi đó.
const LAUNCH = {
  args: ["--disable-best-effort-tasks"],
  ...(process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : {}),
}

export default defineConfig({
  testDir: "tests",
  timeout: seconds(30),
  // github: dòng lỗi hiện ngay trên PR. list: thời gian từng ca trong nhật ký.
  reporter: process.env.CI ? [["github"], ["list"]] : "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    // Máy cloud của Claude có sẵn Chromium: đặt PW_CHROMIUM_PATH=/opt/pw-browsers/chromium.
    launchOptions: LAUNCH,
    screenshot: "only-on-failure",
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
        launchOptions: { ...LAUNCH, args: [...LAUNCH.args, "--font-render-hinting=none"] },
      },
    },
    // Cùng bộ test, chạy trên WebKit (bộ máy của Safari) và Firefox. Màn hình 1x như Chrome để các phép đo từng điểm ảnh dùng chung.
    // Ca mang nhãn @chromium cần thứ chỉ Chrome có: giả ngón tay, bộ gõ, hất chuột bằng CDP, hoặc một tính năng riêng của nó.
    ...(["webkit", "firefox"] as const).flatMap((name) => {
      const shared = {
        fullyParallel: true,
        grepInvert: /@chromium/,
        // WebKit trên CI đứng hình 3 đến 6 giây ở lần vẽ đầu của mỗi trình duyệt vừa mở: khung nổi nào cũng treo tới lúc đó.
        expect: { timeout: 15_000 },
        use: {
          ...devices[name === "webkit" ? "Desktop Safari" : "Desktop Firefox"],
          deviceScaleFactor: 1,
          launchOptions: {},
        },
      }
      return [
        // Trên CI hai bộ máy này chậm hơn Chrome hai, ba lần: ca dài cần quá 30 giây mặc định.
        { ...shared, name, timeout: seconds(60), testIgnore: [...OWN_COMMAND, ...AXE, ...PAGES] },
        {
          ...shared,
          name: `${name}-pages`,
          testMatch: PAGES,
          // Trang dài chụp hàng trăm ảnh, WebKit chụp chậm hơn Chrome: Color picker, Event calendar mất khoảng một phút rưỡi trên CI.
          timeout: seconds(180),
          // Playwright chưa giả được chế độ tương phản cao trong WebKit.
          testIgnore: name === "webkit" ? specs("forced-colors") : [],
        },
      ]
    }),
  ],
  webServer: {
    command: `pnpm start --port ${PORT}`,
    port: PORT,
    reuseExistingServer: !process.env.CI,
  },
})
