import { expect, test, type Locator, type Page } from "@playwright/test"

import { ready } from "./hydrated"

// Message scroller, những tình huống khó, trên trang /review/message-scroller: khung cao 400 px, hàng rN chẵn là câu hỏi.

const URL = "/review/message-scroller"

const at = (page: Page, name: string) => page.locator(`[data-case="${name}"]`)
const view = (frame: Locator) => frame.getByRole("region")
const press = (frame: Locator, name: string) =>
  frame.getByRole("button", { name, exact: true }).click()
/** Bấm mà không dời chuột, không đổi focus, không cuộn trang. */
const hit = (frame: Locator, name: string) =>
  frame
    .getByRole("button", { name, exact: true })
    .evaluate((el) => (el as HTMLElement).click())

/** Đưa khung vào màn. Hàng vừa lộ ra mới có chiều cao thật nên chờ chiều cao đứng yên. */
const show = (frame: Locator) =>
  frame.evaluate(async (el) => {
    el.scrollIntoView({ behavior: "instant" })
    const view = el.querySelector("[role=region]")!
    for (let height = 0, same = 0; same < 6;) {
      await new Promise(requestAnimationFrame)
      same = view.scrollHeight === height ? same + 1 : 0
      height = view.scrollHeight
    }
  })

async function open(page: Page, name = "mặc định") {
  await page.goto(URL)
  await ready(page)
  await show(at(page, name))
  return at(page, name)
}

/** Vị trí cuộn và còn cách đáy bao nhiêu, đo khi khung hình vừa vẽ xong. */
const place = (frame: Locator) =>
  view(frame).evaluate(
    (el) =>
      new Promise<{ top: number; left: number }>((resolve) =>
        requestAnimationFrame(() => {
          const after = new MessageChannel()
          after.port1.onmessage = () =>
            resolve({
              top: Math.round(el.scrollTop),
              left: Math.round(
                el.scrollHeight - el.clientHeight - el.scrollTop
              ),
            })
          after.port2.postMessage(0)
        })
      )
  )
const left = async (frame: Locator) => (await place(frame)).left

/**
 * Chữ đang chạy mà khung vẫn sát đáy. Có lúc dòng mới đã vào mà chưa vẽ, nên hỏi tới khi gặp lúc vừa vẽ xong; khung không đi theo
 * thì mỗi lần hỏi một xa hơn.
 */
const follows = (frame: Locator) =>
  expect.poll(() => left(frame), { intervals: [20] }).toBeLessThanOrEqual(1)

/**
 * Sau cú cuộn lên khung chờ 200 ms rồi mới đi theo tiếp. Máy bận mà đo xong muộn hơn nhịp đó thì khung kéo về là đúng, nên đo lại; đo
 * kịp rồi thì lấy ngay kết quả ấy, không thử thêm lần nào.
 */
async function inTime(
  frame: Locator,
  measure: () => Promise<{ pulled: number; late: number }>
) {
  for (let tries = 0; ; tries++) {
    const { pulled, late } = await measure()
    if (late < 190) return pulled
    expect(tries, "Máy bận quá, chưa lần nào đo kịp").toBeLessThan(20)
    await scrollTo(frame, 1e6)
    await expect.poll(() => left(frame)).toBeLessThanOrEqual(1)
  }
}

/** Mép trên của một hàng so với đỉnh khung. */
const rowTop = (frame: Locator, id: string) =>
  frame.evaluate((el, id) => {
    const view = el.querySelector("[role=region]")!
    const row = el.querySelector(`[data-row="${id}"]`)!
    return Math.round(
      row.getBoundingClientRect().top - view.getBoundingClientRect().top
    )
  }, id)

const scrollTo = (frame: Locator, top: number) =>
  view(frame).evaluate(async (el, top) => {
    el.scrollTo({ top, behavior: "instant" })
    // Sự kiện scroll tới ở khung hình sau.
    for (let i = 0; i < 3; i++) await new Promise(requestAnimationFrame)
  }, top)

/** Safari 26 trở về trước: không tự giữ chỗ khi hàng phía trên đổi chiều cao, nên component cũng vẽ đủ mọi hàng. */
const oldSafari = (page: Page) =>
  page.addStyleTag({
    content:
      "[role=region]{overflow-anchor:none!important}[data-row]{content-visibility:visible!important}",
  })

/** Hàng đầu tiên có mặt trong khung. */
const firstSeen = (frame: Locator) =>
  frame.evaluate((el) => {
    const edge = el.querySelector("[role=region]")!.getBoundingClientRect().top
    return [...el.querySelectorAll<HTMLElement>("[data-row]")].find(
      (row) => row.getBoundingClientRect().bottom > edge + 1
    )!.dataset.row!
  })

/** Bấm một nút rồi đo mép trên của một hàng sau khi vẽ xong từng khung hình. Đứng yên thì chỉ có một giá trị. */
const film = (frame: Locator, id: string, button: string, frames = 15) =>
  frame.evaluate(
    async (el, { id, button, frames }) => {
      const view = el.querySelector("[role=region]")!
      const row = el.querySelector(`[data-row="${id}"]`)!
      const top = () =>
        Math.round(
          row.getBoundingClientRect().top - view.getBoundingClientRect().top
        )
      const seen = [top()]
      ;[...el.querySelectorAll("button")]
        .find((b) => b.textContent === button)!
        .click()
      for (let i = 0; i < frames; i++) {
        await new Promise((resolve) =>
          requestAnimationFrame(() => {
            const after = new MessageChannel()
            after.port1.onmessage = resolve
            after.port2.postMessage(0)
          })
        )
        seen.push(top())
      }
      return [...new Set(seen)]
    },
    { id, button, frames }
  )

/** Bấm lần lượt các nút làm nội dung dài thêm; đo khoảng còn cách đáy sau khi vẽ xong từng khung hình. */
const gaps = (frame: Locator, names: string[]) =>
  frame.evaluate(async (el, names) => {
    const view = el.querySelector("[role=region]")!
    const seen: number[] = []
    for (const name of names) {
      const height = view.scrollHeight
      ;[...el.querySelectorAll("button")]
        .find((b) => b.textContent === name)!
        .click()
      for (let i = 0; i < 6; i++) {
        await new Promise((resolve) =>
          requestAnimationFrame(() => {
            const after = new MessageChannel()
            after.port1.onmessage = resolve
            after.port2.postMessage(0)
          })
        )
        seen.push(view.scrollHeight - view.clientHeight - view.scrollTop)
      }
      if (view.scrollHeight <= height) seen.push(999)
    }
    return seen.map(Math.round)
  }, names)

test.describe("máy chủ gửi sẵn", () => {
  test.use({ javaScriptEnabled: false })

  test("chưa có JavaScript: hội thoại mở sẵn ở tin cuối, kiểu nào cũng đọc được", async ({
    page,
  }) => {
    await page.goto(URL)
    const gap = (name: string, id: string) =>
      at(page, name).evaluate((el, id) => {
        const view = el.querySelector("[role=region]")!
        const row = el.querySelector(`[data-row="${id}"]`)!
        return Math.round(
          view.getBoundingClientRect().bottom -
            row.getBoundingClientRect().bottom
        )
      }, id)
    expect(await gap("mặc định", "r119")).toBe(0)
    expect(await rowTop(at(page, "từ đầu"), "r100")).toBe(0)
    // Ít tin thì vẫn xếp từ trên xuống.
    expect(await rowTop(at(page, "một lượt"), "r100")).toBe(0)
    for (const name of ["lượt cuối dài", "một tin"])
      await expect(view(at(page, name))).toHaveCSS("visibility", "visible")
    // Danh sách canh giữa bằng mx-auto rộng như lúc trang đã chạy, không co theo chữ.
    await expect(at(page, "canh giữa").getByRole("log")).toHaveCSS(
      "width",
      "320px"
    )
  })
})

test("trang tải chậm: mở ở một tin giữa chừng thì ẩn tới khi biết chỗ, quá 3 giây thì vẫn hiện", async ({
  page,
}) => {
  await page.route(/\.js(\?|$)/, (route) => route.abort())
  await page.goto(URL, { waitUntil: "commit" })
  // getByRole bỏ qua phần tử đang ẩn.
  const waiting = at(page, "một tin").locator("[role=region]")
  await expect(waiting).toHaveCSS("visibility", "hidden")
  await expect(view(at(page, "mặc định"))).toHaveCSS("visibility", "visible")
  expect(
    await waiting.evaluate((el) =>
      el.getAnimations().map((item) => item.effect!.getComputedTiming().delay)
    )
  ).toEqual([3000])
  await expect(waiting).toHaveCSS("visibility", "visible")
})

test("người đọc cuộn trước khi trang chạy xong thì không bị kéo về", async ({
  page,
}) => {
  let release = () => {}
  const gate = new Promise<void>((resolve) => (release = resolve))
  await page.route(/\.js(\?|$)/, async (route) => {
    await gate
    await route.continue()
  })
  await page.goto(URL, { waitUntil: "commit" })
  const end = at(page, "mặc định")
  const start = at(page, "từ đầu")
  await expect(start.locator("[data-row=r119]")).toBeAttached()
  // Khung còn xếp ngược: số âm là cách đáy.
  await view(end).evaluate((el) => (el.scrollTop = -300))
  await view(start).evaluate((el) => (el.scrollTop = 250))
  const seen = await firstSeen(end)
  const top = await rowTop(end, seen)
  release()
  await expect(end.locator("[data-edges]")).toHaveText("false false")
  await expect(start.locator("[data-edges]")).toHaveText("false false")
  expect(await rowTop(end, seen)).toBe(top)
  expect((await place(start)).top).toBe(250)
})

test("mỗi kiểu mở đứng đúng chỗ", async ({ page }) => {
  await page.goto(URL)
  await ready(page)
  const edges = (name: string) => at(page, name).locator("[data-edges]")
  const current = (name: string) => at(page, name).locator("[data-current]")
  await expect(edges("mặc định")).toHaveText("false true")
  await expect(current("mặc định")).toHaveText("r118")
  await expect(edges("từ đầu")).toHaveText("true false")
  await expect(current("từ đầu")).toHaveText("r100")
  // Câu trả lời cuối dài: đọc từ câu hỏi, chừa 64 px của tin trước.
  // Khung nằm dưới màn hình lúc tải trang: tới khi lộ ra, hàng có chiều cao thật thì vẫn đúng chỗ.
  await page.waitForTimeout(1600)
  await show(at(page, "lượt cuối dài"))
  await expect(current("lượt cuối dài")).toHaveText("r106")
  expect(await rowTop(at(page, "lượt cuối dài"), "r106")).toBe(64)
  // Lượt cuối ngắn thì cả lượt nằm gọn ở đáy, không chừa khoảng trống.
  await expect(edges("lượt cuối ngắn")).toHaveText("false true")
  await expect(current("lượt cuối ngắn")).toHaveText("r106")
  expect(
    await at(page, "lượt cuối ngắn")
      .locator("[data-slot=message-scroller-slack]")
      .evaluate((el) => el.clientHeight)
  ).toBe(0)
  await show(at(page, "một tin"))
  await expect(view(at(page, "một tin"))).toHaveCSS(
    "transition-property",
    "none"
  )
  await expect(current("một tin")).toHaveText("r104")
  expect(await rowTop(at(page, "một tin"), "r104")).toBe(64)
  // Hội thoại trống: không có nút nào, không có tin nào.
  await expect(edges("trống")).toHaveText("true true")
  await expect(current("trống")).toHaveText("null")
  await expect(
    at(page, "trống").getByRole("button", { name: /^Scroll to/ })
  ).toHaveCount(0)
})

for (const native of [true, false])
  test(`tải tin cũ: hàng đang đọc đứng yên, ${native ? "trình duyệt có" : "trình duyệt không có"} overflow-anchor`, async ({
    page,
  }) => {
    await page.goto(URL)
    await ready(page)
    if (!native) await oldSafari(page)
    for (const name of ["mặc định", "nút tải", "không id"]) {
      const frame = at(page, name)
      await show(frame)
      for (const top of [0, 300, 1e6]) {
        await scrollTo(frame, top)
        // Nút tải nằm trên cùng thì tin đầu tiên mới là thứ đang đọc.
        const id = await firstSeen(frame)
        const height = await view(frame).evaluate((el) => el.scrollHeight)
        const seen = await film(frame, id, "Tải tin cũ")
        expect(seen, `${name}, cuộn tới ${top}`).toHaveLength(1)
        expect(
          await view(frame).evaluate((el) => el.scrollHeight)
        ).toBeGreaterThan(height + 100)
      }
      // Một lượt cũ có câu hỏi: không nhầm là câu vừa gửi.
      await scrollTo(frame, 0)
      const id = await firstSeen(frame)
      expect(await film(frame, id, "Tải một lượt cũ", 40)).toHaveLength(1)
      // Bớt hàng ở trên cũng vậy.
      await scrollTo(frame, 1000)
      const kept = await firstSeen(frame)
      expect(await film(frame, kept, "Xoá bốn tin đầu")).toHaveLength(1)
    }
  })

test("tải tin cũ lúc khung nằm ngoài màn hình: cuộn trang tới thì hàng đang đọc vẫn ở chỗ cũ", async ({
  page,
}) => {
  const frame = await open(page, "nút tải")
  // Nút tải còn thấy trên cùng, nên tin vừa tải lộ ra một phần ngay trên hàng đang đọc.
  await scrollTo(frame, 0)
  const id = await firstSeen(frame)
  const top = await rowTop(frame, id)
  expect(top).toBeGreaterThan(20)
  await page.evaluate(() =>
    window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" })
  )
  await hit(frame, "Tải tin cũ")
  await page.waitForTimeout(200)
  // Hàng chưa vẽ chỉ có chiều cao tạm; lộ ra mới có chiều cao thật.
  await show(frame)
  expect(await rowTop(frame, id)).toBe(top)
})

test("ảnh trong tin cũ vừa tải hiện ra sau, tin đó còn thấy một phần: hàng đang đọc vẫn đứng yên", async ({
  page,
}) => {
  const frame = await open(page, "nút tải")
  await oldSafari(page)
  await scrollTo(frame, 0)
  const top = await rowTop(frame, "r100")
  expect(top).toBeGreaterThan(20)
  expect(await film(frame, "r100", "Tải tin cũ")).toEqual([top])
  const before = await place(frame)
  await frame
    .locator("[data-row=r99]")
    .evaluate((el) => (el.style.paddingBottom = "120px"))
  await expect.poll(async () => (await place(frame)).top).toBe(before.top + 120)
  expect(await rowTop(frame, "r100")).toBe(top)
})

test("ảnh ở tin phía trên hiện ra: trình duyệt không tự giữ thì khung giữ", async ({
  page,
}) => {
  const frame = await open(page)
  await oldSafari(page)
  await scrollTo(frame, 600)
  const id = await firstSeen(frame)
  const before = await rowTop(frame, id)
  const { top } = await place(frame)
  await frame
    .locator("[data-row=r100]")
    .evaluate((el) => (el.style.paddingTop = "120px"))
  await expect.poll(async () => (await place(frame)).top).toBe(top + 120)
  expect(await rowTop(frame, id)).toBe(before)
})

test("đang ở cuối thì đi theo chữ mới và tin mới, không hở một khung hình nào", async ({
  page,
}) => {
  const frame = await open(page)
  expect(await left(frame)).toBeLessThanOrEqual(1)
  const seen = await gaps(frame, [
    "Thêm dòng",
    "Thêm đoạn",
    "Nhận tin",
    "Thêm dòng",
  ])
  expect(seen).toHaveLength(24)
  expect(Math.max(...seen)).toBeLessThanOrEqual(1)
})

test("nơi dùng đặt đệm và scroll-behavior: smooth lên vùng cuộn: vẫn đúng chỗ, vẫn tới ngay", async ({
  page,
}) => {
  const frame = await open(page, "có đệm")
  expect(await left(frame)).toBeLessThanOrEqual(1)
  const seen = await gaps(frame, ["Thêm dòng", "Nhận tin"])
  expect(seen).toHaveLength(12)
  expect(Math.max(...seen)).toBeLessThanOrEqual(1)
  // Đệm không để dư chỗ cuộn bên dưới lượt vừa gửi, nên không có nút về cuối.
  await press(frame, "Gửi")
  await expect.poll(() => rowTop(frame, "r122")).toBe(64)
  await page.waitForTimeout(300)
  expect(await left(frame)).toBeLessThanOrEqual(1)
  await expect(frame.locator("[data-edges]")).toHaveText("false true")
  await scrollTo(frame, 0)
  const id = await firstSeen(frame)
  expect(await film(frame, id, "Tải tin cũ")).toHaveLength(1)
})

const LEAVE: Record<string, (page: Page, frame: Locator) => Promise<unknown>> =
  {
    "lăn chuột": async (page, frame) => {
      const box = (await view(frame).boundingBox())!
      await page.mouse.move(box.x + 50, box.y + 100)
      await page.mouse.wheel(0, -200)
    },
    "phím PageUp": async (page, frame) => {
      await view(frame).focus()
      await page.keyboard.press("PageUp")
    },
    // Kéo thanh cuộn, tìm trong trang, chuyển focus tới một liên kết ở trên: chỉ có sự kiện scroll.
    "chỉ có sự kiện scroll": (page, frame) =>
      view(frame).evaluate((el) => (el.scrollTop -= 200)),
  }
for (const [name, leave] of Object.entries(LEAVE))
  test(`chữ đang chạy mà cuộn lên (${name}) thì đứng yên, về cuối thì đi theo lại`, async ({
    page,
  }) => {
    const frame = await open(page)
    await press(frame, "Chạy chữ")
    await page.waitForTimeout(300)
    await follows(frame)
    await leave(page, frame)
    await expect(frame.locator("[data-edges]")).toHaveText("false false")
    // Cú cuộn êm của trình duyệt chạy xong rồi mới đo.
    await page.waitForTimeout(600)
    const before = await place(frame)
    await page.waitForTimeout(400)
    const after = await place(frame)
    expect(after.top).toBe(before.top)
    expect(after.left).toBeGreaterThan(before.left + 40)
    // Tự cuộn về đáy.
    await scrollTo(frame, 1e6)
    await page.waitForTimeout(400)
    await follows(frame)
    await press(frame, "Dừng")
  })

// Firefox huỷ cú cuộn êm vừa bắt đầu khi có mã đặt lại chỗ cuộn. Giả lại: có sự kiện lăn hay bấm phím, trang mới nhích 1 px thì chữ
// mới tới; khung không được kéo về cuối.
for (const [name, up] of [
  ["lăn chuột lên", { wheel: -100 }],
  ["phím mũi tên lên", { key: "ArrowUp" }],
  ["phím PageUp", { key: "PageUp" }],
  ["phím Home", { key: "Home" }],
  ["phím Shift+Space", { key: " ", shiftKey: true }],
] as const)
  test(`vừa bắt đầu cuộn lên (${name}) mà chữ mới tới thì không bị kéo về; không ai cuộn đi thì lát sau đi theo tiếp`, async ({
    page,
  }) => {
    const frame = await open(page)
    const start = (nudge: number) =>
      frame.evaluate(
        async (el, [up, nudge]) => {
          const view = el.querySelector("[role=region]")!
          const from = performance.now()
          const frames = async (n: number) => {
            for (let i = 0; i < n; i++) await new Promise(requestAnimationFrame)
          }
          view.dispatchEvent(
            "wheel" in up
              ? new WheelEvent("wheel", { deltaY: up.wheel, bubbles: true })
              : new KeyboardEvent("keydown", { ...up, bubbles: true })
          )
          view.scrollTop -= nudge
          const top = view.scrollTop
          await frames(1)
          ;[...el.querySelectorAll("button")]
            .find((b) => b.textContent === "Thêm dòng")!
            .click()
          await frames(3)
          return {
            pulled: view.scrollTop - top,
            late: performance.now() - from,
          }
        },
        [up, nudge] as const
      )
    expect(await inTime(frame, () => start(1))).toBe(0)
    // Nút về cuối chưa hiện: chưa biết người đọc có đi thật không.
    await expect(frame.locator("[data-edges]")).toHaveText("false true")
    // Hết nhịp mà vẫn ở đó (cú lăn cuộn một khối mã bên trong chẳng hạn) thì đi theo tiếp.
    await expect.poll(() => left(frame)).toBeLessThanOrEqual(1)
    // Đi thật thì thôi đi theo.
    await start(1)
    const { top } = await place(frame)
    await scrollTo(frame, top - 30)
    await expect(frame.locator("[data-edges]")).toHaveText("false false")
    await page.waitForTimeout(400)
    await hit(frame, "Thêm dòng")
    await page.waitForTimeout(200)
    expect((await place(frame)).top).toBe(top - 30)
  })

test("lăn lên liên tục thì nhịp chờ tính từ cú lăn cuối", async ({ page }) => {
  const frame = await open(page)
  const measure = () =>
    frame.evaluate(async (el) => {
      const view = el.querySelector("[role=region]")!
      const wheel = () =>
        view.dispatchEvent(
          new WheelEvent("wheel", { deltaY: -100, bubbles: true })
        )
      const until = async (time: number) => {
        while (performance.now() < time)
          await new Promise(requestAnimationFrame)
      }
      const start = performance.now()
      wheel()
      await until(start + 140)
      const again = performance.now()
      wheel()
      view.scrollTop -= 1
      const top = view.scrollTop
      // Cú lăn đầu đã hết nhịp, cú sau thì chưa.
      await until(start + 240)
      ;[...el.querySelectorAll("button")]
        .find((b) => b.textContent === "Thêm dòng")!
        .click()
      for (let i = 0; i < 2; i++) await new Promise(requestAnimationFrame)
      return { pulled: view.scrollTop - top, late: performance.now() - again }
    })
  expect(await inTime(frame, measure)).toBe(0)
})

// Máy bận: người đọc cuộn đi ngay trước khi hết nhịp chờ, sự kiện scroll tới khung hình sau mới có.
test("cuộn đi đúng lúc hết nhịp chờ thì không bị kéo về", async ({ page }) => {
  const frame = await open(page)
  const { tried, nearest } = await frame.evaluate(async (el) => {
    const view = el.querySelector("[role=region]")!
    const nextFrame = () => new Promise(requestAnimationFrame)
    const wait = (ms: number) =>
      new Promise((resolve) => setTimeout(resolve, ms))
    let tried = 0
    let nearest = Infinity
    for (let i = 0; i < 60 && tried < 6; i++) {
      view.scrollTo({ top: 1e6, behavior: "instant" })
      await wait(50)
      await nextFrame()
      // Lệch nửa khung hình, để giờ hẹn rơi vào giữa hai khung hình.
      const half = performance.now() + 8
      while (performance.now() < half);
      const due = performance.now() + 200
      view.dispatchEvent(
        new WheelEvent("wheel", { deltaY: -100, bubbles: true })
      )
      while (due - performance.now() > 14) await nextFrame()
      // Máy vẽ trễ, giờ hẹn đã qua: làm lại.
      if (due - performance.now() < 1) continue
      view.scrollTop -= 60
      tried++
      await wait(100)
      nearest = Math.min(
        nearest,
        view.scrollHeight - view.clientHeight - view.scrollTop
      )
    }
    return { tried, nearest }
  })
  expect(tried).toBeGreaterThan(0)
  expect(nearest).toBeGreaterThan(50)
})

test("lăn tiếp ngay sau khi hết nhịp chờ thì chờ lại từ đầu", async ({
  page,
}) => {
  const frame = await open(page)
  const measure = () =>
    frame.evaluate(async (el) => {
      const view = el.querySelector("[role=region]")!
      const nextFrame = () => new Promise(requestAnimationFrame)
      const wheel = () =>
        view.dispatchEvent(
          new WheelEvent("wheel", { deltaY: -100, bubbles: true })
        )
      // Khung hình chạy đều. Đang nghỉ thì trình duyệt vẽ ngay khi được hẹn, cú lăn sau không chen vào giữa được.
      let beat = 0
      const tick = () => (beat = requestAnimationFrame(tick))
      tick()
      await nextFrame()
      // Lệch nửa khung hình: hết nhịp rồi thì khung hình kế còn cách vài mili giây, cú lăn sau rơi vào đúng quãng đó.
      const half = performance.now() + 8
      while (performance.now() < half);
      wheel()
      await new Promise((resolve) => setTimeout(resolve, 202))
      cancelAnimationFrame(beat)
      const again = performance.now()
      wheel()
      view.scrollTop -= 1
      const top = view.scrollTop
      await nextFrame()
      ;[...el.querySelectorAll("button")]
        .find((b) => b.textContent === "Thêm dòng")!
        .click()
      for (let i = 0; i < 2; i++) await nextFrame()
      return { pulled: view.scrollTop - top, late: performance.now() - again }
    })
  for (let i = 0; i < 4; i++) {
    expect(await inTime(frame, measure)).toBe(0)
    await expect.poll(() => left(frame)).toBeLessThanOrEqual(1)
  }
})

test("lăn chuột xuống lúc đang ở cuối thì vẫn đi theo chữ mới ngay", async ({
  page,
}) => {
  const frame = await open(page)
  const seen = await frame.evaluate(async (el) => {
    const view = el.querySelector("[role=region]")!
    const add = [...el.querySelectorAll("button")].find(
      (b) => b.textContent === "Thêm dòng"
    )!
    const seen: number[] = []
    for (let i = 0; i < 4; i++) {
      view.dispatchEvent(
        new WheelEvent("wheel", { deltaY: 100, bubbles: true })
      )
      add.click()
      for (let j = 0; j < 2; j++) await new Promise(requestAnimationFrame)
      seen.push(view.scrollHeight - view.clientHeight - view.scrollTop)
    }
    return seen
  })
  expect(Math.max(...seen)).toBeLessThanOrEqual(1)
})

test("đang giữ chuột thì chữ không chạy khỏi con trỏ, thả ra thì đi theo tiếp", async ({
  page,
}) => {
  const frame = await open(page)
  const add = () => hit(frame, "Thêm dòng")
  const line = (await frame.getByText("r118 dòng 1").boundingBox())!
  await page.mouse.move(line.x + 5, line.y + 8)
  await page.mouse.down()
  const { top } = await place(frame)
  await add()
  await add()
  await expect.poll(() => left(frame)).toBeGreaterThan(30)
  expect((await place(frame)).top).toBe(top)
  // Thả ra là về cuối ngay, nên nút về cuối không nháy lên.
  await expect(frame.locator("[data-edges]")).toHaveText("false true")
  await page.mouse.up()
  await expect.poll(() => left(frame)).toBeLessThanOrEqual(1)
})

test("bôi đen chữ thì thôi đi theo; bấm về cuối thì đi theo lại dù chữ còn đang bôi", async ({
  page,
}) => {
  const frame = await open(page)
  const add = () => hit(frame, "Thêm dòng")
  const chosen = () => page.evaluate(() => String(document.getSelection()))
  // Bôi đen chữ ngoài khung thì không liên quan.
  await frame
    .getByRole("heading")
    .evaluate((el) => document.getSelection()!.selectAllChildren(el))
  expect(await chosen()).toBe("mặc định")
  await add()
  await add()
  await page.waitForTimeout(200)
  expect(await left(frame)).toBeLessThanOrEqual(1)
  const line = (await frame.getByText("r118 dòng 1").boundingBox())!
  await page.mouse.move(line.x + 1, line.y + 8)
  await page.mouse.down()
  await page.mouse.move(line.x + 60, line.y + 8, { steps: 4 })
  await page.mouse.up()
  expect(await chosen()).toContain("r118")
  const { top } = await place(frame)
  await add()
  await add()
  await expect.poll(() => left(frame)).toBeGreaterThan(30)
  await page.waitForTimeout(200)
  expect((await place(frame)).top).toBe(top)
  await hit(frame, "Về cuối")
  await expect(frame.locator("[data-edges]")).toHaveText("false true")
  await page.waitForTimeout(300)
  expect(await chosen()).toContain("r118")
  await add()
  await add()
  await page.waitForTimeout(200)
  expect(await left(frame)).toBeLessThanOrEqual(1)
})

test("gửi câu hỏi: lên gần đỉnh rồi đứng yên, kể cả khi câu trả lời dài quá khung hay được trả lời lại", async ({
  page,
}) => {
  const frame = await open(page)
  await scrollTo(frame, 200)
  await press(frame, "Gửi")
  await expect.poll(() => rowTop(frame, "r120")).toBe(64)
  await expect(frame.locator("[data-current]")).toHaveText("r120")
  await expect(frame.locator("[data-edges]")).toHaveText("false true")
  await page.waitForTimeout(300)
  expect(await film(frame, "r120", "Thêm đoạn")).toEqual([64])
  expect(await film(frame, "r120", "Thêm đoạn")).toEqual([64])
  // Câu trả lời đã dài quá khung: có nút về cuối.
  await expect(frame.locator("[data-edges]")).toHaveText("false false")
  expect(await film(frame, "r120", "Trả lời lại")).toEqual([64])
  expect(await film(frame, "r120", "Thêm đoạn")).toEqual([64])
})

for (const native of [true, false])
  test(`gửi lúc đang ở cuối rồi tự cuộn một đoạn: không bị kéo tới cuối, trả lời lại thì chỗ đang đọc đứng yên, ${native ? "trình duyệt có" : "trình duyệt không có"} overflow-anchor`, async ({
    page,
  }) => {
    const frame = await open(page)
    if (!native) await oldSafari(page)
    await press(frame, "Gửi")
    await expect.poll(() => rowTop(frame, "r120")).toBe(64)
    await page.waitForTimeout(300)
    await press(frame, "Thêm đoạn")
    await press(frame, "Thêm đoạn")
    const { top } = await place(frame)
    // Đọc tiếp xuống một đoạn, chưa tới cuối: chữ mới không kéo đi.
    await scrollTo(frame, top + 40)
    expect(await rowTop(frame, "r120")).toBe(24)
    expect(await film(frame, "r120", "Thêm đoạn")).toEqual([24])
    // Câu trả lời ngắn lại thì trang hụt chiều cao: khoảng đệm bù vào, chỗ đang đọc không trôi.
    await scrollTo(frame, top - 30)
    expect(await rowTop(frame, "r120")).toBe(94)
    expect(await film(frame, "r120", "Trả lời lại")).toEqual([94])
  })

test("câu trả lời ngắn lại mà trình duyệt báo cuộn trước khi khung đo lại (Firefox): chỗ đang đọc vẫn đứng yên", async ({
  page,
}) => {
  const frame = await open(page)
  await press(frame, "Gửi")
  await expect.poll(() => rowTop(frame, "r120")).toBe(64)
  await page.waitForTimeout(300)
  await press(frame, "Thêm đoạn")
  await press(frame, "Thêm đoạn")
  await scrollTo(frame, (await place(frame)).top - 30)
  expect(await rowTop(frame, "r120")).toBe(94)
  const lost = await frame.evaluate(async (el) => {
    const view = el.querySelector("[role=region]")!
    const before = view.scrollTop
    ;[...el.querySelectorAll("button")]
      .find((b) => b.textContent === "Trả lời lại")!
      .click()
    while (view.scrollTop === before) await Promise.resolve()
    view.dispatchEvent(new Event("scroll"))
    for (let i = 0; i < 3; i++) await new Promise(requestAnimationFrame)
    return true
  })
  expect(lost).toBe(true)
  expect(await rowTop(frame, "r120")).toBe(94)
})

test("câu hỏi dài hơn khung chỉ chiếm nửa trên, thấy ngay câu trả lời", async ({
  page,
}) => {
  const frame = await open(page)
  await press(frame, "Gửi câu dài")
  // Khung cao 398 (400 trừ viền), khoảng cách hai hàng 12.
  await expect.poll(() => rowTop(frame, "r121")).toBe(199 + 12)
  await page.waitForTimeout(300)
  expect(await film(frame, "r121", "Thêm đoạn")).toEqual([211])
})

test("nhiều lượt cùng tới (tải trang tin mới) thì không nhảy tới lượt nào", async ({
  page,
}) => {
  const frame = await open(page)
  await scrollTo(frame, 300)
  const id = await firstSeen(frame)
  expect(await film(frame, id, "Tải trang tin mới", 40)).toHaveLength(1)
  await expect(frame.locator("[data-row=r123]")).toBeAttached()
})

test("câu hỏi đầu tiên của hội thoại trống đứng yên khi câu trả lời dài ra", async ({
  page,
}) => {
  for (const name of ["trống", "một lượt"]) {
    const frame = await open(page, name)
    if (name === "trống") await press(frame, "Gửi")
    await expect(frame.locator("[data-row=r100]")).toBeVisible()
    await expect(frame.locator("[data-edges]")).toHaveText("true true")
    expect(await film(frame, "r100", "Thêm đoạn")).toEqual([0])
    expect(await film(frame, "r100", "Thêm đoạn")).toEqual([0])
    await expect(frame.locator("[data-edges]")).toHaveText("true false")
  }
})

test("tin tới sau khi khung đã mở, và đổi hội thoại không có key: mở lại ở cuối", async ({
  page,
}) => {
  const frame = await open(page, "trống")
  await press(frame, "Tải xong")
  await expect(frame.locator("[data-edges]")).toHaveText("false true")
  expect(await left(frame)).toBeLessThanOrEqual(1)
  await scrollTo(frame, 100)
  await press(frame, "Đổi hội thoại")
  await expect(frame.locator("[data-current]")).toHaveText("s118")
  await expect.poll(() => left(frame)).toBeLessThanOrEqual(1)
})

test("scrollToItem: tới gần đỉnh hoặc giữa khung, trả về có tìm thấy hay không", async ({
  page,
}) => {
  const frame = await open(page)
  await press(frame, "Tới r104")
  await expect.poll(() => rowTop(frame, "r104")).toBe(64)
  await expect(frame.locator("[data-answer]")).toHaveText("true")
  await expect(frame.locator("[data-current]")).toHaveText("r104")
  await press(frame, "r107 vào giữa")
  await expect
    .poll(() =>
      frame.evaluate((el) => {
        const a = el.querySelector("[role=region]")!.getBoundingClientRect()
        const b = el.querySelector("[data-row=r107]")!.getBoundingClientRect()
        return Math.abs(a.top + a.height / 2 - (b.top + b.height / 2))
      })
    )
    .toBeLessThanOrEqual(1)
  // Nhảy tới một câu trả lời: lượt đang đọc là câu hỏi của nó.
  await expect(frame.locator("[data-current]")).toHaveText("r106")
  const before = await place(frame)
  await press(frame, "Tới tin không có")
  await expect(frame.locator("[data-answer]")).toHaveText("false")
  await page.waitForTimeout(300)
  expect(await place(frame)).toEqual(before)
  // Đứng ở đó, không đi theo tin mới.
  await press(frame, "Thêm đoạn")
  await page.waitForTimeout(200)
  expect((await place(frame)).top).toBe(before.top)
  // Người đọc cuộn đi thì không bị kéo về.
  await scrollTo(frame, before.top + 90)
  await press(frame, "Thêm đoạn")
  await page.waitForTimeout(200)
  expect((await place(frame)).top).toBe(before.top + 90)
})

test("đang đọc tới đâu: đúng các tin đang thấy, và đi qua đủ mọi lượt từ đầu tới cuối", async ({
  page,
}) => {
  const frame = await open(page)
  const turns: string[] = []
  const end = (await place(frame)).top
  for (let top = 0; top < end + 30; top += 30) {
    await scrollTo(frame, top)
    const truth = await frame.evaluate((el) => {
      const a = el.querySelector("[role=region]")!.getBoundingClientRect()
      return [...el.querySelectorAll<HTMLElement>("[data-row]")]
        .filter((row) => {
          const b = row.getBoundingClientRect()
          return b.bottom > a.top + 1 && b.top < a.bottom - 1
        })
        .map((row) => row.dataset.row)
        .join(" ")
    })
    expect(truth.split(" ").length).toBeGreaterThan(2)
    await expect(frame.locator("[data-visible]")).toHaveText(truth)
    const now = (await frame.locator("[data-current]").textContent())!
    if (turns.at(-1) !== now) turns.push(now)
  }
  expect(turns).toEqual(Array.from({ length: 10 }, (_, i) => `r${100 + i * 2}`))
})

test("ô soạn cao lên: đang thấy đoạn cuối thì vẫn thấy, đang đọc ở giữa thì đứng yên", async ({
  page,
}) => {
  const frame = await open(page)
  // Vừa gửi, câu trả lời ngắn: hai hàng ở gần đỉnh, không đi theo nhưng đang ở cuối.
  await press(frame, "Gửi")
  await expect.poll(() => rowTop(frame, "r120")).toBe(64)
  await page.waitForTimeout(300)
  for (let i = 0; i < 9; i++) await press(frame, "Thêm dòng")
  await expect(frame.locator("[data-edges]")).toHaveText("false true")
  await press(frame, "Đổi chiều cao")
  await expect
    .poll(() => view(frame).evaluate((el) => el.clientHeight))
    .toBe(238)
  await expect(frame.locator("[data-edges]")).toHaveText("false true")
  await expect(frame.getByText("r121 dòng 10")).toBeInViewport({ ratio: 1 })
  await scrollTo(frame, 300)
  const id = await firstSeen(frame)
  expect(await film(frame, id, "Đổi chiều cao")).toHaveLength(1)
})

/** Vẽ đủ mọi hàng, để hàng ở xa cũng đổi chiều cao cùng lúc. */
const drawAll = (page: Page) =>
  page.addStyleTag({
    content: "[data-row]{content-visibility:visible!important}",
  })

/** Dòng chữ giãn ra, nội dung dài gấp mấy lần: như lúc cầm dọc điện thoại. */
const loosen = async (frame: Locator) => {
  await frame.evaluate((el) => {
    const style = document.createElement("style")
    style.id = "giãn"
    style.textContent = "[data-row] p{padding-bottom:60px}"
    el.append(style)
  })
  await show(frame)
}

/**
 * Dòng chữ khít lại như lúc xoay ngang: nội dung ngắn đi nhiều, chỗ cuộn cũ không còn nên trình duyệt kéo xuống cuối. `early`: mã khác trên
 * trang vừa đo bố cục, trình duyệt báo "cuộn" trước khi khung kịp đo lại.
 */
const tighten = (frame: Locator, early: boolean) =>
  frame.evaluate(async (el, early) => {
    const view = el.querySelector("[role=region]")!
    const before = view.scrollTop
    el.querySelector("#giãn")!.remove()
    const lost = before > view.scrollHeight - view.clientHeight + 1
    if (early) view.dispatchEvent(new Event("scroll"))
    for (let i = 0; i < 5; i++) await new Promise(requestAnimationFrame)
    return lost
  }, early)

for (const [native, early] of [
  [true, false],
  [true, true],
  [false, false],
  [false, true],
] as const) {
  const order = `trình duyệt ${native ? "có" : "không có"} overflow-anchor, ${early ? "báo cuộn trước" : "đo lại trước"}`
  const start = async (page: Page, name?: string) => {
    const frame = await open(page, name)
    await (native ? drawAll(page) : oldSafari(page))
    await loosen(frame)
    return frame
  }

  test(`nội dung ngắn lại quá chỗ đang cuộn (xoay ngang điện thoại), ${order}: hàng đang đọc đứng yên`, async ({
    page,
  }) => {
    const frame = await start(page)
    await scrollTo(frame, 2600)
    const id = await firstSeen(frame)
    const top = await rowTop(frame, id)
    expect(await tighten(frame, early)).toBe(true)
    expect(await rowTop(frame, id)).toBe(top)
    await expect(frame.locator("[data-edges]")).toHaveText("false false")
    // Không thành đi theo tin mới.
    await press(frame, "Nhận tin")
    await expect(frame.locator("[data-row=r120]")).toBeAttached()
    expect(await rowTop(frame, id)).toBe(top)
  })

  test(`nội dung ngắn lại quá chỗ đang cuộn, ${order}: tin vừa nhảy tới vẫn gần đỉnh`, async ({
    page,
  }) => {
    const frame = await start(page)
    await press(frame, "Tới r107")
    await expect.poll(() => rowTop(frame, "r107")).toBe(64)
    await page.waitForTimeout(300)
    expect(await tighten(frame, early)).toBe(true)
    expect(await rowTop(frame, "r107")).toBe(64)
  })

  test(`nội dung ngắn lại, ${order}: đang ở cuối thì vẫn ở cuối, đang đọc gần cuối thì tới cuối`, async ({
    page,
  }) => {
    for (const [name, up] of [
      ["mặc định", 0],
      ["không đi theo", 0],
      ["mặc định", 150],
    ] as const) {
      const frame = await start(page, name)
      await scrollTo(frame, 99_999)
      if (up) await scrollTo(frame, (await place(frame)).top - up)
      expect(await tighten(frame, early)).toBe(true)
      expect(await left(frame)).toBeLessThanOrEqual(1)
      await expect(frame.locator("[data-edges]")).toHaveText("false true")
      if (name === "không đi theo") continue
      await press(frame, "Nhận tin")
      await expect(frame.getByText("r120 dòng 3")).toBeInViewport({ ratio: 1 })
    }
  })
}

test("nội dung ngắn lại đúng lúc người đọc kéo tới cuối: ở cuối, đi theo tin mới", async ({
  page,
}) => {
  const frame = await open(page)
  await drawAll(page)
  await loosen(frame)
  await scrollTo(frame, 600)
  await view(frame).evaluate((el) => {
    document.querySelector("#giãn")!.remove()
    el.scrollTo({ top: el.scrollHeight, behavior: "instant" })
  })
  await expect(frame.locator("[data-edges]")).toHaveText("false true")
  expect(await left(frame)).toBeLessThanOrEqual(1)
  await press(frame, "Nhận tin")
  await expect(frame.getByText("r120 dòng 3")).toBeInViewport({ ratio: 1 })
})

test("nơi dùng tự cuộn tới cuối đúng lúc nội dung dài ra: không bị đưa về chỗ cũ", async ({
  page,
}) => {
  const frame = await open(page)
  await scrollTo(frame, 300)
  await view(frame).evaluate(async (el) => {
    const last = el.querySelector<HTMLElement>("[data-row=r119]")!
    await new Promise(requestAnimationFrame)
    last.style.minHeight = "600px"
    el.scrollTo({ top: el.scrollHeight, behavior: "instant" })
    for (let i = 0; i < 5; i++) await new Promise(requestAnimationFrame)
  })
  expect(await left(frame)).toBeLessThanOrEqual(1)
  await expect(frame.locator("[data-edges]")).toHaveText("false true")
})

test("bôi đen chữ ở cuối rồi nội dung ngắn lại: vẫn không bị chữ mới kéo đi", async ({
  page,
}) => {
  const frame = await open(page)
  await drawAll(page)
  await loosen(frame)
  await scrollTo(frame, 99_999)
  await frame
    .locator("[data-row=r119]")
    .evaluate((row) => document.getSelection()!.selectAllChildren(row))
  expect(await tighten(frame, false)).toBe(true)
  const { top } = await place(frame)
  await hit(frame, "Thêm dòng")
  await expect.poll(() => left(frame)).toBeGreaterThan(1)
  expect((await place(frame)).top).toBe(top)
  // Tự về cuối thì đi theo lại.
  await scrollTo(frame, 99_999)
  await hit(frame, "Thêm dòng")
  await expect(frame.getByText("r119 dòng 6")).toBeInViewport({ ratio: 1 })
})

/** Một đoạn văn dài, chữ nào cũng có số riêng để biết chữ nào đang nằm ở mép trên. tag: mỗi chữ một thẻ. */
const words = (from: number, to: number, tag = "", between = " ") =>
  Array.from({ length: to - from }, (_, i) =>
    tag ? `<${tag}>chữ${from + i}</${tag}>` : `chữ${from + i}`
  ).join(between)

const CODE = Array.from(
  { length: 700 },
  (_, i) => `<div>${words(i * 9, i * 9 + 9, "b")}</div>`
)
/** Trình duyệt tự giữ thì giữ theo thẻ hoặc cả đoạn văn; mốc của mình thì phải là đúng chữ, dù câu trả lời viết kiểu nào. */
const ANSWERS = {
  "chữ trơn": `<p>${words(0, 600)}</p>`,
  "mỗi chữ một thẻ": `<p>${words(0, 600, "b")}</p>`,
  "khoảng trắng bị gộp": `<p>${words(0, 600, "", "\n              ")}</p>`,
  "ảnh đại diện nằm dưới cùng, bên cạnh": `<div style="display:flex"><i style="flex:none;align-self:end;width:32px;height:32px"></i><p>${words(0, 600)}</p></div>`,
  "đầu bảng dính ở mép trên": `<div style="position:sticky;top:0;height:20px">Tên</div><p>${words(0, 600)}</p>`,
  "liên kết phủ cả tin": `<div style="position:relative"><i style="position:absolute;inset:0"></i><p>${words(0, 600)}</p></div>`,
  "nhiều đoạn, có ghi chú xen giữa": Array.from(
    { length: 60 },
    (_, i) =>
      `<p style="margin:0 0 24px">${words(i * 10, i * 10 + 10)}</p><!-- -->`
  ).join("\n"),
  "mép trên rơi vào khoảng trống giữa hai đoạn": `<p style="margin:0 0 900px">${words(0, 200)}</p><p>${words(200, 400)}</p><p>${words(400, 600)}</p>`,
  "khối mã 700 dòng": `<div>${CODE.join("\n")}</div>`,
  "biểu đồ vẽ lại nét khi đổi cỡ": `<p>${words(0, 300)}</p><svg data-block="" style="display:block;height:1500px"><path d="M0 0h9v1500z"/></svg>`,
}

/** Chữ đang đọc cách mép trên bao nhiêu px, lúc đầu và bây giờ. */
type Reader = Window & { gap: () => number; first: number }

/** Đứng đọc giữa tin r111 có nội dung này, khung rộng 340. part: đã đọc tới đâu. */
const readInside = (frame: Locator, html: string, part: number) =>
  view(frame).evaluate(
    async (el, { html, part }) => {
      const reader = window as unknown as Reader
      const row = el.querySelector<HTMLElement>("[data-row=r111]")!
      const edge = () => el.getBoundingClientRect().top
      /** Khung của mọi chữ khớp với mẫu, theo thứ tự trong bài. Tìm lại mỗi lần: câu trả lời có thể vừa được vẽ lại. */
      function* boxes(pattern: RegExp) {
        const texts = document.createTreeWalker(row, NodeFilter.SHOW_TEXT)
        while (texts.nextNode()) {
          for (const {
            index,
            0: name,
          } of texts.currentNode.nodeValue!.matchAll(pattern)) {
            const range = document.createRange()
            range.setStart(texts.currentNode, index)
            range.setEnd(texts.currentNode, index + 1)
            yield { name, box: range.getBoundingClientRect() }
          }
        }
      }
      const frames = async () => {
        for (let i = 0; i < 6; i++) await new Promise(requestAnimationFrame)
      }
      row.innerHTML = html
      el.parentElement!.parentElement!.style.cssText =
        "max-width:none;width:340px"
      await frames()
      el.scrollBy({
        top: row.getBoundingClientRect().top - edge() + part * row.offsetHeight,
        behavior: "instant",
      })
      await frames()
      const block = () => row.querySelector("[data-block]")!
      const cut = block()?.getBoundingClientRect()
      let read = () => block().getBoundingClientRect()
      if (!cut || cut.top >= edge()) {
        for (const { name, box } of boxes(/chữ\d+/g)) {
          if (box.bottom <= edge() + 1) continue
          read = () =>
            boxes(new RegExp(`${name}(?!\\d)`, "g")).next().value!.box
          break
        }
      }
      reader.gap = () => read().top - edge()
      reader.first = reader.gap()
    },
    { html, part }
  )

/**
 * Làm một việc rồi đo, sau khi vẽ xong từng khung hình, chữ đang đọc lệch xa nhất bao nhiêu px. early: mã khác trên trang vừa đo bố
 * cục, trình duyệt báo "cuộn" trước khi khung kịp đo lại. off: trình duyệt tự giữ chỗ nhưng lệch chừng này px. cut: nội dung ngắn
 * lại quá chỗ đang cuộn.
 */
const shifted = (
  frame: Locator,
  act: {
    width?: number
    height?: number
    early?: boolean
    off?: number
    more?: string
    redraw?: boolean
    press?: string
  }
) =>
  view(frame).evaluate(async (el, act) => {
    const { gap, first } = window as unknown as Reader
    const row = el.querySelector<HTMLElement>("[data-row=r111]")!
    if (!act.early) await new Promise(requestAnimationFrame)
    const place = el.scrollTop
    if (act.redraw) row.innerHTML = row.innerHTML
    if (act.more) row.insertAdjacentHTML("beforeend", act.more)
    if (act.height)
      el.parentElement!.parentElement!.style.height = `${act.height}px`
    if (act.width) {
      el.parentElement!.parentElement!.style.width = `${act.width}px`
      row
        .querySelector("path")
        ?.setAttribute("d", `M0 ${act.width}h9v${1500 - act.width}z`)
    }
    if (act.press)
      [...el.closest("[data-case]")!.querySelectorAll("button")]
        .find((b) => b.textContent === act.press)!
        .click()
    const cut = place > el.scrollHeight - el.clientHeight + 1
    if (act.off) el.scrollTop += gap() - first + act.off
    if (act.early) el.dispatchEvent(new Event("scroll"))
    let far = 0
    for (let i = 0; i < 8; i++) {
      if (i || act.early) await new Promise(requestAnimationFrame)
      // Tin này tới sau khi khung hình đã vẽ xong.
      await new Promise((resolve) => {
        const after = new MessageChannel()
        after.port1.onmessage = resolve
        after.port2.postMessage(0)
      })
      far = Math.max(far, Math.abs(gap() - first))
    }
    return { far, cut }
  }, act)

/**
 * Chữ tới thêm ở dưới, cả trang dời đi một quãng lẻ (phép trừ ra vài phần trăm nghìn px): khung gọi lệnh cuộn mấy lần. Phải là
 * không lần nào: lệnh cuộn làm đứt cú cuộn êm người đọc đang chạy.
 */
const extraScrolls = (frame: Locator) =>
  view(frame).evaluate(async (el) => {
    let count = 0
    const scrollTo = el.scrollTo.bind(el)
    el.scrollTo = (...args: unknown[]) => {
      count++
      scrollTo(...(args as [ScrollToOptions]))
    }
    for (let i = 0; i < 9; i++) {
      el.closest<HTMLElement>("section")!.style.marginTop = `${i * 37.7}px`
      el.querySelector("[data-row=r111]")!.insertAdjacentHTML(
        "beforeend",
        "<p>Thêm một dòng</p>"
      )
      for (let i = 0; i < 2; i++) await new Promise(requestAnimationFrame)
    }
    Reflect.deleteProperty(el, "scrollTo")
    return count
  })

for (const [browser, early, names] of [
  ["tự giữ", false, ["chữ trơn", "mỗi chữ một thẻ", "liên kết phủ cả tin"]],
  ["tự giữ", true, ["chữ trơn"]],
  ["tự giữ nhưng lệch một dòng", false, ["chữ trơn"]],
  ["tự giữ nhưng lệch một dòng", true, ["chữ trơn"]],
  ["không tự giữ", false, Object.keys(ANSWERS)],
  ["không tự giữ", true, ["chữ trơn"]],
] as [string, boolean, (keyof typeof ANSWERS)[]][])
  test(`đang đọc giữa một câu trả lời dài mà khung rộng ra rồi hẹp lại (xoay điện thoại), trình duyệt ${browser}, ${early ? "báo cuộn trước" : "đo lại trước"}: vẫn đúng dòng đó`, async ({
    page,
  }) => {
    const frame = await open(page)
    await (browser === "tự giữ" ? drawAll(page) : oldSafari(page))
    const off = browser.endsWith("lệch một dòng") ? 24 : 0
    for (const name of names)
      for (const part of [0.3, 0.6]) {
        const what = `${name}, đọc tới ${part}`
        await readInside(frame, ANSWERS[name], part)
        const wide = await shifted(frame, { width: 760, early, off })
        expect(wide.far, `${what}, rộng ra`).toBeLessThanOrEqual(1)
        // Đọc quá nửa bài thì lúc rộng ra chỗ cuộn cũ không còn: trình duyệt kéo xuống cuối.
        if (name === "chữ trơn") expect(wide.cut, what).toBe(part === 0.6)
        const back = await shifted(frame, { width: 340, early, off })
        expect(back.far, `${what}, hẹp lại`).toBeLessThanOrEqual(1)
      }
    // Không thành đi theo tin mới.
    await expect(frame.locator("[data-edges]")).toHaveText("false false")
    expect((await shifted(frame, { press: "Nhận tin" })).far).toBeLessThan(1)
  })

test("đang đọc giữa một câu trả lời dài mà kéo tay nắm cho khung đổi bề rộng dần: sai số làm tròn không cộng dồn", async ({
  page,
}) => {
  const frame = await open(page)
  await drawAll(page)
  await readInside(
    frame,
    `<p style="line-height:21.7px">${words(0, 600)}</p>`,
    0.4
  )
  const far: number[] = []
  for (const way of [1, -1])
    for (let step = 1; step <= 40; step++) {
      const width = way > 0 ? 340 + step * 7 : 620 - step * 7
      far.push(
        await view(frame).evaluate(async (el, width) => {
          const { gap, first } = window as unknown as Reader
          el.parentElement!.parentElement!.style.width = `${width}px`
          for (let i = 0; i < 2; i++) await new Promise(requestAnimationFrame)
          return Math.abs(gap() - first)
        }, width)
      )
    }
  expect(Math.max(...far)).toBeLessThanOrEqual(1)
})

test("đang đọc giữa một câu trả lời dài, trình duyệt không tự giữ: chữ tới thêm ở dưới, câu trả lời được vẽ lại, khối mã bên trong tự cuộn đều không làm khung nhúc nhích", async ({
  page,
}) => {
  const frame = await open(page)
  await oldSafari(page)
  await readInside(frame, ANSWERS["chữ trơn"], 0.5)
  const more = `<p>${words(600, 900)}</p>`
  for (const act of [
    { more },
    { redraw: true, more },
    { press: "Nhận tin" },
    { redraw: true },
    { press: "Nhận tin" },
  ])
    expect((await shifted(frame, act)).far, JSON.stringify(act)).toBe(0)

  expect(await extraScrolls(frame)).toBe(0)

  const code = `<pre data-block="" style="height:900px;overflow-y:auto">${CODE.join("")}</pre>`
  await readInside(frame, code, 0.4)
  await frame.locator("[data-block]").evaluate((el) => el.scrollBy(0, 700))
  expect((await shifted(frame, { press: "Nhận tin" })).far).toBe(0)
})

test("nhích rất chậm, mỗi khung hình 1 px (đoạn cuối của cú vuốt): tin mới tới không kéo ngược lại", async ({
  page,
}) => {
  const frame = await open(page)
  await readInside(frame, ANSWERS["chữ trơn"], 0.5)
  for (const step of [1, -1]) {
    const { top } = await place(frame)
    await view(frame).evaluate(async (el, step) => {
      for (let i = 0; i < 40; i++) {
        el.scrollBy({ top: step, behavior: "instant" })
        await new Promise(requestAnimationFrame)
      }
    }, step)
    await hit(frame, "Nhận tin")
    expect((await place(frame)).top - top).toBe(step * 40)
  }
})

test("cả khung bị thu nhỏ, phóng to (bản xem trước): vẫn giữ đúng dòng, không gọi thừa lệnh cuộn nào", async ({
  page,
}) => {
  const frame = await open(page)
  await oldSafari(page)
  for (const css of ["transform:scale(0.8)", "zoom:1.1"]) {
    await frame.evaluate((el, css) => {
      el.style.cssText = css
    }, css)
    await readInside(frame, `<i></i>${ANSWERS["chữ trơn"]}`, 0.5)
    for (const height of [200, 0]) {
      await frame.locator("[data-row=r111] > i").evaluate((el, height) => {
        el.style.cssText = `display:block;height:${height}px`
      }, height)
      const { far } = await shifted(frame, {})
      expect(far, `${css}, ảnh cao ${height}`).toBeLessThanOrEqual(1)
    }
    expect(await extraScrolls(frame), css).toBe(0)
  }
  // Khung cao số lẻ thì không phải bị thu phóng.
  await frame.evaluate((el) => {
    el.style.cssText = ""
  })
  await readInside(frame, ANSWERS["biểu đồ vẽ lại nét khi đổi cỡ"], 0.8)
  for (const height of [400.4, 400.6, 399.5])
    expect((await shifted(frame, { height })).far, `${height}`).toBeLessThan(1)
})

// Chrome, Safari 27 cũng có lúc không tự giữ khi phần dài ra nằm ngay trong câu trả lời đang đọc.
for (const native of [true, false])
  test(`ảnh ở đầu câu trả lời đang đọc hiện ra rồi đổi cỡ, trình duyệt ${native ? "có" : "không có"} overflow-anchor: vẫn đúng dòng đó`, async ({
    page,
  }) => {
    const frame = await open(page)
    await (native ? drawAll(page) : oldSafari(page))
    await readInside(frame, `<i></i>${ANSWERS["chữ trơn"]}`, 0.5)
    const { top } = await place(frame)
    for (const height of [200, 0, 90]) {
      await frame.locator("[data-row=r111] > i").evaluate((el, height) => {
        el.style.cssText = `display:block;height:${height}px`
      }, height)
      expect((await shifted(frame, {})).far, `cao ${height}`).toBeLessThan(1)
      expect((await place(frame)).top - top).toBeCloseTo(height, -0.5)
    }
  })

test("đang thấy đỉnh của câu trả lời thì ảnh hiện ra ở đó đẩy chữ xuống, không trôi mất lên trên", async ({
  page,
}) => {
  const frame = await open(page)
  await oldSafari(page)
  await readInside(frame, `<i></i>${ANSWERS["chữ trơn"]}`, 0)
  expect(await rowTop(frame, "r111")).toBe(0)
  await frame.locator("[data-row=r111] > i").evaluate((el) => {
    el.style.cssText = "display:block;height:200px"
  })
  await place(frame)
  expect(await rowTop(frame, "r111")).toBe(0)
})

test("chữ của câu trả lời đang đọc bị rút ngắn tại chỗ (trả lời lại): không lỗi, vẫn theo dõi tiếp", async ({
  page,
}) => {
  const errors: string[] = []
  page.on("pageerror", (error) => errors.push(error.message))
  const frame = await open(page)
  await readInside(frame, ANSWERS["chữ trơn"], 0.5)
  const before = await place(frame)
  await frame.locator("[data-row=r111] p").evaluate((el) => {
    ;(el.firstChild as Text).data = "Đang trả lời lại"
  })
  const after = await place(frame)
  // Dòng cũ không còn: khung đứng yên, hết chỗ thì dừng ở cuối.
  expect(after.top).toBe(Math.min(before.top, after.top + after.left))
  await press(frame, "Về cuối")
  await expect(frame.locator("[data-edges]")).toHaveText("false true")
  await press(frame, "Nhận tin")
  await expect(frame.getByText("r120 dòng 3")).toBeInViewport({ ratio: 1 })
  expect(errors).toEqual([])
})

test("danh sách ảo đổi bề rộng: phần thư viện tự chỉnh chỗ cuộn vẫn còn", async ({
  page,
}) => {
  const frame = await open(page, "danh sách ảo")
  await oldSafari(page)
  const moved = await view(frame).evaluate(async (el) => {
    const frames = async () => {
      for (let i = 0; i < 6; i++) await new Promise(requestAnimationFrame)
    }
    // Nút tải tin cũ nằm trên danh sách, chữ xuống dòng nên cao lên cùng lúc.
    const button = document.createElement("div")
    button.style.cssText = "flex:none;height:40px"
    el.querySelector("[role=log]")!.prepend(button)
    await frames()
    el.scrollTo({ top: 3000, behavior: "instant" })
    await frames()
    const before = el.scrollTop
    button.style.height = "140px"
    el.parentElement!.parentElement!.style.width = "300px"
    el.scrollTop += 37
    await frames()
    return el.scrollTop - before
  })
  expect(moved).toBe(137)
})

test("danh sách ảo xếp hàng từ trên xuống như thường: thư viện đã dời chỗ cuộn thì khung không dời thêm lần nữa", async ({
  page,
}) => {
  const frame = await open(page)
  await oldSafari(page)
  const moved = await view(frame).evaluate(async (el) => {
    const frames = async () => {
      for (let i = 0; i < 6; i++) await new Promise(requestAnimationFrame)
    }
    const rows = document.createElement("div")
    rows.innerHTML = "<p>Một tin</p>".repeat(200)
    el.querySelector("[role=log]")!.prepend(rows)
    await frames()
    el.scrollTo({ top: 1000, behavior: "instant" })
    await frames()
    const before = el.scrollTop
    const first = rows.firstElementChild as HTMLElement
    let height = first.offsetHeight
    new ResizeObserver(() => {
      el.scrollTop += first.offsetHeight - height
      height = first.offsetHeight
    }).observe(first)
    await frames()
    first.style.height = `${height + 100}px`
    await frames()
    return el.scrollTop - before
  })
  expect(moved).toBe(100)
})

test("chỉ Chrome, Edge bỏ qua việc vẽ hàng ở xa", async ({
  page,
  browserName,
}) => {
  const frame = await open(page)
  await expect(frame.locator("[data-row=r100]")).toHaveCSS(
    "content-visibility",
    browserName === "chromium" ? "auto" : "visible"
  )
})

test("hàng và danh sách chỉ rộng bằng chữ, chữ đang chạy: vẫn cuộn đi được", async ({
  page,
}) => {
  const frame = await open(page)
  await oldSafari(page)
  const moved = await view(frame).evaluate(async (el) => {
    const list = el.querySelector<HTMLElement>("[role=log]")!
    const row = el.querySelector<HTMLElement>("[data-row=r111]")!
    list.style.cssText = "width:fit-content;max-width:none"
    row.innerHTML = `${"<p>Một dòng</p>".repeat(60)}<p style="white-space:nowrap">Chữ</p>`
    const frames = async (count: number) => {
      for (let i = 0; i < count; i++) await new Promise(requestAnimationFrame)
    }
    await frames(4)
    el.scrollTo({
      top: list.offsetTop + row.offsetTop + 400,
      behavior: "instant",
    })
    await frames(4)
    const before = [el.scrollTop, list.clientWidth]
    for (let i = 0; i < 20; i++) {
      row.lastElementChild!.append(" đang chạy")
      el.scrollBy({ top: 10, behavior: "instant" })
      await frames(1)
    }
    await frames(4)
    return [el.scrollTop - before[0]!, list.clientWidth - before[1]!]
  })
  expect(moved[1]).toBeGreaterThan(200)
  expect(moved[0]).toBe(200)
})

for (const early of [false, true])
  test(`đang chạy êm tới một nơi mà khung đổi bề rộng, trình duyệt tự giữ dòng chữ đang ở đó rồi ${early ? "báo cuộn trước" : "đo lại trước"}: vẫn chạy tới nơi`, async ({
    page,
  }) => {
    const frame = await open(page)
    await oldSafari(page)
    /** Bấm nút cho khung chạy, đổi bề rộng giữa đường. Trả về số khung mà chỗ cuộn vừa dời. */
    const cutIn = async (name: "Về đầu" | "Về cuối", width: number) => {
      await readInside(frame, ANSWERS["chữ trơn"], 0.9)
      if (name === "Về cuối") {
        await view(frame).evaluate((el) => {
          el.parentElement!.parentElement!.style.width = "760px"
        })
        await scrollTo(frame, 0)
      }
      await hit(frame, name)
      return view(frame).evaluate(
        async (el, { width, early }) => {
          const { gap } = window as unknown as Reader
          // Vừa chạy được một đoạn. Đếm vài khung hình thì máy chậm đã tới nơi rồi.
          const start = el.scrollTop
          while (el.scrollTop === start)
            await new Promise(requestAnimationFrame)
          await new Promise(requestAnimationFrame)
          // Giữa hai khung hình thì sự kiện cuộn tới trước lượt đo lại.
          if (early) await new Promise((resolve) => setTimeout(resolve))
          const [top, before] = [el.scrollTop, gap()]
          el.parentElement!.parentElement!.style.width = `${width}px`
          el.scrollTop += gap() - before
          return Math.abs(el.scrollTop - top) / el.clientHeight
        },
        { width, early }
      )
    }
    for (const [name, width, end] of [
      ["Về đầu", 760, "true false"],
      ["Về cuối", 340, "false true"],
    ] as const) {
      // Dời xa hơn một phần tư khung thì mới giống bị chen ngang. Máy vừa đứng hình thì khung đã gần tới nơi, dời ít: làm lại.
      for (let tries = 0; (await cutIn(name, width)) <= 0.3; tries++)
        expect(tries, `${name}: lần nào cũng lỡ nhịp`).toBeLessThan(20)
      await expect(frame.locator("[data-edges]"), name).toHaveText(end)
    }
  })

test("kéo quá đáy cho nảy lại (iPhone) rồi cuộn lên ngay: không bị kéo về cuối", async ({
  page,
}) => {
  const frame = await open(page)
  // Chrome không cho cuộn quá đáy: báo số thay nó trong một sự kiện.
  const top = await view(frame).evaluate((el) => {
    const end = el.scrollHeight - el.clientHeight
    Object.defineProperty(el, "scrollTop", {
      configurable: true,
      get: () => end + 40,
    })
    el.dispatchEvent(new Event("scroll"))
    Reflect.deleteProperty(el, "scrollTop")
    return Math.round(end) - 150
  })
  await scrollTo(frame, top)
  expect((await place(frame)).top).toBe(top)
  await press(frame, "Nhận tin")
  await expect(frame.locator("[data-row=r120]")).toBeAttached()
  expect((await place(frame)).top).toBe(top)
})

test("vừa cuộn xong đã ẩn khung (chuyển tab): hiện lại vẫn ở chỗ đó, không đi theo tin mới", async ({
  page,
}) => {
  const frame = await open(page)
  await scrollTo(frame, 500)
  await view(frame).evaluate(async (el) => {
    const box = el.parentElement!.parentElement!
    el.scrollTo({ top: 300, behavior: "instant" })
    box.hidden = true
    for (let i = 0; i < 5; i++) await new Promise(requestAnimationFrame)
    box.hidden = false
    for (let i = 0; i < 5; i++) await new Promise(requestAnimationFrame)
  })
  expect((await place(frame)).top).toBe(300)
  await hit(frame, "Nhận tin")
  await expect(frame.locator("[data-row=r120]")).toBeAttached()
  expect((await place(frame)).top).toBe(300)
})

test("khung bị ẩn rồi hiện lại (tab, trang giữ sẵn): đúng chỗ cũ, tin tới lúc ẩn thì đi theo tiếp", async ({
  page,
}) => {
  const frame = await open(page)
  await press(frame, "Ẩn hiện")
  await press(frame, "Nhận tin")
  await expect(frame.locator("[data-row=r120]")).toBeAttached()
  await press(frame, "Ẩn hiện")
  await expect.poll(() => left(frame)).toBeLessThanOrEqual(1)
  await expect(frame.getByText("r120 dòng 3")).toBeInViewport({ ratio: 1 })
  await scrollTo(frame, 300)
  const id = await firstSeen(frame)
  const top = await rowTop(frame, id)
  await press(frame, "Ẩn hiện")
  await press(frame, "Tải tin cũ")
  await press(frame, "Ẩn hiện")
  await expect(view(frame)).toBeVisible()
  await expect.poll(() => rowTop(frame, id)).toBe(top)
})

test("autoScroll tắt: đang ở cuối cũng không đi theo, nút về cuối hiện ra", async ({
  page,
}) => {
  const frame = await open(page, "không đi theo")
  await scrollTo(frame, 1e6)
  const { top } = await place(frame)
  await press(frame, "Thêm đoạn")
  const jump = frame.getByRole("button", { name: "Scroll to end" })
  await expect(jump).toBeVisible()
  expect((await place(frame)).top).toBe(top)
  await jump.click()
  await expect.poll(() => left(frame)).toBeLessThanOrEqual(1)
  // Bật lại lúc đang mở thì đi theo ngay.
  await press(frame, "Bật tắt đi theo")
  await press(frame, "Thêm đoạn")
  await expect.poll(() => left(frame)).toBeLessThanOrEqual(1)
})

test("nút có chữ: chữ là tên đọc; bấm bằng phím xong thì nút ẩn, focus về vùng cuộn", async ({
  page,
}) => {
  const frame = await open(page, "có chữ")
  const jump = frame.getByRole("button", { name: "3 tin mới" })
  await expect(jump).toHaveCount(0)
  await scrollTo(frame, 200)
  await expect(jump).toBeVisible()
  await jump.press("Enter")
  await expect(jump).toHaveCount(0)
  await expect(view(frame)).toBeFocused()
  expect(await left(frame)).toBeLessThanOrEqual(1)
  // Đọc hết thì nơi dùng bỏ chữ đi: chữ vẫn còn cho tới khi nút mờ hẳn, nút không co lại giữa chừng.
  const button = frame.locator("[data-direction=end]")
  await expect(button).toHaveCSS("opacity", "0")
  await expect(button).toHaveText("3 tin mới")
})

test("nút đếm tin: đang cuộn về cuối thì chữ giữ nguyên tới khi mờ hẳn, bấm dừng giữa chừng thì đếm lại", async ({
  page,
}) => {
  const frame = await open(page, "đếm tin")
  const button = frame.locator("[data-direction=end]")
  const box = (await view(frame).boundingBox())!
  await page.mouse.move(box.x + 50, box.y + 100)
  await scrollTo(frame, 0)
  const text = (await button.textContent())!
  expect(text).toMatch(/^Còn \d+ tin$/)
  // Chữ và độ rộng của nút trong lúc cuộn, từng khung hình.
  const look = await button.evaluate(async (el: HTMLElement) => {
    const seen = new Set<string>()
    el.click()
    do {
      await new Promise(requestAnimationFrame)
      seen.add(`${el.isConnected} ${el.textContent} ${el.offsetWidth}`)
    } while (el.isConnected && getComputedStyle(el).opacity !== "0")
    return [...seen]
  })
  expect(look).toHaveLength(1)
  expect(look[0]).toContain(`true ${text}`)
  expect(await left(frame)).toBeLessThanOrEqual(1)

  await scrollTo(frame, 0)
  await expect(button).toHaveText(text)
  await button.evaluate(async (el: HTMLElement) => {
    const viewport = el.parentElement!.querySelector("[role=region]")!
    el.click()
    while (viewport.scrollTop < 300) await new Promise(requestAnimationFrame)
  })
  // Còn đang giữ chuột: không có sự kiện cuộn nào nữa mà số vẫn phải đúng.
  await page.mouse.down()
  await page.waitForTimeout(300)
  const now = (await button.textContent())!
  await page.mouse.up()
  expect(now).toMatch(/^Còn \d+ tin$/)
  expect(parseInt(now.slice(4))).toBeLessThan(parseInt(text.slice(4)))
})

test("nút đang có focus mà chữ mất đi hay trở lại thì focus vẫn ở nút", async ({
  page,
}) => {
  const frame = await open(page, "đếm tin")
  const button = frame.locator("[data-direction=end]")
  const { top } = await place(frame)
  await scrollTo(frame, 0)
  await button.focus()
  for (const [to, name] of [
    [top - 20, "Scroll to end"],
    [0, /^Còn \d+ tin$/],
  ] as const) {
    await scrollTo(frame, to)
    await expect(button).toHaveAccessibleName(name)
    await expect(button).toBeFocused()
  }
  await scrollTo(frame, top)
  await expect(view(frame)).toBeFocused()
  // Đã rời nút sang chỗ khác thì nút đổi hay ẩn đi cũng không kéo focus về.
  await scrollTo(frame, 0)
  await button.focus()
  const other = frame.getByRole("button", { name: "Thêm dòng" })
  await other.focus()
  for (const to of [top - 20, top]) {
    await scrollTo(frame, to)
    await page.waitForTimeout(50)
    await expect(other).toBeFocused()
  }
})

test("tin cũ tải thêm không đọc lên như tin mới", async ({ page }) => {
  const frame = await open(page)
  const live = () =>
    frame.evaluate(async (el) => {
      const log = el.querySelector("[role=log]")!
      await new Promise(requestAnimationFrame)
      return log.getAttribute("aria-live")
    })
  expect(await live()).toBe("polite")
  await hit(frame, "Tải tin cũ")
  expect(await live()).toBe("off")
  await expect(frame.getByRole("log")).toHaveAttribute("aria-live", "polite")
  await hit(frame, "Nhận tin")
  expect(await live()).toBe("polite")
})

/** Cho cuộn về đầu lúc chữ đang chạy, chờ rời đáy một đoạn: đang ở đáy mà cuộn xuống thì không có gì xảy ra. */
async function headForStart(frame: Locator) {
  await hit(frame, "Chạy chữ")
  await hit(frame, "Về đầu")
  await view(frame).evaluate(async (el) => {
    while (el.scrollHeight - el.clientHeight - el.scrollTop < 60)
      await new Promise(requestAnimationFrame)
  })
}

const CUT_IN: Record<string, (page: Page) => Promise<unknown>> = {
  "lăn chuột": (page) => page.mouse.wheel(0, 400),
  "bấm phím": (page) => page.keyboard.press("PageDown"),
}
for (const [name, cutIn] of Object.entries(CUT_IN))
  test(`đang cuộn tới đầu mà ${name} thì thôi, chữ đang chạy cũng không kéo đi tiếp`, async ({
    page,
  }) => {
    const frame = await open(page)
    const box = (await view(frame).boundingBox())!
    await page.mouse.move(box.x + 50, box.y + 100)
    await view(frame).focus()
    await headForStart(frame)
    await cutIn(page)
    await page.waitForTimeout(800)
    expect((await place(frame)).top).toBeGreaterThan(100)
  })

test("đang cuộn về cuối mà bấm vào khung thì dừng tại đó, thả ra cũng không nhảy tới cuối", async ({
  page,
}) => {
  const frame = await open(page)
  await scrollTo(frame, 0)
  const box = (await view(frame).boundingBox())!
  await page.mouse.move(box.x + 50, box.y + 100)
  await hit(frame, "Chạy chữ")
  await hit(frame, "Về cuối")
  await view(frame).evaluate(async (el) => {
    while (el.scrollTop < 60) await new Promise(requestAnimationFrame)
  })
  await page.mouse.down()
  await page.mouse.up()
  const { top } = await place(frame)
  await page.waitForTimeout(800)
  const after = await place(frame)
  expect(after.top).toBe(top)
  expect(after.left).toBeGreaterThan(100)
})

test.describe("chạm", { tag: "@chromium" }, () => {
  test.use({ hasTouch: true, isMobile: true })

  test("đang cuộn tới đầu mà vuốt thì thôi, chữ đang chạy cũng không kéo đi tiếp", async ({
    page,
  }) => {
    const frame = await open(page)
    const box = (await view(frame).boundingBox())!
    const cdp = await page.context().newCDPSession(page)
    const touch = (type: "touchStart" | "touchMove" | "touchEnd", y = 0) =>
      cdp.send("Input.dispatchTouchEvent", {
        type,
        touchPoints:
          type === "touchEnd" ? [] : [{ x: box.x + 80, y: box.y + y }],
      })
    await headForStart(frame)
    await touch("touchStart", 340)
    for (let y = 320; y >= 60; y -= 20) await touch("touchMove", y)
    await touch("touchEnd")
    await page.waitForTimeout(800)
    expect((await place(frame)).top).toBeGreaterThan(100)
  })
})

/**
 * Bấm nút rồi ghi quãng đường còn lại, và giờ, sau khi vẽ xong từng khung hình, trong 1,4 giây. nudge: chỗ cuộn bị dời thêm trong
 * 120 ms đầu. Tính theo giờ: máy vẽ ít khung hình thì bảy khung đã hết quãng chạy, dời thêm lúc đó là người đọc tự cuộn đi.
 */
const trip = (frame: Locator, button: "Về đầu" | "Về cuối", nudge = 0) =>
  frame.evaluate(
    async (el, { button, nudge }) => {
      const view = el.querySelector("[role=region]")!
      const rest = () =>
        Math.round(
          button === "Về đầu"
            ? view.scrollTop
            : view.scrollHeight - view.clientHeight - view.scrollTop
        )
      const from = rest()
      const seen: number[] = []
      const times: number[] = []
      const start = performance.now()
      ;[...el.querySelectorAll("button")]
        .find((b) => b.textContent === button)!
        .click()
      while (performance.now() - start < 1400) {
        await new Promise((resolve) =>
          requestAnimationFrame((now) => {
            times.push(now)
            const after = new MessageChannel()
            after.port1.onmessage = resolve
            after.port2.postMessage(0)
          })
        )
        seen.push(rest())
        if (nudge && (seen.length === 1 || performance.now() - start < 120))
          view.scrollTop += nudge
      }
      return { from, seen, times }
    },
    { button, nudge }
  )

for (const name of ["dài", "danh sách ảo"])
  test(`${name}: từ rất xa thì nhảy tới gần rồi chạy êm tới nơi, không bò, không nhảy cóc`, async ({
    page,
  }) => {
    const frame = await open(page, name)
    for (const button of ["Về đầu", "Về cuối"] as const) {
      const { from, seen, times } = await trip(frame, button)
      expect(from, button).toBeGreaterThan(20_000)
      // Ba khung là 1.200 px.
      expect(Math.max(...seen.slice(3)), button).toBeLessThanOrEqual(1210)
      expect(seen.at(-1), button).toBeLessThanOrEqual(1)
      // Đoạn chạy êm mất khoảng 0,6 giây, khung hình nào cũng nhích. Máy chậm vẽ ít khung hình nên tính theo số khung đã vẽ.
      const first = Math.max(
        0,
        seen.findLastIndex((rest) => rest >= 1190)
      )
      const last = seen.findIndex((rest) => rest <= 1)
      const steps = new Set(seen.filter((rest) => rest > 1 && rest < 1190))
      expect(
        times[last]! - times[first]!,
        `${button}: ${seen}`
      ).toBeGreaterThan(200)
      expect(steps.size, `${button}: ${seen}`).toBeGreaterThanOrEqual(
        Math.min(5, last - first - 1)
      )
      // Danh sách ảo tự chỉnh chỗ cuộn khi biết chiều cao thật của các hàng phía trên, nên có khung hình lùi lại một chút.
      if (name === "dài")
        for (const [i, rest] of seen.slice(4).entries())
          expect(rest, `${button}: ${seen}`).toBeLessThanOrEqual(seen[i + 3]!)
    }
  })

test("chạy êm thì vào nhanh rồi chậm dần: nửa đầu nhanh hơn hẳn nửa sau", async ({
  page,
}) => {
  const frame = await open(page, "dài")
  const { seen, times } = await trip(frame, "Về đầu")
  // Có máy tới khung hình đầu đã chạy được một đoạn: tính từ khung hình đó.
  const start = Math.max(
    0,
    seen.findLastIndex((rest) => rest >= 1190)
  )
  const end = seen.findIndex((rest) => rest <= 1)
  const middle = (times[start]! + times[end]!) / 2
  const half = times.findIndex((time) => time >= middle)
  const speed = (a: number, b: number) =>
    (seen[a]! - seen[b]!) / (times[b]! - times[a]!)
  expect(speed(start, half), String(seen)).toBeGreaterThan(
    1.5 * speed(half, end)
  )
})

test("nơi dùng tự đổi chỗ cuộn rồi gọi lệnh ngay sau đó, sự kiện scroll chưa kịp tới: vẫn chạy tới nơi", async ({
  page,
}) => {
  const frame = await open(page, "dài")
  await frame.evaluate((el) => {
    el.querySelector("[role=region]")!.scrollTop = 0
    ;[...el.querySelectorAll("button")]
      .find((b) => b.textContent === "Về cuối")!
      .click()
  })
  await expect.poll(() => left(frame)).toBeLessThanOrEqual(1)
})

test("lượt vừa gửi thế chỗ một hàng cao bằng nó: danh sách không đổi chiều cao, lượt vẫn lên gần đỉnh", async ({
  page,
}) => {
  const frame = await open(page)
  await frame.evaluate((el) => {
    const last = [...el.querySelectorAll<HTMLElement>("[data-row]")].at(-1)!
    const sent = last.cloneNode(true) as HTMLElement
    sent.dataset.row = sent.dataset.messageId = "vừa gửi"
    sent.toggleAttribute("data-scroll-anchor", true)
    last.replaceWith(sent)
  })
  await expect.poll(() => rowTop(frame, "vừa gửi")).toBe(64)
})

test("vuốt chưa dừng hẳn mà bấm về cuối: quán tính còn lại không làm hỏng, vẫn tới cuối", async ({
  page,
}) => {
  const frame = await open(page, "dài")
  await scrollTo(frame, 0)
  const { seen } = await trip(frame, "Về cuối", -40)
  expect(seen.at(-1), String(seen)).toBeLessThanOrEqual(1)
})

for (const [between, by, grows] of [
  [true, 5000, false],
  [false, 5000, false],
  // Nội dung dài ra ngay trong khung hình đó: khung đo lại trước khi có sự kiện cuộn.
  [false, 5000, true],
  [true, 200, false],
] as const)
  test(`đang cuộn tới một nơi mà bị chen ngang (tìm trong trang, chuyển focus) thì thôi, đứng yên ở chỗ mới, ${
    between ? "chen giữa hai khung hình" : "chen ngay trong khung hình"
  }, ${by === 200 ? "cách nửa khung" : "cách xa"}${grows ? ", nội dung dài ra cùng lúc" : ""}`, async ({
    page,
  }) => {
    const frame = await open(page, "dài")
    // Các hàng khác đứng yên, chỉ một hàng ở cuối đổi chiều cao.
    if (grows) await drawAll(page)
    const cutAt = await frame.evaluate(
      async (el, [between, by, grows]) => {
        const view = el.querySelector("[role=region]")!
        // Vòng lặp này chạy từ trước khi bấm nên ở mỗi khung hình nó tới lượt trước component.
        const running = new Promise<number>((resolve) => {
          const step = () => {
            const { scrollTop } = view
            if (scrollTop === 0 || scrollTop > 1000) requestAnimationFrame(step)
            else {
              const cut = () => {
                const top = view.scrollTop + by
                view.scrollTo({ top, behavior: "instant" })
                if (grows) {
                  const rows = el.querySelectorAll<HTMLElement>("[data-row]")
                  rows[rows.length - 1]!.style.minHeight = "300px"
                }
                resolve(top)
              }
              if (between) setTimeout(cut)
              else cut()
            }
          }
          requestAnimationFrame(step)
        })
        ;[...el.querySelectorAll("button")]
          .find((b) => b.textContent === "Về đầu")!
          .click()
        const top = await running
        for (let i = 0; i < 3; i++) await new Promise(requestAnimationFrame)
        return top
      },
      [between, by, grows] as const
    )
    const row = await firstSeen(frame)
    const top = await rowTop(frame, row)
    await page.waitForTimeout(700)
    await hit(frame, "Thêm dòng")
    await page.waitForTimeout(700)
    expect(await firstSeen(frame)).toBe(row)
    expect(Math.abs((await rowTop(frame, row)) - top)).toBeLessThanOrEqual(1)
    // Hàng vừa hiện ra đổi chiều cao thì trình duyệt dời chỗ cuộn theo một ít.
    expect((await place(frame)).top).toBeGreaterThan(cutAt * 0.6)
  })

test("đang chạy êm mà người đọc sang thẻ khác (khung hình ngừng chạy): lúc quay lại đã ở đúng chỗ", async ({
  page,
}) => {
  const frame = await open(page, "dài")
  await frame.evaluate(async (el) => {
    const view = el.querySelector("[role=region]")!
    ;[...el.querySelectorAll("button")]
      .find((b) => b.textContent === "Về đầu")!
      .click()
    while (view.scrollTop > 1000) await new Promise(requestAnimationFrame)
    const real = window.requestAnimationFrame
    const late: FrameRequestCallback[] = []
    window.requestAnimationFrame = (step) => late.push(step)
    await new Promise((resolve) => setTimeout(resolve, 1700))
    window.requestAnimationFrame = real
    late.forEach((step) => real(step))
  })
  expect((await place(frame)).top).toBe(0)
})

test("đang chạy êm mà khung bị gỡ khỏi trang: không lỗi, gắn lại thì mở ở cuối", async ({
  page,
}) => {
  const errors: string[] = []
  page.on("pageerror", (error) => errors.push(error.message))
  const frame = await open(page, "dài")
  await frame.evaluate(async (el) => {
    const button = (name: string) =>
      [...el.querySelectorAll("button")].find((b) => b.textContent === name)!
    button("Về đầu").click()
    const view = el.querySelector("[role=region]")!
    while (view.scrollTop > 1000) await new Promise(requestAnimationFrame)
    button("Gỡ khung").click()
    for (let i = 0; i < 10; i++) await new Promise(requestAnimationFrame)
  })
  await expect(view(frame)).toHaveCount(0)
  await hit(frame, "Gỡ khung")
  await expect.poll(() => left(frame)).toBeLessThanOrEqual(1)
  expect(errors).toEqual([])
})

test("gửi rồi gọi scrollToEnd trong cùng một lệnh: lệnh sau cùng thắng, đi theo câu trả lời", async ({
  page,
}) => {
  const frame = await open(page)
  await press(frame, "Gửi rồi về cuối")
  await expect(frame.locator("[data-row=r121]")).toBeAttached()
  await page.waitForTimeout(700)
  for (let i = 0; i < 3; i++) await press(frame, "Thêm đoạn")
  await page.waitForTimeout(200)
  expect(await left(frame)).toBeLessThanOrEqual(1)
  expect(await rowTop(frame, "r120")).toBeLessThan(-100)
})

test("người dùng tắt chuyển động thì tới nơi ngay", async ({ page }) => {
  const film = async (reducedMotion: "reduce" | "no-preference") => {
    await page.emulateMedia({ reducedMotion })
    const frame = await open(page)
    return frame.evaluate(async (el) => {
      const view = el.querySelector("[role=region]")!
      ;[...el.querySelectorAll("button")]
        .find((b) => b.textContent === "Về đầu")!
        .click()
      const seen = new Set<number>()
      for (let i = 0; i < 40; i++) {
        await new Promise(requestAnimationFrame)
        seen.add(Math.round(view.scrollTop))
      }
      return [...seen]
    })
  }
  expect((await film("no-preference")).length).toBeGreaterThan(5)
  expect(await film("reduce")).toEqual([0])
})

test("gửi câu hỏi lúc đang ở cuối: nút về cuối không nháy lên trong lúc cuộn", async ({
  page,
}) => {
  const frame = await open(page)
  const seen = await frame.evaluate(async (el) => {
    const edges = el.querySelector("[data-edges]")!
    const seen: string[] = []
    new MutationObserver(() => seen.push(edges.textContent!)).observe(edges, {
      childList: true,
      characterData: true,
      subtree: true,
    })
    ;[...el.querySelectorAll("button")]
      .find((b) => b.textContent === "Gửi")!
      .click()
    for (let i = 0; i < 60; i++) await new Promise(requestAnimationFrame)
    return seen
  })
  expect(await rowTop(frame, "r120")).toBe(64)
  expect(seen).toEqual([])
  // Cuộn lên thì phép đo trên thấy được.
  await scrollTo(frame, 200)
  await expect(frame.locator("[data-edges]")).toHaveText("false false")
})

test("cuộn lên một chút cũng là thôi đi theo", async ({ page }) => {
  const frame = await open(page)
  const { top } = await place(frame)
  await scrollTo(frame, top - 12)
  await hit(frame, "Thêm dòng")
  await hit(frame, "Thêm dòng")
  await page.waitForTimeout(200)
  expect((await place(frame)).top).toBe(top - 12)
})
