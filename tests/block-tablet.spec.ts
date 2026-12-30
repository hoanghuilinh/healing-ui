import { expect, test } from "@playwright/test"

import { BLOCK_VIEW_PAGES } from "../src/lib/blocks"
import { hydrated } from "./hydrated"

// Figma không vẽ khung nào giữa 393 và 1440 px. Bố cục ở máy tính bảng và laptop nhỏ là của mã, không có ảnh gốc để so,
// nên các luật dưới đây giữ nó khỏi lùi về dáng điện thoại kéo rộng.
const TABLET = { width: 768, height: 1024 }
const LAPTOP = { width: 1024, height: 768 }

const SCREENS = BLOCK_VIEW_PAGES.filter((path) =>
  /\/(hero|features|cta|newsletter|not-found)-\d+$/.test(path)
)
const GROUPS = 3

for (let group = 0; group < GROUPS; group++)
  test(
    `màn hình mẫu ở máy tính bảng rộng ít nhất 480 px (${group + 1}/${GROUPS})`,
    { tag: "@chromium" },
    async ({ page }) => {
      test.slow()
      await page.setViewportSize(TABLET)
      let seen = 0
      const narrow: string[] = []
      for (const path of SCREENS.filter((_, i) => i % GROUPS === group)) {
        await page.goto(path)
        await hydrated(page)
        const widths = await page
          .locator(
            "#block [data-slot=screen-mockup], #block [data-slot=laptop-mockup]"
          )
          .evaluateAll((els) =>
            els
              .map((el) => el.getBoundingClientRect())
              // Khung đứng (hero-11, hero-17) là màn hình điện thoại, giữ cỡ điện thoại ở mọi bề ngang.
              .filter((box) => box.width > box.height)
              .map((box) => Math.round(box.width))
          )
        for (const width of widths.filter(Boolean)) {
          seen++
          if (width < 480) narrow.push(`${path}: ${width}`)
        }
      }
      expect(narrow).toEqual([])
      expect(seen).toBeGreaterThan(5)
    }
  )

for (const { width, height } of [TABLET, LAPTOP])
  for (const name of ["02", "07", "12", "14", "15", "17", "19"])
    test(`pricing-${name} ở ${width} px: một thẻ có mô tả dài thì nút và danh sách của các thẻ cạnh nhau vẫn thẳng`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height })
      await page.goto(`/view/pricing-${name}`)
      await hydrated(page)
      const cards = page
        .locator("#block li")
        .filter({ has: page.locator("ul[aria-label$=features]") })
      const wrong = await cards.evaluateAll((els) => {
        const note = els[0]!.querySelector("p.text-md.text-tertiary")!
        note.append(" A longer sentence that needs one or two more lines here.")
        const top = (el: Element) => Math.round(el.getBoundingClientRect().top)
        // Cùng hàng là có đáy bằng nhau: thẻ có dải "Most popular plan" cao hơn ở phía trên.
        const rows = new Map<number, Element[]>()
        for (const el of els) {
          const bottom = Math.round(el.getBoundingClientRect().bottom)
          rows.set(bottom, [...(rows.get(bottom) ?? []), el])
        }
        const out: string[] = []
        if (Math.max(...[...rows.values()].map((row) => row.length)) < 2)
          out.push("không có hai thẻ nào cùng hàng")
        for (const row of rows.values())
          for (const part of ["a", "ul"]) {
            const tops = row.map((el) =>
              [...el.querySelectorAll(part)].map(top).join(" ")
            )
            if (new Set(tops).size > 1) out.push(`${part}: ${tops.join(" | ")}`)
          }
        return out
      })
      // Dải của pricing-15 chỉ có hàng riêng từ 1024 px; hẹp hơn thì danh sách của thẻ có dải thấp hơn đúng bằng dải.
      if (name === "15" && width === TABLET.width)
        expect(wrong.filter((line) => line.startsWith("a:"))).toEqual([])
      else expect(wrong).toEqual([])
    })

test("logo khách hàng chia đều các hàng ở máy tính bảng và laptop nhỏ", async ({
  page,
}) => {
  const rows = async (path: string) => {
    await page.goto(path)
    await hydrated(page)
    return page
      .locator("#block ul")
      .first()
      .evaluate((ul) => {
        const count = new Map<number, number>()
        for (const li of ul.children) {
          const { top, height } = li.getBoundingClientRect()
          const middle = Math.round(top + height / 2)
          count.set(middle, (count.get(middle) ?? 0) + 1)
        }
        return [...count.values()].join(" + ")
      })
  }
  await page.setViewportSize(TABLET)
  expect.soft(await rows("/view/press-01")).toBe("3 + 3")
  expect.soft(await rows("/view/social-proof-01")).toBe("3 + 3")
  expect.soft(await rows("/view/social-proof-04")).toBe("3 + 3 + 3 + 3")
  expect.soft(await rows("/view/social-proof-05")).toBe("3 + 3")
  await page.setViewportSize(LAPTOP)
  expect.soft(await rows("/view/press-01")).toBe("3 + 3")
  expect.soft(await rows("/view/social-proof-01")).toBe("3 + 3")
  expect.soft(await rows("/view/social-proof-04")).toBe("4 + 4 + 4")
  expect.soft(await rows("/view/social-proof-05")).toBe("3 + 3")
  expect.soft(await rows("/view/cta-06")).toBe("3 + 3 + 3")
})

test("footer ở máy tính bảng: các cột liên kết một hàng, logo một dòng, nút đăng ký cạnh ô nhập", async ({
  page,
}) => {
  await page.setViewportSize(TABLET)
  const wrong: string[] = []
  for (const path of BLOCK_VIEW_PAGES.filter((p) => /\/footer-\d+$/.test(p))) {
    await page.goto(path)
    await hydrated(page)
    const found = await page.locator("#block footer").evaluateAll((footers) =>
      footers.flatMap((footer) => {
        const out: string[] = []
        const box = (el: Element) => el.getBoundingClientRect()
        for (const nav of footer.querySelectorAll("nav")) {
          const tops = new Set(
            [...nav.querySelectorAll("h2")].map((h) => Math.round(box(h).top))
          )
          if (tops.size > 1) out.push(`cột rớt hàng: ${[...tops].join(", ")}`)
        }
        for (const span of footer.querySelectorAll("a span, div > span"))
          if (span.textContent === "Healing UI" && box(span).height > 32)
            out.push("tên thương hiệu xuống dòng")
        const input = footer.querySelector("input[type=email]")
        const send = footer.querySelector("form button")
        if (input && send && Math.abs(box(input).top - box(send).top) > 4)
          out.push("nút đăng ký nằm dưới ô nhập")
        return out
      })
    )
    wrong.push(...found.map((f) => `${path}: ${f}`))
  }
  expect(wrong).toEqual([])
})

for (const path of ["/view/hero-34", "/view/features-11"])
  test(`mũi tên vẽ tay chỉ có khi đủ chỗ, không chạy qua chữ: ${path}`, async ({
    page,
  }) => {
    await page.setViewportSize(LAPTOP)
    await page.goto(path)
    await hydrated(page)
    const arrow = page.locator("#block svg.absolute[class*='1280px']")
    await expect(arrow).toBeHidden()
    await page.setViewportSize({ width: 1440, height: 960 })
    await expect(arrow).toBeVisible()
  })
