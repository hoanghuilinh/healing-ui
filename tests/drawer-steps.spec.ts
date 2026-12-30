import { expect, test, type Locator, type Page } from "@playwright/test"

import { hydrated, ready } from "./hydrated"
import { settled } from "./settled"
import { stepThrough } from "./step-through"
import { PHONE } from "./virtual-keyboard"

// Ngăn nhiều nấc cao (snapPoints) và ngăn không chặn trang (modal), docs/mapping/drawer.md. Trang thử: /review/drawer-steps.

const SCREEN = PHONE.viewport.height
const REM = 16

const step = (drawer: Locator) => drawer.locator("[data-slot=drawer-step]")
const body = (drawer: Locator) => drawer.locator("[data-slot=drawer-body]")

async function open(page: Page, name: string) {
  await stepThrough(page)
  await page.goto("/review/drawer-steps")
  await ready(page)
  await page.getByRole("button", { name, exact: true }).click()
  const drawer = page.getByRole("dialog", { name, exact: true })
  await settled(drawer)
  return drawer
}

/** Phần ngăn còn thấy trên màn hình cao chừng này. */
const expectHeight = (drawer: Locator, height: number) =>
  expect
    .poll(async () =>
      Math.round(
        drawer.page().viewportSize()!.height - (await drawer.boundingBox())!.y
      )
    )
    .toBe(Math.round(height))

/** Mọi chiều cao của thân ngăn, từng khung hình một, tới khi ngăn đóng hẳn. */
const bodyHeightsUntilGone = (page: Page) =>
  page.evaluate(
    () =>
      new Promise<number[]>((resolve) => {
        const heights = new Set<number>()
        const read = () => {
          const el = document.querySelector("[data-slot=drawer-body]")
          if (!el) return resolve([...heights])
          heights.add(Math.round(el.getBoundingClientRect().height))
          requestAnimationFrame(read)
        }
        read()
      })
  )

/** Kéo bằng chuột từ giữa phần tử, đi `dy` px qua vài bước như tay người. */
async function drag(from: Locator, dy: number, steps = 8) {
  const { mouse } = from.page()
  const box = (await from.boundingBox())!
  const x = box.x + box.width / 2
  const y = box.y + box.height / 2
  await mouse.move(x, y)
  await mouse.down()
  for (let i = 1; i <= steps; i++) {
    await mouse.move(x, y + (dy * i) / steps)
    await from.page().waitForTimeout(16)
  }
  // Dừng tay rồi mới nhả: không phải cú vuốt nhanh.
  await from.page().waitForTimeout(150)
  await mouse.up()
}

/** Như `drag` nhưng bằng ngón tay. */
async function swipe(from: Locator, dy: number, pause = 150) {
  const page = from.page()
  const cdp = await page.context().newCDPSession(page)
  const box = (await from.boundingBox())!
  const x = box.x + box.width / 2
  const y = box.y + box.height / 2
  const send = (
    type: "touchStart" | "touchMove" | "touchEnd",
    at?: { x: number; y: number }
  ) =>
    cdp.send("Input.dispatchTouchEvent", { type, touchPoints: at ? [at] : [] })
  await send("touchStart", { x, y })
  for (let i = 1; i <= 8; i++) {
    await send("touchMove", { x, y: y + (dy * i) / 8 })
    await page.waitForTimeout(16)
  }
  await page.waitForTimeout(pause)
  await send("touchEnd")
}

/** Nhấn, nhả chuột trên nút rồi trình duyệt gửi `click` cho chính nút, dù Base UI đang giữ con trỏ. */
const pressWithClick = (button: Locator) =>
  button.evaluate((el) => {
    const { x, y } = el.getBoundingClientRect()
    const at = { bubbles: true, clientX: x + 18, clientY: y + 2 }
    const mouse = { ...at, pointerType: "mouse", pointerId: 1 }
    el.dispatchEvent(new PointerEvent("pointerdown", mouse))
    el.dispatchEvent(new PointerEvent("pointerup", mouse))
    el.dispatchEvent(new MouseEvent("click", at))
  })

test.describe("chuột và bàn phím", () => {
  test.use({ viewport: PHONE.viewport })

  test("đứng đúng nấc, thân cuộn hết được và chân nằm ngay đáy màn hình ở mọi nấc", async ({
    page,
  }) => {
    for (const [name, heights, below] of [
      ["Sheet", [26 * REM, SCREEN - 69], 0],
      ["Ba nấc", [0.8 * SCREEN, 12 * REM, 0.5 * SCREEN], 0],
      // Cách mép 8: nấc thấp thì phần dưới của ngăn khuất hẳn, nấc cao nhất thì hở 8 ở đáy.
      ["Nổi", [0.4 * SCREEN + 8, SCREEN - 24 + 8], 9],
      ["Có ảnh", [24 * REM, SCREEN - 69], 0],
    ] as const) {
      const drawer = await open(page, name)
      for (const [i, height] of heights.entries()) {
        await test.step(`${name}: nấc ${Math.round(height)}`, async () => {
          if (i) await step(drawer).click()
          await expectHeight(drawer, height)
          await settled(drawer)
          // Nấc thấp thì lớp phủ nhạt đi một nửa chứ không mất: trang phía sau vẫn đang bị chặn.
          await expect(page.locator("[data-slot=drawer-overlay]")).toHaveCSS(
            "opacity",
            height === Math.max(...heights) ? "1" : "0.5"
          )
          const foot = (await drawer
            .locator("[data-slot=drawer-footer]")
            .boundingBox())!
          // Lẻ dưới một phần mười px là sai số khi đổi rem ra px.
          const gap = Math.round((SCREEN - foot.y - foot.height) * 10) / 10
          expect(gap).toBeGreaterThanOrEqual(name === "Ba nấc" ? -7 : 0)
          expect(gap).toBeLessThanOrEqual(below)
          const last = drawer.getByText("Dòng 24", { exact: true })
          await last.evaluate((el) =>
            el.scrollIntoView({ block: "end", behavior: "instant" })
          )
          const row = (await last.boundingBox())!
          expect(row.y + row.height).toBeLessThanOrEqual(foot.y + 1)
        })
      }
      await page.keyboard.press("Escape")
      await expect(drawer).toHaveCount(0)
    }
  })

  test("tay nắm là nút: bấm lên nấc kế tiếp, từ nấc cao nhất về nấc thấp nhất", async ({
    page,
  }) => {
    const drawer = await open(page, "Ba nấc")
    const button = step(drawer)
    await expect(button).toHaveAccessibleName("Collapse")
    await button.click()
    await expectHeight(drawer, 12 * REM)
    await expect(button).toHaveAccessibleName("Expand")
    await button.focus()
    await page.keyboard.press("Enter")
    await expectHeight(drawer, 0.5 * SCREEN)
    await expect(button).toHaveAccessibleName("Expand")
    await page.keyboard.press("Space")
    await expectHeight(drawer, 0.8 * SCREEN)
    await expect(button).toHaveAccessibleName("Collapse")
    await expect(button).toBeFocused()
  })

  test("kéo bằng chuột từ ngay tay nắm: theo tay, nhả ra vào nấc gần nhất, không tính là bấm", async ({
    page,
  }) => {
    const drawer = await open(page, "Ba nấc")
    await drag(step(drawer), 220)
    await expectHeight(drawer, 0.5 * SCREEN)
    await drag(step(drawer), -230)
    await expectHeight(drawer, 0.8 * SCREEN)
    await pressWithClick(step(drawer))
    await expectHeight(drawer, 12 * REM)
    await settled(drawer)
    await expectHeight(drawer, 12 * REM)
    await step(drawer).click()
    await expectHeight(drawer, 0.5 * SCREEN)
    await step(drawer).click()
    await expectHeight(drawer, 0.8 * SCREEN)
    await settled(drawer)
    // Kéo đi rồi về chỗ cũ, nhả ra: vẫn ở nấc cũ.
    const box = (await step(drawer).boundingBox())!
    await page.mouse.move(box.x + 18, box.y + 2)
    await page.mouse.down()
    await page.mouse.move(box.x + 18, box.y + 60, { steps: 5 })
    const top = async () => (await drawer.boundingBox())!.y
    await expect.poll(top).toBeGreaterThan(0.2 * SCREEN + 40)
    await page.mouse.move(box.x + 18, box.y + 8, { steps: 5 })
    await page.waitForTimeout(150)
    await page.mouse.up()
    await expectHeight(drawer, 0.8 * SCREEN)
    // Buông tay xong nút lại bấm được như thường.
    await step(drawer).click()
    await expectHeight(drawer, 12 * REM)
  })

  test("mở ở nấc thấp: ngăn trượt lên nguyên khối, thân không co giãn dọc đường", async ({
    page,
  }) => {
    await stepThrough(page)
    await page.goto("/review/drawer-steps")
    await hydrated(page)
    const seen = await page
      .getByRole("button", { name: "Sheet", exact: true })
      .evaluate(async (button) => {
        const frame = () => new Promise(requestAnimationFrame)
        const tops = new Set<number>()
        const heights = new Set<number>()
        ;(button as HTMLElement).click()
        for (let still = 0; still < 3; await frame()) {
          const el = document.querySelector("[data-slot=drawer-body]")
          const popup = el?.closest("[role=dialog]")
          if (!el || !popup) continue
          const read = () => {
            tops.add(Math.round(popup.getBoundingClientRect().top))
            heights.add(Math.round(el.getBoundingClientRect().height))
          }
          read()
          const moving = popup.getAnimations().length > 0
          if (moving) window.stepThrough(popup, read)
          still =
            moving || popup.hasAttribute("data-starting-style") ? 0 : still + 1
        }
        return { tops: tops.size, heights: heights.size }
      })
    expect(seen.tops).toBeGreaterThan(2)
    expect(seen.heights).toBe(1)
  })

  test("đóng từ nấc cao: ngăn trượt ra nguyên khối, lần sau mở lại ở nấc đầu", async ({
    page,
  }) => {
    const drawer = await open(page, "Sheet")
    await step(drawer).click()
    await expectHeight(drawer, SCREEN - 69)
    await settled(drawer)
    const before = (await body(drawer).boundingBox())!.height
    const seen = bodyHeightsUntilGone(page)
    await page.keyboard.press("Escape")
    expect(await seen).toEqual([Math.round(before)])
    await page.getByRole("button", { name: "Sheet", exact: true }).click()
    await expectHeight(drawer, 26 * REM)
  })

  test("đóng từ nấc thấp: ngăn chỉ đi hết phần đang thấy, không đi cả phần khuất", async ({
    page,
  }) => {
    const drawer = await open(page, "Sheet")
    const lowest = drawer.evaluate(
      (el) =>
        new Promise<number>((resolve) => {
          let top = 0
          const read = () => {
            top = Math.max(top, el.getBoundingClientRect().top)
          }
          const watch = () => {
            if (!el.isConnected) return resolve(top)
            window.stepThrough(el, read)
            requestAnimationFrame(watch)
          }
          watch()
        })
    )
    await page.keyboard.press("Escape")
    expect(await lowest).toBeGreaterThan(SCREEN - 40)
    expect(await lowest).toBeLessThanOrEqual(SCREEN + 8.5)
  })

  test("nút X thẳng hàng với tiêu đề, có tay nắm hay không", async ({
    page,
  }) => {
    const middle = async (part: Locator) => {
      const box = (await part.boundingBox())!
      return box.y + box.height / 2
    }
    for (const name of ["Sheet", "Ba nấc", "Nổi", "Không tay nắm"]) {
      const drawer = await open(page, name)
      const close = drawer.getByRole("button", { name: "Close", exact: true })
      expect(await middle(close), name).toBeCloseTo(
        await middle(drawer.locator("[data-slot=drawer-title]")),
        0
      )
      await close.click()
      await expect(drawer).toHaveCount(0)
    }
  })

  test("nấc mở đầu tiên theo defaultSnapPoint", async ({ page }) => {
    const drawer = await open(page, "Nấc đầu")
    await expectHeight(drawer, SCREEN - 24)
    await expect(step(drawer)).toHaveAccessibleName("Collapse")
  })

  test("nơi dùng tự giữ nấc, hoặc không cho đổi", async ({ page }) => {
    const drawer = await open(page, "Tự giữ nấc")
    await step(drawer).click()
    await expectHeight(drawer, 0.5 * SCREEN)
    await drag(step(drawer), -300)
    await expectHeight(drawer, SCREEN - 69)
    const log = page.locator("[data-log]")
    await expect(log).toHaveText("0.5:none 1:swipe")
    // Trình duyệt vẫn gửi `click` cho nút sau khi nhả chuột: chỉ báo đổi nấc một lần.
    await pressWithClick(step(drawer))
    await expectHeight(drawer, 12 * REM)
    await settled(drawer)
    await expect(log).toHaveText("0.5:none 1:swipe 12rem:none")

    const locked = await open(page, "Giữ nguyên nấc")
    await step(locked).click()
    await expect(page.locator("[data-locked]")).toHaveText("1")
    await drag(step(locked), -300)
    await expect(page.locator("[data-locked]")).toHaveText("2")
    await settled(locked)
    await expectHeight(locked, 18 * REM)
  })

  test("không có nấc nào để đổi thì tay nắm chỉ để trang trí", async ({
    page,
  }) => {
    for (const name of ["Một nấc", "Hai nấc bằng nhau", "Cạnh phải"]) {
      const drawer = await open(page, name)
      await expect(drawer.getByRole("button", { name: "Lưu" })).toBeVisible()
      await expect(step(drawer)).toHaveCount(0)
      if (name === "Cạnh phải") {
        await expect(drawer.locator("[data-slot=drawer-grabber]")).toHaveCount(
          0
        )
        const box = (await drawer.boundingBox())!
        expect([box.y, box.height]).toEqual([0, SCREEN])
      }
      await page.keyboard.press("Escape")
      await expect(drawer).toHaveCount(0)
    }
  })

  test("xoay ngang thì hai nấc bằng nhau, xoay lại thì tay nắm lại là nút", async ({
    page,
  }) => {
    const drawer = await open(page, "Sheet")
    await expect(step(drawer)).toHaveCount(1)
    await page.setViewportSize({ width: 844, height: 390 })
    await expect(step(drawer)).toHaveCount(0)
    await expectHeight(drawer, 390 - 69)
    await page.setViewportSize(PHONE.viewport)
    await expect(step(drawer)).toHaveAccessibleName("Expand")
    await expectHeight(drawer, 26 * REM)
  })

  test("đổi nấc thì ngăn trượt êm tới chỗ mới, chân ngăn vẫn ở đáy màn hình", async ({
    page,
  }) => {
    const drawer = await open(page, "Sheet")
    const frames = await step(drawer).evaluate(async (button) => {
      const popup = button.closest("[role=dialog]")!
      const foot = popup.querySelector("[data-slot=drawer-footer]")!
      ;(button as HTMLElement).click()
      while (!popup.getAnimations().length)
        await new Promise(requestAnimationFrame)
      return window.stepThrough(popup, () => ({
        top: popup.getBoundingClientRect().top,
        gap: innerHeight - foot.getBoundingClientRect().bottom,
      }))
    })
    const tops = frames.map(({ top }) => top)
    expect(new Set(tops).size).toBe(tops.length)
    expect(tops).toEqual([...tops].sort((a, b) => b - a))
    for (const { gap } of frames) expect(Math.abs(gap)).toBeLessThan(1.5)
    await expectHeight(drawer, SCREEN - 69)
  })

  test("tắt chuyển động: tới nấc mới ngay", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" })
    const drawer = await open(page, "Sheet")
    await step(drawer).click()
    await expectHeight(drawer, SCREEN - 69)
    expect(await drawer.evaluate((el) => el.getAnimations().length)).toBe(0)
  })
})

test.describe("ngón tay", () => {
  test.use(PHONE)

  test(
    "chạm, kéo tay nắm để đổi nấc, vuốt xuống từ nấc thấp nhất để đóng",
    { tag: "@chromium" },
    async ({ page }) => {
      const drawer = await open(page, "Sheet")
      await step(drawer).tap()
      await expectHeight(drawer, SCREEN - 69)
      await settled(drawer)
      await swipe(step(drawer), 300)
      await expectHeight(drawer, 26 * REM)
      await settled(drawer)
      await swipe(drawer.getByRole("heading"), -300)
      await expectHeight(drawer, SCREEN - 69)
      await settled(drawer)
      await swipe(step(drawer), 320)
      await expectHeight(drawer, 26 * REM)
      await settled(drawer)
      await swipe(step(drawer), 300, 0)
      await expect(drawer).toHaveCount(0)
      await page.getByRole("button", { name: "Sheet", exact: true }).tap()
      await expectHeight(drawer, 26 * REM)
    }
  )

  test(
    "vuốt đóng từ nấc thấp trong khi nấc lúc mở là nấc cao: ngăn trượt ra nguyên khối",
    { tag: "@chromium" },
    async ({ page }) => {
      const drawer = await open(page, "Nấc đầu")
      await step(drawer).tap()
      await expectHeight(drawer, 12 * REM)
      await settled(drawer)
      const before = (await body(drawer).boundingBox())!.height
      const seen = bodyHeightsUntilGone(page)
      await swipe(step(drawer), 150)
      expect(await seen).toEqual([Math.round(before)])
    }
  )

  test("vùng chạm của tay nắm cao 44, rộng 68, không đè lên nút X", async ({
    page,
  }) => {
    for (const name of ["Sheet", "Ba nấc", "Có ảnh"]) {
      const drawer = await open(page, name)
      const frame = (await drawer.boundingBox())!
      const middle = frame.x + frame.width / 2
      for (const [x, y] of [
        [middle, frame.y + 2],
        [middle - 32, frame.y + 22],
        [middle + 32, frame.y + 22],
        [middle, frame.y + 42],
      ] as const) {
        expect(
          await page.evaluate(
            ([left, top]) =>
              document
                .elementFromPoint(left, top)
                ?.closest("[data-slot]")
                ?.getAttribute("data-slot"),
            [x, y] as const
          ),
          `${name} ${x - middle},${y - frame.y}`
        ).toBe("drawer-step")
      }
      await drawer.getByRole("button", { name: "Close" }).tap()
      await expect(drawer).toHaveCount(0)
    }
  })
})

test.describe("không chặn trang", () => {
  test.use({ viewport: { width: 1280, height: 900 } })

  test("modal={false}: không lớp phủ, trang vẫn bấm, gõ, cuộn được", async ({
    page,
  }) => {
    for (const name of ["Bên phải, không chặn trang", "Không chặn trang"]) {
      const drawer = await open(page, name)
      await expect(page.locator("[data-slot=drawer-overlay]")).toHaveCount(0)
      await expect(drawer).not.toHaveAttribute("aria-modal", "true")
      // Ngăn cùng màu với trang: không có lớp phủ thì phải có nét kẻ ở mép ngăn. Nét là lớp phủ, không chiếm chỗ của nội dung.
      const line = await drawer.evaluate(
        (el, side) => {
          const css = getComputedStyle(el, "::after")
          return {
            drawn: css.content !== "none" && css.getPropertyValue(side),
            own: getComputedStyle(el).getPropertyValue(side),
          }
        },
        name === "Không chặn trang" ? "border-top-width" : "border-left-width"
      )
      expect(line).toEqual({ drawn: "1px", own: "0px" })
      const press = page.getByRole("button", { name: "Nút của trang" })
      await press.click()
      await expect(page.locator("[data-page]")).toHaveText("1")
      await page.getByRole("textbox", { name: "Ô của trang" }).fill("abc")
      await page.mouse.move(400, 300)
      await page.mouse.wheel(0, 200)
      await expect
        .poll(() => page.evaluate(() => window.scrollY))
        .toBeGreaterThan(0)
      await expect(drawer).toBeVisible()
      await drawer.getByRole("button", { name: "Close" }).click()
      await expect(drawer).toHaveCount(0)
    }
  })

  test("không có disablePointerDismissal thì bấm ra ngoài là đóng, nút vừa bấm vẫn chạy", async ({
    page,
  }) => {
    const drawer = await open(page, "Bấm ra ngoài thì đóng")
    await page.getByRole("button", { name: "Nút của trang" }).click()
    await expect(drawer).toHaveCount(0)
    await expect(page.locator("[data-page]")).toHaveText("1")
  })

  test('modal="trap-focus": Tab đi vòng trong ngăn, Esc đóng và trả focus', async ({
    page,
  }) => {
    const name = "Tab đi trong ngăn"
    const drawer = await open(page, name)
    await expect(page.locator("[data-slot=drawer-overlay]")).toHaveCount(0)
    for (let i = 0; i < 8; i++) {
      await page.keyboard.press("Tab")
      expect(
        await drawer.evaluate((el) => el.contains(document.activeElement))
      ).toBe(true)
    }
    await page.keyboard.press("Escape")
    await expect(drawer).toHaveCount(0)
    await expect(page.getByRole("button", { name, exact: true })).toBeFocused()
  })
})
