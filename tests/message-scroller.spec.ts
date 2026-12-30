import { expect, test, type Locator, type Page } from "@playwright/test"

import { seconds } from "./hard-mode"
import { ready } from "./hydrated"
import { safariFocus } from "./safari-focus"
import { inFullView } from "./full-view"
import { clickItem } from "./settled"

// Message scroller, ba ví dụ của trang tài liệu: mở ở cuối, nút về cuối hiện khi cuộn lên, neo tin mới gần đỉnh, stream không
// kéo người đọc; ô chọn câu hỏi đi theo chỗ đang đọc; mở ở tin chưa đọc, đếm tin còn lại, tải tin cũ.

const URL = "/docs/components/message-scroller"

/** Nút gửi mở lại khi câu trả lời mẫu đã chạy hết: khoảng 4 giây, máy CI đang bận kéo dài tới hơn 10 giây. */
const ANSWERED = seconds(30)

const section = (page: Page, id: string) =>
  page.locator(`section[aria-labelledby="${id}"]`)

/** Mép trên của một tin so với đỉnh khung. */
const rowTop = (view: Locator, id: string) =>
  view.evaluate((el, id) => {
    const row = el.querySelector(`[data-message-id="${id}"]`)!
    return Math.round(
      row.getBoundingClientRect().top - el.getBoundingClientRect().top
    )
  }, id)

/** Đưa khung vào màn. Hàng vừa lộ ra mới có chiều cao thật nên chờ chiều cao đứng yên. */
const show = (view: Locator) =>
  view.evaluate(async (el) => {
    el.scrollIntoView({ block: "center", behavior: "instant" })
    for (let height = 0, same = 0; same < 6;) {
      await new Promise(requestAnimationFrame)
      same = el.scrollHeight === height ? same + 1 : 0
      height = el.scrollHeight
    }
  })

test("message scroller: mở ở cuối, nút về cuối, scrollToItem", async ({
  page,
}) => {
  await page.goto(URL)
  await ready(page)
  const vp = page.getByRole("region", { name: "Checkout conversation" })
  const atEnd = () =>
    vp.evaluate((el) => el.scrollHeight - el.scrollTop - el.clientHeight <= 2)
  await expect.poll(atEnd).toBe(true)
  const jump = page.getByRole("button", { name: "Scroll to end" })
  await expect(jump).toHaveCount(0)

  await page.getByRole("button", { name: "Jump to first message" }).click()
  await expect.poll(() => vp.evaluate((el) => el.scrollTop)).toBeLessThan(200)
  await expect(jump).toBeVisible()
  await jump.click()
  await expect.poll(atEnd).toBe(true)
})

test("message scroller: tin mới neo gần đỉnh, câu trả lời stream", async ({
  page,
}) => {
  test.setTimeout(seconds(60))
  await page.goto(URL)
  await ready(page)
  const vp = page.getByRole("region", { name: "Checkout conversation" })
  await expect(section(page, "streaming").getByRole("log")).toBeVisible()
  await page.getByRole("button", { name: "Send a message" }).click()
  const anchor = vp.locator('[data-message-id="m9"]')
  // Tin vừa gửi nằm gần đỉnh: cách đỉnh khung khoảng 64 px (peek).
  await expect
    .poll(async () => {
      const [a, v] = await Promise.all([anchor.boundingBox(), vp.boundingBox()])
      return Math.round(a!.y - v!.y)
    })
    .toBeLessThan(80)
  await expect(
    page.getByRole("button", { name: "Send a message" })
  ).toBeEnabled({ timeout: ANSWERED })
  await expect(vp.locator('[data-message-id="m10"]')).toContainText(
    "receive focus."
  )
})

test("message scroller: gửi liên tiếp thì tin nào cũng neo đúng chỗ, đứng yên khi câu trả lời dài ra, nút về cuối không nháy", async ({
  page,
}) => {
  test.setTimeout(seconds(150))
  await page.goto(URL)
  await ready(page)
  const vp = page.getByRole("region", { name: "Checkout conversation" })
  const send = page.getByRole("button", { name: "Send a message" })
  // Ghi lại nút về cuối có lúc nào bật lên không.
  await vp.evaluate((el) => {
    const button = el.parentElement!.querySelector(
      "[data-slot=message-scroller-button]"
    )!
    const seen = ((window as unknown as { seen: string[] }).seen = [
      button.getAttribute("data-active")!,
    ])
    new MutationObserver(() =>
      seen.push(button.getAttribute("data-active")!)
    ).observe(button, { attributeFilter: ["data-active"] })
  })
  // Vị trí tin vừa gửi so với đỉnh khung, ghi từng khung hình: tới nơi rồi thì câu trả lời dài ra cũng không xê dịch.
  const drift = (id: string) =>
    vp.evaluate(async (el, id) => {
      const row = el.querySelector(`[data-message-id="${id}"]`)!
      const seen = new Set<number>()
      const start = performance.now()
      while (performance.now() - start < 1500) {
        await new Promise(requestAnimationFrame)
        seen.add(
          Math.round(
            row.getBoundingClientRect().top - el.getBoundingClientRect().top
          )
        )
      }
      return [...seen]
    }, id)
  for (const id of ["m9", "m11", "m13"]) {
    await send.click()
    const anchor = vp.locator(`[data-message-id="${id}"]`)
    await expect
      .poll(async () => {
        const [a, v] = await Promise.all([
          anchor.boundingBox(),
          vp.boundingBox(),
        ])
        return Math.round(a!.y - v!.y)
      })
      .toBe(64)
    expect(await drift(id)).toEqual([64])
    await expect(send).toBeEnabled({ timeout: ANSWERED })
  }
  expect(
    await page.evaluate(() => (window as unknown as { seen: string[] }).seen)
  ).toEqual(["false"])
})

// Khung vừa vào màn thì mọi hàng mới có chiều cao thật, nội dung ngắn lại hẳn, trình duyệt kéo khung xuống đáy: trúng ngay lúc tin
// vừa gửi đang chờ hoặc đang chạy tới chỗ của nó.
test("message scroller: tin vừa gửi đi một mạch lên chỗ của nó, không nháy tới nơi rồi lùi lại", async ({
  page,
}) => {
  for (const frames of [0, 1, 2, 3, 4]) {
    await page.goto(URL)
    await ready(page)
    const seen = await page
      .getByRole("button", { name: "Send a message" })
      .evaluate(async (button, frames) => {
        const painted = () =>
          new Promise((resolve) =>
            requestAnimationFrame(() => {
              const after = new MessageChannel()
              after.port1.onmessage = resolve
              after.port2.postMessage(0)
            })
          )
        const view = document.querySelector(
          '[aria-label="Checkout conversation"]'
        )!
        button.scrollIntoView({ behavior: "instant", block: "end" })
        for (let i = 0; i < frames; i++) await painted()
        ;(button as HTMLButtonElement).click()
        const seen: [top: number, at: number][] = []
        const start = performance.now()
        while (performance.now() - start < 1000) {
          await painted()
          const row = view.querySelector('[data-message-id="m9"]')
          if (row)
            seen.push([
              Math.round(
                row.getBoundingClientRect().top -
                  view.getBoundingClientRect().top
              ),
              performance.now(),
            ])
        }
        return seen
      }, frames)
    const tops = seen.map(([top]) => top)
    const path = `sau ${frames} khung hình: ${tops}`
    expect(tops.at(-1), path).toBe(64)
    // Lướt mất khoảng 300 ms, nhảy thì chỉ một khung hình. Đo thời gian, không đếm vị trí: máy bận vẽ thưa.
    const left = seen[tops.lastIndexOf(tops[0]!)]![1]
    const there = seen[tops.indexOf(64)]![1]
    expect(there - left, path).toBeGreaterThan(150)
    for (const [i, top] of tops.slice(1).entries())
      expect(top, path).toBeLessThanOrEqual(tops[i]!)
  }
})

test("message scroller: tắt chuyển động thì cuộn nhảy thẳng", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto(URL)
  await ready(page)
  const vp = page.getByRole("region", { name: "Checkout conversation" })
  await vp.scrollIntoViewIfNeeded()
  const top = await vp.evaluate(async (el) => {
    const button = [...document.querySelectorAll("button")].find(
      (b) => b.textContent === "Jump to first message"
    )!
    button.click()
    // Vài khung hình đủ để tới nơi khi nhảy thẳng, chưa đủ khi cuộn êm.
    for (let i = 0; i < 5; i++) await new Promise(requestAnimationFrame)
    return el.scrollTop
  })
  expect(top).toBe(0)
})

test("nhảy giữa các câu hỏi: ô chọn đi theo chỗ đang đọc, chọn câu nào thì tới câu đó", async ({
  page,
}) => {
  await page.goto(URL)
  await ready(page)
  const example = section(page, "questions")
  const view = example.getByRole("region", { name: "Weekend in Da Nang" })
  const picker = example.getByRole("combobox", { name: "Go to question" })
  await view.scrollIntoViewIfNeeded()
  await expect(picker).toHaveText("What should we pack?")

  // Cuộn từ dưới lên: qua đủ năm câu, không bỏ câu nào.
  const seen = [(await picker.textContent())!]
  for (let top = 1; top > 0;) {
    top = await view.evaluate(async (el) => {
      el.scrollTop -= 40
      for (let i = 0; i < 3; i++) await new Promise(requestAnimationFrame)
      return el.scrollTop
    })
    const now = (await picker.textContent())!
    if (seen.at(-1) !== now) seen.push(now)
  }
  expect(seen).toEqual([
    "What should we pack?",
    "How much will it cost for two?",
    "What if it rains?",
    "Where should we stay?",
    "Can you plan a weekend in Da Nang?",
  ])

  await picker.click()
  await clickItem(page.getByRole("option", { name: "What if it rains?" }))
  // Ô chọn đổi ngay, không chạy qua các câu ở giữa trong lúc cuộn.
  await expect(picker).toHaveText("What if it rains?")
  await expect.poll(() => rowTop(view, "rain")).toBe(64)
  await expect(picker).toHaveText("What if it rains?")
  await expect(picker).toBeFocused()
})

test("cuộn ngược lên từng nấc: chữ đang đọc xuống đúng một nấc, hàng vừa lộ ra không đẩy đi", async ({
  page,
}) => {
  await page.goto(URL)
  await ready(page)
  const view = section(page, "questions").getByRole("region")
  await show(view)
  const steps = await view.evaluate(async (el) => {
    const rows = [...el.querySelectorAll("[data-message-id]")]
    const tops = () => rows.map((row) => row.getBoundingClientRect().top)
    const steps: number[] = []
    while (el.scrollTop > 40) {
      const before = tops()
      const seen = before.findIndex(
        (top) => top >= el.getBoundingClientRect().top
      )
      el.scrollTop -= 40
      for (let i = 0; i < 4; i++) await new Promise(requestAnimationFrame)
      steps.push(Math.round(tops()[seen]! - before[seen]!))
    }
    return steps
  })
  expect(steps.length).toBeGreaterThan(8)
  expect(steps).toEqual(steps.map(() => 40))
})

test("tin chưa đọc: mở ở tin đầu tiên, nút về cuối đếm đúng số tin còn lại", async ({
  page,
}) => {
  await page.goto(URL)
  await ready(page)
  const example = section(page, "unread")
  const view = example.getByRole("region", { name: "Team lunch" })
  const receive = example.getByRole("button", { name: "Receive a message" })
  const jump = example.locator("[data-slot=message-scroller-button]")
  await show(view)
  await expect.poll(() => rowTop(view, "n10")).toBe(64)
  await inFullView(example.getByText("New messages", { exact: true }))

  /** Số tin nằm hẳn dưới đáy khung. */
  const below = () =>
    view.evaluate((el) => {
      const edge = el.getBoundingClientRect().bottom - 1
      return [...el.querySelectorAll("[data-message-id]")].filter(
        (row) => row.getBoundingClientRect().top >= edge
      ).length
    })
  const words = (count: number) =>
    `${count} new ${count === 1 ? "message" : "messages"}`
  const first = await below()
  expect(first).toBeGreaterThan(1)
  await expect(jump).toHaveText(words(first))
  await expect(jump).toHaveAccessibleName(words(first))
  await receive.click()
  await expect(jump).toHaveText(words(first + 1))

  // Đọc xuống tới đâu số giảm tới đó; cuộn ngược lên thì tin đã đọc không thành chưa đọc.
  await view.evaluate((el) => (el.scrollTop += 180))
  const now = await below()
  expect(now).toBeLessThan(first + 1)
  expect(now).toBeGreaterThan(0)
  await expect(jump).toHaveText(words(now))
  await view.evaluate((el) => (el.scrollTop -= 180))
  await page.waitForTimeout(100)
  await expect(jump).toHaveText(words(now))

  // Về cuối: hết tin mới, nút ẩn, tin tới sau thì khung đi theo.
  await jump.click()
  await expect(jump).toHaveAttribute("data-active", "false")
  await expect(view).toBeFocused()
  await receive.click()
  const latest = example.getByText("I will bring the birthday card for Sara.", {
    exact: true,
  })
  await inFullView(latest)
  await expect(jump).toHaveAttribute("data-active", "false")
  // Cuộn lên khi đã đọc hết: nút tròn không có số.
  await view.evaluate((el) => (el.scrollTop = 0))
  await expect(jump).toHaveAttribute("data-active", "true")
  await expect(jump).toHaveAccessibleName("Scroll to end")
})

test("tin chưa đọc: hàng phía trên vừa đổi chiều cao mà trình duyệt báo cuộn trước khi khung đo lại thì tin chưa thấy không thành đã đọc", async ({
  page,
}) => {
  await page.goto(URL)
  await ready(page)
  const example = section(page, "unread")
  const view = example.getByRole("region", { name: "Team lunch" })
  const jump = example.locator("[data-slot=message-scroller-button]")
  await show(view)
  await expect.poll(() => rowTop(view, "n10")).toBe(64)
  const before = (await jump.textContent())!
  expect(before).toMatch(/^\d+ new messages$/)
  // Ngắn lại không quá phần còn cuộn được bên dưới: quá nữa thì trình duyệt kéo về cuối, là chuyện khác.
  for (const height of ["180px", ""]) {
    await view.evaluate(async (el, height) => {
      el.style.overflowAnchor = "none"
      el.querySelector<HTMLElement>("[data-message-id]")!.style.minHeight =
        height
      el.dispatchEvent(new Event("scroll"))
      for (let i = 0; i < 5; i++) await new Promise(requestAnimationFrame)
    }, height)
    expect(await rowTop(view, "n10")).toBe(64)
    await expect(jump).toHaveText(before)
  }
})

test("đổi cỡ khung: tin đang nhắm tới vẫn cách đỉnh 64, dù trình duyệt đã tự dời chỗ cuộn", async ({
  page,
}) => {
  await page.goto(URL)
  await ready(page)
  const view = page.getByRole("region", { name: "Team lunch" })
  await show(view)
  await expect.poll(() => rowTop(view, "n10")).toBe(64)
  // Đứng yên một nhịp mới tính là đã tới nơi.
  await page.waitForTimeout(400)

  /**
   * Đổi bề rộng khung như lúc xoay ngang điện thoại: chữ xuống dòng khác, trình duyệt dời chỗ cuộn để hàng trên cùng đứng yên và
   * báo "cuộn" trước khi component kịp tính lại. `extra`: người đọc cũng vuốt thêm đúng lúc đó.
   */
  const resize = (width: string, extra = 0) =>
    view.evaluate(
      async (el, [width, extra]) => {
        el.style.overflowAnchor = "none"
        const rows = [...el.querySelectorAll<HTMLElement>("[data-message-id]")]
        const first = rows.find(
          (r) => r.offsetTop + r.offsetHeight > el.scrollTop
        )!
        const before = first.offsetTop
        el.closest<HTMLElement>(".w-full")!.style.width = width
        const grown = first.offsetTop - before
        el.scrollTop += grown + extra
        el.dispatchEvent(new Event("scroll"))
        for (let i = 0; i < 3; i++) await new Promise(requestAnimationFrame)
        return grown
      },
      [width, extra] as const
    )
  expect(await resize("280px")).toBeGreaterThan(0)
  expect(await rowTop(view, "n10")).toBe(64)
  expect(await resize("")).toBeLessThan(0)
  expect(await rowTop(view, "n10")).toBe(64)

  await resize("280px", 40)
  expect(await rowTop(view, "n10")).not.toBe(64)
})

test("Safari: chạm nút về cuối thì focus về vùng cuộn khi nút ẩn", async ({
  page,
}) => {
  await safariFocus(page)
  await page.goto(URL)
  await ready(page)
  const example = section(page, "unread")
  const jump = example.locator("[data-slot=message-scroller-button]")
  await expect(jump).toHaveAttribute("data-active", "true")
  await jump.click()
  await expect(jump).toHaveAttribute("data-active", "false")
  await expect(
    example.getByRole("region", { name: "Team lunch" })
  ).toBeFocused()
})

test("mép trên cửa sổ nằm giữa khung chat vừa hiện ra: trang đứng yên, không bị đẩy theo tin", async ({
  page,
}) => {
  // Chrome giữ chỗ cho trang theo phần tử sâu nhất đang thấy, kể cả một dòng tin. Tin vừa vẽ ra thấp hơn chiều cao đoán trước thì trang bị
  // đẩy đi 308 px dù bố cục không đổi, người đang nhấn nút trong khung thì nhả ra ở chỗ khác.
  await page.goto(URL)
  await ready(page)
  const view = section(page, "unread").getByRole("region", {
    name: "Team lunch",
  })
  const [from, to] = await view.evaluate(async (el) => {
    const top = Math.round(el.getBoundingClientRect().top + scrollY + 200)
    scrollTo({ top, behavior: "instant" })
    for (let i = 0; i < 20; i++) await new Promise(requestAnimationFrame)
    return [top, Math.round(scrollY)]
  })
  expect(to).toBe(from)
})

test("tải tin cũ hơn: hàng đang đọc đứng yên, hết tin cũ thì focus về khung", async ({
  page,
}) => {
  await page.goto(URL)
  await ready(page)
  const example = section(page, "unread")
  const view = example.getByRole("region", { name: "Team lunch" })
  const load = example.getByRole("button", { name: "Load earlier messages" })
  await view.scrollIntoViewIfNeeded()
  for (const [first, next] of [
    ["n7", "n4"],
    ["n4", "n1"],
  ] as const) {
    await view.evaluate(async (el) => {
      el.scrollTo({ top: 0, behavior: "instant" })
      // Hàng vừa lộ ra qua khung hình sau mới có chiều cao thật.
      for (let i = 0; i < 3; i++) await new Promise(requestAnimationFrame)
    })
    const top = await rowTop(view, first)
    await expect(view.locator(`[data-message-id=${next}]`)).toHaveCount(0)
    await load.press("Enter")
    await expect(view.locator(`[data-message-id=${next}]`)).toHaveCount(1)
    await page.waitForTimeout(200)
    expect(await rowTop(view, first)).toBe(top)
  }
  await expect(load).toHaveCount(0)
  await expect(view).toBeFocused()
  await view.press("Home")
  await inFullView(
    example.getByText("Start of the conversation", { exact: true })
  )
})
