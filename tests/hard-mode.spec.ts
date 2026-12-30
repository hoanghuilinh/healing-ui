import { expect, test, type Page } from "@playwright/test"

import { ready } from "./hydrated"
import { settled } from "./settled"

// Chỉ có khi chạy với HARD=… (hard-mode.ts): chế độ đó phải có tác dụng thật, không thì cả lượt xanh cũng chẳng nói lên điều gì.

async function popover(page: Page) {
  await page.goto("/docs/components/popover")
  await ready(page)
  return {
    opener: page
      .locator("section[aria-labelledby=examples] [aria-haspopup=dialog]")
      .first(),
    popup: page.locator("[data-slot=popover-content]"),
  }
}

/** Lần nhấn gần nhất kéo dài bao lâu, theo đồng hồ của trang. */
async function heldFor(page: Page, down: string, up: string) {
  await page.evaluate(
    ([down, up]) => {
      let start = 0
      addEventListener(down!, (event) => (start = event.timeStamp), true)
      addEventListener(
        up!,
        (event) =>
          (document.body.dataset[up!] = String(event.timeStamp - start)),
        true
      )
    },
    [down, up]
  )
  return async () =>
    Number(await page.locator("body").getAttribute(`data-${up}`))
}

const EFFECTS: Record<string, (page: Page) => Promise<void>> = {
  closing: async (page) => {
    const { opener, popup } = await popover(page)
    await opener.click()
    await settled(popup)
    const start = Date.now()
    await page.keyboard.press("Escape")
    await expect(popup).toHaveCount(0)
    expect(Date.now() - start).toBeGreaterThan(1100)
  },

  freeze: async (page) => {
    const { opener, popup } = await popover(page)
    await page.evaluate(() => {
      let last = performance.now()
      let longest = 0
      const frame = () => {
        const now = performance.now()
        longest = Math.max(longest, now - last)
        last = now
        document.body.dataset.longest = String(longest)
        requestAnimationFrame(frame)
      }
      frame()
    })
    await opener.click()
    await settled(popup)
    expect(
      Number(await page.locator("body").getAttribute("data-longest"))
    ).toBeGreaterThan(2900)
  },

  press: async (page) => {
    const { opener, popup } = await popover(page)
    const mouse = await heldFor(page, "pointerdown", "pointerup")
    const key = await heldFor(page, "keydown", "keyup")
    await opener.click()
    expect(await mouse()).toBeGreaterThan(80)
    await settled(popup)
    await page.keyboard.press("Tab")
    expect(await key()).toBeGreaterThan(40)
    await popup.press("Escape")
    expect(await key()).toBeGreaterThan(40)
    await page.mouse.click(1, 1)
    expect(await mouse()).toBeGreaterThan(80)
  },

  slow: async (page) => {
    await popover(page)
    const work = () =>
      page.evaluate(() => {
        const start = performance.now()
        let sum = 0
        for (let i = 0; i < 5e7; i++) sum += i % 7
        return [performance.now() - start, sum] as const
      })
    await work()
    const [slow] = await work()
    const session = await page.context().newCDPSession(page)
    await session.send("Emulation.setCPUThrottlingRate", { rate: 1 })
    const [usual] = await work()
    expect(slow / usual).toBeGreaterThan(2)
  },

  late: async (page) => {
    const { opener, popup } = await popover(page)
    await opener.click()
    await settled(popup)
    const start = Date.now()
    await page.keyboard.press("Tab")
    expect(Date.now() - start).toBeGreaterThan(650)
  },
}

const mode = process.env.HARD
if (mode)
  test(`HARD=${mode} có tác dụng thật`, ({ page }) => EFFECTS[mode]!(page))
