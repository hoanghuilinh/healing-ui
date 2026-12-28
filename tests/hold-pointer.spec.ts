import { expect, test } from "@playwright/test"

import { firefoxMouse } from "./firefox-mouse"
import { ready } from "./hydrated"

// lib/hold-pointer: nhấn vào thanh trượt là giữ con trỏ. Base UI tự giữ, trừ con trỏ mang số 0, mà chuột ở Firefox mang đúng số đó: kéo
// ngang qua khung nhúng (iframe) thì giá trị đứng lại, và nút nằm cạnh tưởng chuột đang trỏ vào nó nên bật tooltip. Chrome vẫn gửi chuột
// về trang lúc đang nhấn, nên ở Chrome chỉ thấy việc thứ hai.

for (const [name, path, control] of [
  ["Slider", "/docs/components/slider", "[data-slot=slider-control]"],
  [
    "Slider field",
    "/docs/components/slider-field",
    "[data-slot=slider-field-control]",
  ],
  [
    "Image fill picker",
    "/docs/components/color-picker",
    "[data-slot=image-fill-picker-slider] > *",
  ],
] as const)
  test(`${name}: đang kéo qua nút khác thì giá trị theo chuột, nút đó không coi là đang được trỏ; thả ra là thôi`, async ({
    page,
  }) => {
    await firefoxMouse(page)
    await page.goto(path)
    await ready(page)
    const own = page.locator(control).first()
    await own.evaluate((el) =>
      el.scrollIntoView({ block: "center", behavior: "instant" })
    )
    const value = () =>
      own
        .locator("input[type=range]")
        .first()
        .evaluate((input: HTMLInputElement) => input.valueAsNumber)
    const box = (await own.boundingBox())!
    const y = box.y + box.height / 2
    // Một nút phủ kín phía dưới thanh, đếm số lần chuột đi vào nó.
    await page.evaluate(
      (top) => {
        const cover = document.createElement("button")
        cover.id = "cover"
        cover.style.cssText = `position:fixed;inset:${top}px 0 0;z-index:9999`
        cover.dataset.entered = "0"
        cover.addEventListener("pointerover", () => {
          cover.dataset.entered = String(Number(cover.dataset.entered) + 1)
        })
        document.body.append(cover)
      },
      box.y + box.height + 20
    )
    const cover = page.locator("#cover")

    await page.mouse.move(box.x + box.width * 0.5, y)
    await page.mouse.down()
    const from = await value()
    await page.mouse.move(box.x + box.width * 0.8, y + box.height + 60, {
      steps: 4,
    })
    await expect.poll(value).toBeGreaterThan(from)
    await expect(cover).toHaveAttribute("data-entered", "0")
    await page.mouse.up()
    await page.mouse.move(box.x + box.width * 0.3, y + box.height + 60)
    await expect(cover).toHaveAttribute("data-entered", "1")
    // Bước kéo cuối vẽ sau khi nhả vài mili giây, nên giờ mới đọc.
    const last = await value()
    expect(last).toBeGreaterThan(from)
    await page.mouse.move(box.x + box.width * 0.3, y, { steps: 4 })
    expect(await value()).toBe(last)
  })

// Safari bắt đầu bôi đen từ cả phần tử có user-select: none (Chrome, Firefox thì không): kéo thanh trượt là chữ quanh đó bị bôi đen.
for (const [path, parts] of [
  ["slider", ["slider-control"]],
  ["slider-field", ["slider-field-control"]],
  [
    "color-picker",
    [
      "color-picker-area",
      "color-picker-hue",
      "color-picker-alpha",
      "image-fill-picker-slider",
    ],
  ],
  // Nhấn sát mép trái: khoảng trống cạnh các cột cũng kéo được.
  ["wheel-picker", ["wheel-picker-column", "wheel-picker"]],
  ["resizable", ["resizable-handle"]],
] as const)
  test(`${path}: kéo qua chữ trên trang thì chữ không bị bôi đen, thả ra thì bôi đen được như thường`, async ({
    page,
  }) => {
    await page.goto(`/docs/components/${path}`)
    await ready(page)
    // Chrome không gửi hai sự kiện này lúc kéo thanh trượt: gửi thử, xem có bị chặn không.
    const allowed = () =>
      page.evaluate(() =>
        ["selectstart", "dragstart"].map((type) =>
          document.body.dispatchEvent(
            new Event(type, { bubbles: true, cancelable: true })
          )
        )
      )
    for (const part of parts) {
      const own = page.locator(`[data-slot=${part}]`).first()
      await own.evaluate((el) =>
        el.scrollIntoView({ block: "center", behavior: "instant" })
      )
      const box = (await own.boundingBox())!
      const x = box.x + (part === "wheel-picker" ? 4 : box.width / 2)
      const y = box.y + box.height / 2
      await page.mouse.move(x, y)
      // Nút phải là mở menu của trình duyệt: có khi không bao giờ thấy nhả.
      await page.mouse.down({ button: "right" })
      expect(await allowed(), part).toEqual([true, true])
      await page.mouse.up({ button: "right" })
      await page.mouse.down()
      await page.mouse.move(x + 60, y + 200, { steps: 6 })
      expect(await allowed(), part).toEqual([false, false])
      await page.mouse.up()
      expect(await page.evaluate(() => String(getSelection())), part).toBe("")
      expect(await allowed(), part).toEqual([true, true])
    }
  })
