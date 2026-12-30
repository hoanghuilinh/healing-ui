import { writeFile } from "node:fs/promises"

import type { Page, TestInfo } from "@playwright/test"

type Logged = Window & { __events?: string[] }

/**
 * Ghi lại sự kiện của thẻ audio, video cùng phím gõ và cú bấm, đúng thứ tự trang nhận được. Ca đỏ thì nhật ký nằm cạnh ảnh chụp
 * (events.txt trong test-results): trình tự hiếm ở máy CI bận thường không dựng lại được ở máy khác.
 * Gọi trong test.beforeEach, trước page.goto; saveEvents gọi trong test.afterEach.
 */
export function logEvents(page: Page) {
  return page.addInitScript(() => {
    const log: string[] = []
    ;(window as Logged).__events = log
    const types =
      "play playing pause seeking seeked ended waiting error timeupdate canplay emptied loadedmetadata keydown input click"
    for (const type of types.split(" "))
      window.addEventListener(
        type,
        (event) => {
          const at = `${Math.round(performance.now())} ${type}${event.isTrusted ? "" : " (giả)"}`
          const el = event.target
          if (el instanceof HTMLMediaElement)
            log.push(
              `${at} t=${el.currentTime} paused=${el.paused} ended=${el.ended} seeking=${el.seeking} readyState=${el.readyState}`
            )
          else if (el instanceof Element)
            log.push(
              `${at} ${event instanceof KeyboardEvent ? event.key : ""} ${el.tagName} ${el.getAttribute("aria-label") ?? ""}`
            )
          if (log.length > 600) log.splice(0, 200)
        },
        true
      )
  })
}

export async function saveEvents(page: Page, info: TestInfo) {
  if (info.status === info.expectedStatus) return
  const log = await page
    .evaluate(() => (window as Logged).__events ?? [])
    .catch(() => ["trang đã đóng"])
  await writeFile(info.outputPath("events.txt"), log.join("\n"))
}
