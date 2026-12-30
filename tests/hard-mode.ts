import {
  chromium,
  firefox,
  webkit,
  type BrowserContext,
  type LaunchOptions,
  type Page,
} from "@playwright/test"

/**
 * Bài thử nhìn trang giữa lúc một thứ đang mở hay đang khép thì xanh trên máy nhanh, đỏ trên máy chậm. Mỗi chế độ kéo dài một trong những
 * lúc đó để tìm ra trước CI: HARD=closing pnpm test:a11y [tệp], hoặc workflow "Chạy tay" (CONTRIBUTING.md). hard-mode.spec.ts xem chế độ có
 * tác dụng thật.
 */
const MODES: Record<string, (context: BrowserContext) => unknown> = {
  /** Phần đã khép xong (khung nổi, panel của tab, câu báo lỗi) còn ở lại trang cho đủ 1,2 giây. Chuyển động thật của nó giữ nguyên. */
  closing: (context) =>
    context.addInitScript(() => {
      const sheet = new CSSStyleSheet()
      sheet.replaceSync(
        `@keyframes hard-closing { to { --hard-closing: 1 } }
        [data-ending-style] { animation: hard-closing 1.2s !important }`
      )
      document.adoptedStyleSheets = [sheet]
    }),

  /** Trang đứng hình 3 giây ngay khi khung nổi đầu tiên hiện ra. */
  freeze: (context) =>
    context.addInitScript(() => {
      const POPUP =
        "[role=dialog], [role=alertdialog], [role=menu], [role=listbox], [role=tooltip], [data-sonner-toast]"
      // Giữ lại đồng hồ thật: bài thử có thể thay đồng hồ của trang (page.clock).
      const now = performance.now.bind(performance)
      const nextFrame = requestAnimationFrame.bind(window)
      const later = setTimeout.bind(window)
      const freeze = () => {
        const end = now() + 3000
        while (now() < end);
      }
      const watch = new MutationObserver((records) => {
        // Khung có sẵn trong HTML không tính: chờ trang tải xong.
        if (document.readyState !== "complete") return
        const opened = records.some(({ addedNodes }) =>
          Array.from(addedNodes).some(
            (node) =>
              node instanceof Element &&
              (node.matches(POPUP) || node.querySelector(POPUP))
          )
        )
        if (!opened) return
        watch.disconnect()
        nextFrame(() => later(freeze))
      })
      watch.observe(document, { childList: true, subtree: true })
    }),

  /** Giữ chuột 90 ms, giữ phím 50 ms như người thật. Playwright vốn nhấn rồi nhả liền. */
  press: (context) => context.on("page", holdLikeAPerson),

  /** Trang chạy chậm đi bốn lần. Chỉ Chrome làm được. */
  slow: (context) =>
    context.on("page", async (page) => {
      const session = await context.newCDPSession(page)
      await session.send("Emulation.setCPUThrottlingRate", { rate: 4 })
    }),

  /**
   * Mỗi thao tác của bài thử (mở trang, bấm, gõ, động chuột) xong thì nghỉ thêm 0,7 giây: chữ "Đã chép", toast, phim mẫu 12 giây đã hết
   * trước lúc bài thử tới xem. Bài đo tốc độ vuốt, kéo thì đỏ là đúng.
   */
  late: () => {},
}
const LAUNCH: Record<string, LaunchOptions> = { late: { slowMo: 700 } }

const held = new Set<unknown>()

/** Thêm quãng giữ vào mọi lần bấm mà bài thử không tự đặt. `at`: tuỳ chọn là tham số thứ mấy của hàm. */
function holdLikeAPerson(page: Page) {
  const hold = (target: object, method: string, at: number, delay: number) => {
    const proto = Object.getPrototypeOf(target)
    const press = proto[method]
    if (held.has(press)) return
    proto[method] = function (...args: unknown[]) {
      args[at] = { delay, ...(args[at] as object) }
      return press.apply(this, args)
    }
    held.add(proto[method])
  }
  hold(page.locator("html"), "click", 0, 90)
  hold(page.locator("html"), "dblclick", 0, 90)
  hold(page.locator("html"), "press", 1, 50)
  hold(page.mouse, "click", 2, 90)
  hold(page.mouse, "dblclick", 2, 90)
  hold(page.keyboard, "press", 1, 50)
}

/** Giới hạn thời gian của một ca, tính bằng mili giây. Chạy ở chế độ làm khó thì được gấp bốn. */
export const seconds = (n: number) => n * 1000 * (process.env.HARD ? 4 : 1)

/** playwright.config.ts gọi ở mọi tiến trình chạy thử. */
export function hardMode(name: string | undefined) {
  if (!name) return
  const prepare = MODES[name]
  if (!prepare)
    throw new Error(
      `Không có HARD=${name}. Có: ${Object.keys(MODES).join(", ")}`
    )
  for (const type of [chromium, firefox, webkit]) {
    const launch = type.launch.bind(type)
    type.launch = async (options) => {
      const browser = await launch({ ...options, ...LAUNCH[name] })
      const open = browser.newContext.bind(browser)
      browser.newContext = async (options) => {
        const context = await open(options)
        await prepare(context)
        return context
      }
      return browser
    }
  }
}
