import type { Locator, Page } from "@playwright/test"

import { settled } from "./settled"

/** Màu thật của một token trong giao diện đang bật (nền trong suốt nếu token không có), để so với màu đo được. */
export const token = (page: Page, name: string) =>
  page.evaluate((n) => {
    const probe = document.createElement("div")
    probe.style.background = `var(${n})`
    probe.style.forcedColorAdjust = "none" // tương phản cao: lấy màu của token, không phải màu hệ thống thay vào
    document.body.append(probe)
    const color = getComputedStyle(probe).backgroundColor
    probe.remove()
    return color
  }, name)

/** Màu nền sau khi chuyển màu xong: đo ngay sau khi trỏ thì còn thấy màu cũ, test đạt mà không kiểm được gì. */
export async function background(el: Locator) {
  await settled(el)
  return el.evaluate((node) => getComputedStyle(node).backgroundColor)
}

/** Màu chữ sau khi chuyển màu xong. */
export async function textColor(el: Locator) {
  await settled(el)
  return el.evaluate((node) => getComputedStyle(node).color)
}
