import { expect, test } from "@playwright/test"

import { ready } from "./hydrated"

// Tạm: tìm vì sao trên WebKit có lần hộp thoại đứng yên ở trạng thái đang đóng. Gỡ ở commit sau.
type Seen = {
  at: number
  list: {
    prop: string
    state: string
    pending: boolean
    start: number | null
    now: number | null
    done?: number
    cancel?: number
  }[]
}
for (let n = 0; n < 40; n++)
  test(`thử đóng hộp thoại, lượt ${n}`, async ({ page }) => {
    test.setTimeout(240_000)
    // Vòng khung hình của Base UI dùng chung: một hàm trong đó ném lỗi thì các hàm sau không chạy.
    page.on("pageerror", (error) =>
      console.log(`LỖI TRANG ${n}`, error.message, error.stack?.slice(0, 600))
    )
    await page.addInitScript(() => {
      const w = window as unknown as {
        __seen: Seen[]
        __frames: { asked: number; fired: number; last: number }
      }
      w.__seen = []
      w.__frames = { asked: 0, fired: 0, last: 0 }
      const raf = window.requestAnimationFrame.bind(window)
      window.requestAnimationFrame = (fn) => {
        w.__frames.asked++
        return raf((t) => {
          w.__frames.fired++
          w.__frames.last = performance.now()
          fn(t)
        })
      }
      const get = Element.prototype.getAnimations
      Element.prototype.getAnimations = function (...args) {
        const all = get.apply(this, args)
        if (this.getAttribute("role") === "alertdialog") {
          const seen: Seen = {
            at: performance.now(),
            list: all.map((a) => ({
              prop: (a as CSSTransition).transitionProperty,
              state: a.playState,
              pending: a.pending,
              start: a.startTime as number | null,
              now: a.currentTime as number | null,
            })),
          }
          all.forEach((a, i) =>
            a.finished.then(
              () => (seen.list[i]!.done = performance.now()),
              () => (seen.list[i]!.cancel = performance.now())
            )
          )
          w.__seen.push(seen)
          if (w.__seen.length > 12) w.__seen.shift()
        }
        return all
      }
    })
    await page.setViewportSize({ width: 1280, height: 800 })
    const trigger = page
      .locator('section[aria-labelledby="basic"]')
      .getByRole("button", { name: "Xoá dự án" })
    const dialog = page.getByRole("alertdialog", {
      name: 'Xoá dự án "Marketing site"?',
    })
    let stuck = 0
    for (let i = 0; i < 40; i++) {
      // Lần đỏ thật là lần mở đầu tiên sau khi tải trang, nên tải lại nhiều lần.
      if (i % 8 === 0) {
        await page.goto("/docs/components/alert-dialog")
        await ready(page)
      }
      await trigger.click()
      await expect(dialog).toBeVisible()
      if (i % 2) await page.mouse.click(10, 10)
      if (i % 4 > 1) await page.waitForTimeout((i * 13) % 180)
      await page.keyboard.press("Escape")
      const gone = await dialog
        .waitFor({ state: "hidden", timeout: 2500 })
        .then(() => true)
        .catch(() => false)
      if (gone) continue
      stuck++
      const calm = () =>
        page.evaluate(() => {
          const w = window as unknown as { __seen: Seen[]; __frames: object }
          return {
            now: performance.now(),
            line: document.timeline.currentTime,
            frames: { ...w.__frames },
            seen: w.__seen.slice(-3),
            hidden: document.hidden,
            open: !!document.querySelector("[role=alertdialog]"),
          }
        })
      console.log(`KẸT ${n}.${i} lúc đầu`, JSON.stringify(await calm()))
      console.log(
        `KẸT ${n}.${i} chuyển động`,
        JSON.stringify(
          await page.evaluate(() =>
            document.getAnimations().map((a) => {
              const to = (a.effect as KeyframeEffect).target as Element
              return [
                to.getAttribute("data-slot"),
                (a as CSSTransition).transitionProperty,
                a.playState,
                a.pending,
                a.startTime,
                a.currentTime,
              ]
            })
          )
        )
      )
      await page.waitForTimeout(500)
      console.log(`KẸT ${n}.${i} sau khi hỏi`, JSON.stringify(await calm()))
      console.log(
        `KẸT ${n}.${i} khung hình mới`,
        await page.evaluate(
          () =>
            new Promise((done) => {
              requestAnimationFrame(() => done("có"))
              setTimeout(() => done("không"), 1500)
            })
        )
      )
      await page.waitForTimeout(500)
      console.log(`KẸT ${n}.${i} sau khung hình`, JSON.stringify(await calm()))
      await page.mouse.move(300, 300)
      await page.mouse.move(420, 260)
      await page.waitForTimeout(500)
      console.log(
        `KẸT ${n}.${i} sau khi rê chuột`,
        JSON.stringify(await calm())
      )
      break
    }
    expect(stuck).toBe(0)
  })
