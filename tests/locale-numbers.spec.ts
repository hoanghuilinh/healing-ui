import { expect, test, type Page } from "@playwright/test"

import { hydrated } from "./hydrated"

// Số do component tự viết theo ngôn ngữ của LabelsProvider: phần trăm, số đếm, số bước, giờ phát. Tiếng Anh, Việt giữ 0 đến 9.
// Trang thử: src/app/(site)/review/locale-numbers, mỗi ngôn ngữ một section[data-locale].

const WRITTEN: Record<string, Record<string, string>> = {
  // Tiếng Pháp có khoảng trắng (không ngắt dòng) trước dấu phần trăm.
  "fr-FR": { progress: "72\u00a0%", ring: "72\u00a0%", steps: "2 3" },
  // Nơi dùng vẫn chọn được chữ số 0 đến 9 cho tiếng Ả Rập.
  "ar-EG-u-nu-latn": {
    count: "5",
    progress: "72%",
    more: "+2",
    scale: "8 9 10 11",
  },
  "en-US": {
    count: "5",
    "count over": "99+",
    progress: "72%",
    ring: "72%",
    "ring md": "100%",
    file: "40%",
    note: "64%",
    attachment: "48%",
    steps: "2 3",
    branch: "2/5",
    reaction: "12",
    chip: "24",
    filter: "3",
    tag: "8",
    more: "+2",
    scale: "8 9 10 11",
    tabs: "4",
    audio: "1:23 1×",
    alpha: "100%",
    floating: "72%",
    hue: "221°",
  },
  "vi-VN": {
    count: "5",
    "count over": "99+",
    progress: "72%",
    ring: "72%",
    "ring md": "100%",
    file: "40%",
    note: "64%",
    attachment: "48%",
    steps: "2 3",
    branch: "2/5",
    reaction: "12",
    chip: "24",
    filter: "3",
    tag: "8",
    more: "+2",
    scale: "8 9 10 11",
    tabs: "4",
    audio: "1:23 1×",
    alpha: "100%",
    floating: "72%",
    hue: "221°",
  },
  "ar-EG": {
    count: "٥",
    "count over": "٩٩+",
    progress: "٧٢٪",
    ring: "٧٢٪",
    "ring md": "١٠٠٪",
    file: "٤٠٪",
    note: "٦٤٪",
    attachment: "٤٨٪",
    steps: "٢ ٣",
    branch: "٢/٥",
    reaction: "١٢",
    chip: "٢٤",
    filter: "٣",
    tag: "٨",
    more: "+٢",
    scale: "٨ ٩ ١٠ ١١",
    tabs: "٤",
    audio: "١:٢٣ ١×",
    alpha: "١٠٠٪",
    floating: "٧٢٪",
    hue: "٢٢١°",
  },
  "fa-IR": {
    count: "۵",
    "count over": "۹۹+",
    progress: "۷۲٪",
    ring: "۷۲٪",
    "ring md": "۱۰۰٪",
    file: "۴۰٪",
    note: "۶۴٪",
    attachment: "۴۸٪",
    steps: "۲ ۳",
    branch: "۲/۵",
    reaction: "۱۲",
    chip: "۲۴",
    filter: "۳",
    tag: "۸",
    more: "+۲",
    scale: "۸ ۹ ۱۰ ۱۱",
    tabs: "۴",
    audio: "۱:۲۳ ۱×",
    alpha: "۱۰۰٪",
    floating: "۷۲٪",
    hue: "۲۲۱°",
  },
}

async function open(page: Page) {
  await page.goto("/review/locale-numbers")
  await hydrated(page)
  return (locale: string) => page.locator(`section[data-locale="${locale}"]`)
}

/** Mọi mẩu chữ có chữ số (của bất kỳ ngôn ngữ nào) nhìn thấy trong một ô thử, bỏ ký tự ẩn báo hướng chữ. */
const numbersIn = (page: Page, locale: string, name: string) =>
  page.evaluate(
    ([locale, name]) => {
      const box = document.querySelector(
        `section[data-locale="${locale}"] [data-case="${name}"]`
      )!
      const walker = document.createTreeWalker(box, NodeFilter.SHOW_TEXT)
      const found: string[] = []
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const parent = node.parentElement!
        if (parent.closest(".sr-only")) continue
        const text = node.nodeValue!.replace(/[\u061c\u200e\u200f]/g, "")
        if (/\p{Nd}/u.test(text)) found.push(text.trim())
      }
      return found.join(" ")
    },
    [locale, name] as const
  )

for (const [locale, cases] of Object.entries(WRITTEN))
  test(`locale-numbers: số trong component viết theo ${locale}`, async ({
    page,
  }) => {
    await open(page)
    for (const [name, text] of Object.entries(cases))
      expect(await numbersIn(page, locale, name), name).toBe(text)
  })

test("locale-numbers: không sót chữ số 0 đến 9 nào, kể cả câu cho trình đọc màn hình", async ({
  page,
}) => {
  const at = await open(page)
  // Video cho biết dài bao nhiêu thì giờ phát mới đủ hai phần.
  await expect(at("ar-EG").locator("[data-slot=video-remaining]")).toHaveText(
    /[١-٩]/
  )
  for (const [locale, digits] of [
    ["ar-EG", /[٠-٩]/],
    ["fa-IR", /[۰-۹]/],
  ] as const) {
    const found = await at(locale).evaluate((section) => {
      const texts: string[] = []
      const walker = document.createTreeWalker(section, NodeFilter.SHOW_TEXT)
      for (let node = walker.nextNode(); node; node = walker.nextNode())
        if (!node.parentElement!.closest("style, script"))
          texts.push(node.nodeValue!)
      for (const el of section.querySelectorAll("*"))
        for (const name of [
          "aria-label",
          "aria-valuetext",
          "title",
          // Số dài nhất, vẽ ẩn để chừa sẵn chỗ.
          "data-longest",
        ]) {
          const text = el.getAttribute(name)
          if (text) texts.push(text)
        }
      return texts
    })
    // Câu có sẵn bằng tiếng Anh giữ số của tiếng Anh: bộ chữ của từng ngôn ngữ tự viết số trong câu của mình.
    expect(
      found.filter((text) => /[0-9]/.test(text) && text !== "Response 2 of 5")
    ).toEqual([])
    expect(found.filter((text) => digits.test(text)).length).toBeGreaterThan(25)
  }
})

// Safari, Firefox đủ dữ liệu của mọi ngôn ngữ máy chủ biết, nên ở đó không có gì để thử.
test(
  "locale-numbers: trình duyệt không có dữ liệu của ngôn ngữ thì trang không bị dựng lại",
  { tag: "@chromium" },
  async ({ page }) => {
    const errors: string[] = []
    // Bản production báo lỗi React #418 thành lỗi của trang, bản dev ghi ra console.
    page.on("pageerror", (error) => errors.push(error.message))
    page.on("console", (message) => {
      if (/hydrat/i.test(message.text())) errors.push(message.text())
    })
    await open(page)
    // Số của máy chủ khác số trình duyệt viết được, nếu không thì bài này không thử gì cả.
    expect(
      await page.evaluate(() => Intl.NumberFormat.supportedLocalesOf("ne-NP")),
      "Chrome đã có tiếng Nepal: đổi trang thử sang ngôn ngữ khác"
    ).toEqual([])
    const written = {
      count: "५",
      "count over": "९९+",
      progress: "७२%",
      "ring md": "१००%",
      file: "४०%",
      note: "६४%",
      attachment: "४८%",
      steps: "२ ३",
      branch: "२/५",
      reaction: "१२",
      chip: "२४",
      filter: "३",
      tag: "८",
      more: "+२",
      scale: "८ ९ १० ११",
      tabs: "४",
      audio: "१:२३ १×",
      alpha: "१००%",
      floating: "७२%",
      hue: "२२१°",
    }
    for (const [name, text] of Object.entries(written))
      expect(await numbersIn(page, "ne-NP", name), name).toBe(text)
    expect(errors).toEqual([])
  }
)

test("locale-numbers: câu đọc của tiến độ, cảm xúc, âm lượng, độ trong", async ({
  page,
}) => {
  const at = await open(page)
  const values = async (locale: string) => {
    const box = at(locale)
    const written = async (name: string, selector: string, attribute: string) =>
      (
        await box
          .locator(`[data-case="${name}"]`)
          .locator(selector)
          .first()
          .getAttribute(attribute)
      )?.replace(/\u061c/g, "")
    return {
      progress: (
        await box
          .locator('[data-case="progress"]')
          .getAttribute("aria-valuetext")
      )?.replace(/\u061c/g, ""),
      reaction: await box
        .locator('[data-case="reaction"]')
        .getAttribute("aria-label"),
      volume: await written(
        "video",
        "[data-slot=video-volume] input",
        "aria-valuetext"
      ),
      alpha: await written("alpha", "[aria-valuetext]", "aria-valuetext"),
      branch: await box
        .locator('[data-case="branch"] [aria-live]')
        .textContent(),
    }
  }
  expect(await values("en-US")).toEqual({
    progress: "72%",
    reaction: "Like, 12",
    volume: "100%",
    alpha: "100%",
    branch: "Response 2 of 5",
  })
  expect(await values("ar-EG")).toEqual({
    progress: "٧٢٪",
    reaction: "Like, ١٢",
    volume: "١٠٠٪",
    alpha: "١٠٠٪",
    branch: "Response 2 of 5",
  })
})

test("locale-numbers: menu của tay nắm Resizable đọc cỡ đang có", async ({
  page,
}) => {
  const at = await open(page)
  await at("ar-EG").getByRole("separator", { name: "Panel width" }).click()
  await expect(page.getByRole("menu")).toBeVisible()
  await expect(
    at("ar-EG").locator('[data-case="split"] [role=status]')
  ).toHaveText(/^٣٥٪\u061c?$/)
})
