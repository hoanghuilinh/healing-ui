import type { Page } from "@playwright/test"

/**
 * Chờ React nối xong vào trang rồi mới gõ chữ. Trang tải xong (networkidle) chưa chắc đã chạy: trên máy chậm, chữ gõ trước lúc
 * đó không tới được component, hay chen vào trước chữ có sẵn vì React đặt lại vùng chọn của ô nhập.
 * Có cả body: trang chỉ có chữ và link (footer-01, header-03) không có phần nào mang data-slot.
 */
export async function hydrated(page: Page, parts = "body, [data-slot]") {
  await page.waitForFunction((parts) => {
    // React ghi khoá vào phần tử từ lúc còn đang dựng, sau đó mới gắn cả cây vào trang. Gõ trúng khoảng giữa thì chữ bị đặt lại về trống.
    // Chưa gắn thì phần tử, hay một tầng trên nó, còn cờ Placement (2) hoặc Hydrating (4096): React cũng tự hỏi như vậy (getNearestMountedFiber).
    type Fiber = {
      flags: number
      alternate: Fiber | null
      return: Fiber | null
    }
    const joined = new Set<Fiber>()
    const isJoined = (el: Element) => {
      const key = Object.keys(el).find((key) => key.startsWith("__reactFiber"))
      if (!key) return false
      const seen: Fiber[] = []
      let fiber: Fiber | null = (el as unknown as Record<string, Fiber>)[key]!
      while (fiber && !fiber.alternate && !joined.has(fiber)) {
        if (fiber.flags & (2 | 4096)) return false
        seen.push(fiber)
        fiber = fiber.return
      }
      for (const fiber of seen) joined.add(fiber)
      return true
    }
    const all = [...document.querySelectorAll(parts)]
    return all.length > 0 && all.every(isJoined)
  }, parts)
  await page.evaluate(
    () =>
      new Promise((done) =>
        requestAnimationFrame(() =>
          requestAnimationFrame(() => setTimeout(done, 100))
        )
      )
  )
}

/**
 * Chờ trang tải xong và React nối xong vào mọi phần của nó: gọi sau page.goto, trước khi bấm, gõ, rê chuột hay đọc thuộc tính.
 * Chỉ chờ mạng yên thì máy chậm vẫn có lúc bấm vào trang chưa chạy.
 */
export async function ready(page: Page) {
  // Firefox có lần không bao giờ báo mạng đã yên. Chờ 10 giây rồi đi tiếp: việc chính là React đã nối xong, xem ở dưới.
  await page
    .waitForLoadState("networkidle", { timeout: 10_000 })
    .catch(() => {})
  await hydrated(page)
}
