import { expect, test } from "@playwright/test"

import { firefoxMouse } from "./firefox-mouse"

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
    await page.waitForLoadState("networkidle")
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
    const last = await value()
    await page.mouse.up()
    await page.mouse.move(box.x + box.width * 0.3, y + box.height + 60)
    await expect(cover).toHaveAttribute("data-entered", "1")
    await page.mouse.move(box.x + box.width * 0.3, y, { steps: 4 })
    expect(await value()).toBe(last)
  })
