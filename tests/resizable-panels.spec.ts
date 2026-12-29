import AxeBuilder from "@axe-core/playwright"
import { expect, test, type Page } from "@playwright/test"

import {
  declaredPx,
  dragged,
  parseLayout,
  toggled,
  type PanelSpec,
  type ResizableLayout,
  type ResizableSize,
} from "../registry/healing/lib/resizable-layout"
import { ready } from "./hydrated"
import { clickItem, settled } from "./settled"
import { inFullView } from "./full-view"

// Resizable: cỡ px, bố cục được nhớ, menu của tay nắm (WCAG 2.5.7), khung hẹp, RTL, lồng nhau. Phím, kéo cơ bản ở resizable.spec.ts.
const PAGE = "/review/resizable-panels"
const DOCS = "/docs/components/resizable"

const at = (page: Page, name: string) => page.locator(`[data-case="${name}"]`)
const handle = (page: Page, name: string) =>
  page.getByRole("separator", { name, exact: true })

/** Cỡ các vùng của một nhóm, vùng ẩn là 0. */
const sizes = (page: Page, name: string, side: "width" | "height" = "width") =>
  at(page, name)
    .locator("[data-slot=resizable-panel]")
    .evaluateAll(
      (els, side) =>
        els.map(
          (el) => Math.round(parseFloat(getComputedStyle(el)[side])) || 0
        ),
      side
    )

async function open(page: Page, path = PAGE) {
  await page.goto(path)
  await ready(page)
}

/** Phần tử đang giữ focus: vai trò, và có hiện vòng focus không. */
const focused = (page: Page) =>
  page.evaluate(() => {
    const el = document.activeElement!
    return [el.getAttribute("role"), el.matches(":focus-visible")]
  })

/** Nhấn giữ giữa tay nắm. */
async function grab(
  page: Page,
  name: string,
  button: "left" | "right" = "left"
) {
  const target = handle(page, name)
  await target.evaluate((el) =>
    el.scrollIntoView({ block: "center", behavior: "instant" })
  )
  const box = (await target.boundingBox())!
  const across = (await target.getAttribute("aria-orientation")) === "vertical"
  const [x, y] = [box.x + box.width / 2, box.y + box.height / 2]
  await page.mouse.move(x, y)
  await page.mouse.down({ button })
  return { x, y, across }
}

/**
 * Kéo tay nắm bằng chuột một quãng tính theo px trên màn. Bước cuối React vẽ sau khi chuột nhả vài mili giây: đo cỡ vùng thì hỏi tới khi
 * đúng (expect.poll), đừng đo một lần.
 */
async function drag(
  page: Page,
  name: string,
  by: number,
  button: "left" | "right" = "left"
) {
  const { x, y, across } = await grab(page, name, button)
  await page.mouse.move(across ? x + by : x, across ? y : y + by, { steps: 6 })
  await page.mouse.up({ button })
}

// Khung 848 có viền 1 px mỗi bên, mỗi tay nắm 24 px: hai vùng chia nhau 822 px, ba vùng 798 px.
const START: Record<string, number[]> = {
  px: [240, 358, 200],
  nhớ: [240, 582],
  "nhớ, không id": [247, 575],
  "hai dự án": [411, 411],
  cookie: [319, 479, 0],
  chặn: [411, 411],
  rtl: [247, 575],
  hẹp: [89, 157],
  khoá: [0, 798, 0],
  "thu nhỏ": [200, 622],
  "px và phần trăm": [200, 239, 359],
  "hai px": [361, 461],
}

for (const javaScriptEnabled of [false, true])
  test.describe(javaScriptEnabled ? "đã chạy" : "HTML của máy chủ", () => {
    test.use({ javaScriptEnabled })
    test("cỡ đúng ngay từ đầu, trước và sau khi trang chạy như nhau", async ({
      page,
    }) => {
      if (javaScriptEnabled) await open(page)
      else await page.goto(PAGE)
      if (javaScriptEnabled)
        await expect(handle(page, "px 1")).toHaveAttribute(
          "aria-valuenow",
          "30"
        )
      for (const [name, want] of Object.entries(START))
        expect(await sizes(page, name), name).toEqual(want)
      // Nhóm dọc chỉ có chiều cao tối thiểu: khung 238, tay nắm 24, vùng trên 25% của 214.
      expect(await sizes(page, "chỉ cao tối thiểu", "height")).toEqual([
        54, 161,
      ])
    })
  })

test("vùng đặt px: kéo, giới hạn, thu gọn, mở lại; các vùng kia giữ cỡ", async ({
  page,
}) => {
  await open(page)
  const nav = handle(page, "px 1")
  await drag(page, "px 1", 30)
  await expect.poll(() => sizes(page, "px")).toEqual([270, 328, 200])
  // Nút phải chuột là menu của trình duyệt, không phải kéo.
  await drag(page, "px 1", 30, "right")
  await expect.poll(() => sizes(page, "px")).toEqual([270, 328, 200])
  // Quá cỡ lớn nhất 320, dưới cỡ nhỏ nhất 180 thì dừng ở đó.
  await drag(page, "px 1", 300)
  await expect.poll(() => sizes(page, "px")).toEqual([320, 278, 200])
  await drag(page, "px 1", -200)
  await expect.poll(() => sizes(page, "px")).toEqual([180, 418, 200])
  await expect(at(page, "px").locator("[data-calls]")).toHaveText("[]")

  // Quá nửa đường từ 180 về 0: thu gọn, vùng giữa nhận hết chỗ, vùng phải đứng yên.
  await drag(page, "px 1", -95)
  await expect.poll(() => sizes(page, "px")).toEqual([0, 598, 200])
  await expect(nav).toHaveAttribute("aria-valuenow", "0")
  await expect(at(page, "px").locator("[data-calls]")).toHaveText("[true]")
  // Nút trên trang mở lại: đúng cỡ trước khi thu gọn.
  await page.getByRole("button", { name: "Đóng mở thanh trái" }).click()
  await expect.poll(() => sizes(page, "px")).toEqual([180, 418, 200])

  // Vùng phải thu gọn còn dải 48 px, vẫn thấy được.
  await drag(page, "px 2", 100)
  await expect.poll(() => sizes(page, "px")).toEqual([180, 570, 48])
  await nav.press("Tab")
  await page.keyboard.press("Enter")
  await expect.poll(() => sizes(page, "px")).toEqual([180, 418, 200])
})

test("vùng đặt px: phím dời theo phần trăm, cỡ px tròn số", async ({
  page,
}) => {
  await open(page)
  const nav = handle(page, "px 1")
  await expect(nav).toHaveAttribute("aria-valuemin", "0")
  await expect(nav).toHaveAttribute("aria-valuemax", "40")
  await nav.press("ArrowRight")
  await expect.poll(() => sizes(page, "px")).toEqual([280, 318, 200])
  await nav.press("End")
  await expect.poll(() => sizes(page, "px")).toEqual([320, 278, 200])
  await nav.press("Home")
  await expect.poll(() => sizes(page, "px")).toEqual([180, 418, 200])
  // Đã nhỏ nhất, bấm tiếp thì thu gọn; bấm ngược lại thì mở ra ở cỡ nhỏ nhất.
  await nav.press("ArrowLeft")
  await expect.poll(() => sizes(page, "px")).toEqual([0, 598, 200])
  await nav.press("ArrowLeft")
  await expect.poll(() => sizes(page, "px")).toEqual([0, 598, 200])
  await nav.press("ArrowRight")
  await expect.poll(() => sizes(page, "px")).toEqual([180, 418, 200])
  // Phím kèm Alt để lại cho trình duyệt (Alt ← là quay lại trang trước).
  const kept = page.evaluate(
    () =>
      new Promise((done) =>
        window.addEventListener("keydown", (e) => {
          if (e.key === "ArrowLeft") done(e.defaultPrevented)
        })
      )
  )
  await nav.press("Alt+ArrowLeft")
  expect(await kept).toBe(false)
  await expect.poll(() => sizes(page, "px")).toEqual([180, 418, 200])
})

test("mở một vùng khi vùng cạnh nó đang hẹp: cả nhóm nhường chỗ, khung rộng ra thì vùng đó về cỡ cũ", async ({
  page,
}) => {
  await open(page)
  const nav = handle(page, "px 1")
  await nav.press("Enter")
  await drag(page, "px 2", -500)
  // Vùng giữa nhỏ nhất là 30%, vùng phải nhận hết phần còn lại.
  await expect.poll(() => sizes(page, "px")).toEqual([0, 239, 559])
  await nav.press("ArrowRight")
  await expect.poll(() => sizes(page, "px")).toEqual([180, 239, 379])
  await at(page, "px")
    .locator("[data-frame]")
    .evaluate((el) => (el.style.width = "1250px"))
  await expect.poll(() => sizes(page, "px")).toEqual([240, 401, 559])
})

test("khung đổi rộng: px đứng yên, phần trăm đi theo khung", async ({
  page,
}) => {
  await open(page)
  const frame = at(page, "px và phần trăm").locator("[data-frame]")
  await frame.evaluate((el) => (el.style.width = "650px"))
  // 650 trừ viền và hai tay nắm còn 600: 200, 30% là 180, còn lại 220.
  await expect
    .poll(() => sizes(page, "px và phần trăm"))
    .toEqual([200, 180, 220])
  await expect(handle(page, "lẫn 1")).toHaveAttribute("aria-valuenow", "33")
  // Người dùng kéo rồi thì vùng còn lại cũng có cỡ riêng, vùng px vẫn là px.
  await drag(page, "lẫn 2", -60)
  await expect
    .poll(() => sizes(page, "px và phần trăm"))
    .toEqual([200, 120, 280])
  await frame.evaluate((el) => (el.style.width = "1050px"))
  await expect
    .poll(() => sizes(page, "px và phần trăm"))
    .toEqual([200, 240, 560])
})

test("mọi vùng đều đặt px: cùng lớn thêm để lấp khung; vùng mở cuối cùng không thu gọn được", async ({
  page,
}) => {
  await open(page)
  const between = handle(page, "hai px 1")
  await between.press("Enter")
  await expect.poll(() => sizes(page, "hai px")).toEqual([0, 822])
  await between.press("Space")
  const menu = page.getByRole("menu", { name: "hai px 1" })
  await expect(
    menu.getByRole("menuitem", { name: "Collapse right panel" })
  ).toBeDisabled()
  await page.keyboard.press("Escape")
  await expect(menu).toHaveCount(0)
  await expect(between).toBeFocused()
  // Enter mở vùng đang thu gọn, không thu gọn nốt vùng kia, dù nó ở phía nào.
  await between.press("Enter")
  await expect.poll(() => sizes(page, "hai px")).toEqual([361, 461])
  await between.press("Space")
  await settled(menu)
  await menu.getByRole("menuitem", { name: "Collapse right panel" }).click()
  await expect.poll(() => sizes(page, "hai px")).toEqual([822, 0])
  await between.press("Enter")
  await expect.poll(() => sizes(page, "hai px")).toEqual([361, 461])
  // Khung 822 rộng hơn 300 + 400: mỗi vùng ít nhất bằng cỡ lớn nhất của nó, phần thừa kéo qua lại được.
  await between.press("ArrowLeft")
  await expect.poll(() => sizes(page, "hai px")).toEqual([345, 477])
  await between.press("Home")
  await expect.poll(() => sizes(page, "hai px")).toEqual([300, 522])
  await between.press("End")
  await expect.poll(() => sizes(page, "hai px")).toEqual([422, 400])
})

test.describe("menu của tay nắm (WCAG 2.5.7: đổi cỡ mà không cần kéo)", () => {
  const item = (page: Page, name: string) =>
    page.getByRole("menuitem", { name, exact: true })

  test("bấm chuột: dời từng bước, menu đứng yên một chỗ; thu gọn; về cỡ ban đầu", async ({
    page,
  }) => {
    await open(page)
    const nav = handle(page, "px 1")
    // Tay run 2 px lúc bấm vẫn là bấm, không phải kéo.
    await drag(page, "px 1", 2)
    const menu = page.getByRole("menu", { name: "px 1" })
    await settled(menu)
    await expect.poll(() => sizes(page, "px")).toEqual([240, 358, 200])
    await expect(menu.getByRole("menuitem")).toHaveText([
      "Move left",
      "Move right",
      "Collapse left panel",
      "Reset size",
    ])
    await expect(item(page, "Reset size")).toBeDisabled()
    // Menu nằm dưới núm chứ không che nó.
    const before = (await menu.boundingBox())!
    const grip = (await nav.locator("> span").nth(1).boundingBox())!
    expect(before.y).toBeGreaterThan(grip.y + grip.height)

    await clickItem(item(page, "Move right"))
    await expect.poll(() => sizes(page, "px")).toEqual([280, 318, 200])
    await expect(at(page, "px").getByRole("status").last()).toHaveText("35%")
    await clickItem(item(page, "Move right"))
    await expect.poll(() => sizes(page, "px")).toEqual([320, 278, 200])
    await expect(item(page, "Move right")).toBeDisabled()
    expect((await menu.boundingBox())!).toEqual(before)

    await clickItem(item(page, "Reset size"))
    await expect(menu).toHaveCount(0)
    await expect.poll(() => sizes(page, "px")).toEqual([240, 358, 200])
    await expect(nav).toBeFocused()

    await nav.click()
    await clickItem(item(page, "Collapse left panel"))
    await expect.poll(() => sizes(page, "px")).toEqual([0, 598, 200])
    await expect(menu).toHaveCount(0)
    await nav.click()
    await clickItem(item(page, "Expand left panel"))
    await expect.poll(() => sizes(page, "px")).toEqual([240, 358, 200])
    await expect(at(page, "px").locator("[data-calls]")).toHaveText(
      "[true,false]"
    )
  })

  test("Space mở menu, đứng sẵn ở mục đầu; Escape trả focus về tay nắm", async ({
    page,
  }) => {
    await open(page)
    const nav = handle(page, "px 1")
    await nav.press("Space")
    await expect(item(page, "Move left")).toBeFocused()
    await page.keyboard.press("ArrowDown")
    await page.keyboard.press("Enter")
    await expect.poll(() => sizes(page, "px")).toEqual([280, 318, 200])
    await page.keyboard.press("Escape")
    await expect(page.getByRole("menu")).toHaveCount(0)
    await expect(nav).toBeFocused()
  })

  test("dùng chuột thì không hiện vòng focus ở đâu cả, dùng phím thì có", async ({
    page,
  }) => {
    await open(page)
    const nav = handle(page, "px 1")
    const menu = page.getByRole("menu")
    await nav.click()
    await settled(menu)
    expect(await focused(page)).toEqual(["menu", false])
    await clickItem(item(page, "Move right"))
    expect(await focused(page)).toEqual(["menuitem", false])
    await clickItem(item(page, "Collapse left panel"))
    await expect(menu).toHaveCount(0)
    expect(await focused(page)).toEqual(["separator", false])
    await drag(page, "px 1", 200)
    expect(await focused(page)).toEqual(["separator", false])

    await nav.press("Space")
    await expect(item(page, "Move left")).toBeFocused()
    expect(await focused(page)).toEqual(["menuitem", true])
    await page.keyboard.press("Escape")
    await expect(menu).toHaveCount(0)
    expect(await focused(page)).toEqual(["separator", true])
  })

  test("đường ngang: menu nằm cạnh con trỏ, không che đường đang dời", async ({
    page,
  }) => {
    await open(page)
    const bar = handle(page, "lồng trong")
    await bar.scrollIntoViewIfNeeded()
    await bar.click({ position: { x: 40, y: 12 } })
    const menu = page.getByRole("menu")
    await settled(menu)
    const [box, line] = [
      (await menu.boundingBox())!,
      (await bar.boundingBox())!,
    ]
    expect(box.x).toBeGreaterThan(line.x + 40 + 14)
    expect(box.y).toBeLessThan(line.y)
    expect(box.y + box.height).toBeGreaterThan(line.y + line.height)
  })

  for (const name of ["Đổi rộng phần tệp", "Đổi cao phần code"])
    test(`màn 320: menu nằm trọn trong màn, không che núm (${name})`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: 320, height: 568 })
      await open(page, DOCS)
      const bar = handle(page, name)
      await bar.evaluate((el) =>
        el.scrollIntoView({ block: "center", behavior: "instant" })
      )
      await bar.click()
      const menu = page.getByRole("menu")
      await settled(menu)
      await inFullView(menu)
      const [box, grip] = [
        (await menu.boundingBox())!,
        (await bar.locator("> span").nth(1).boundingBox())!,
      ]
      const covers =
        box.x < grip.x + grip.width &&
        box.x + box.width > grip.x &&
        box.y < grip.y + grip.height &&
        box.y + box.height > grip.y
      expect(covers).toBe(false)
    })

  for (const theme of ["light", "dark"] as const)
    test(`axe khi menu đang mở (${theme})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" })
      await open(page)
      await handle(page, "px 1").press("Space")
      await settled(page.getByRole("menu"))
      const { violations } = await new AxeBuilder({ page })
        .include("[role=menu]")
        .include('[data-case="px"]')
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze()
      expect(violations).toEqual([])
    })

  test("trình đọc màn hình bấm hộ (không có toạ độ): menu mở ngay giữa tay nắm", async ({
    page,
  }) => {
    await open(page)
    const nav = handle(page, "px 1")
    // Vừa kéo xong mà bấm hộ thì vẫn mở. Nhịp cuối của lần kéo vẽ sau vài mili giây: chờ tay nắm đứng đúng chỗ rồi mới bấm.
    await drag(page, "px 1", 30)
    await expect.poll(() => sizes(page, "px")).toEqual([270, 328, 200])
    await nav.evaluate((el) => (el as HTMLElement).click())
    const menu = page.getByRole("menu", { name: "px 1" })
    await settled(menu)
    const [box, bar] = [(await menu.boundingBox())!, (await nav.boundingBox())!]
    expect(box.x + box.width / 2).toBeCloseTo(bar.x + 12, 0)
    expect(box.y).toBeGreaterThan(bar.y + bar.height / 2)
    expect(box.y).toBeLessThan(bar.y + bar.height / 2 + 40)
  })

  test("bấm đúp: về cỡ ban đầu, không mở menu; kéo xong cũng không mở", async ({
    page,
  }) => {
    await open(page)
    // Đếm cả menu chỉ thoáng hiện rồi mất.
    await page.evaluate(() => {
      const seen = ((window as unknown as { menus: string[] }).menus = [])
      new MutationObserver(() => {
        if (document.querySelector("[role=menu]")) seen.push("menu" as never)
      }).observe(document.body, { childList: true, subtree: true })
    })
    await drag(page, "px 1", 60)
    await expect.poll(() => sizes(page, "px")).toEqual([300, 298, 200])
    await page.waitForTimeout(400)
    await expect(page.getByRole("menu")).toHaveCount(0)
    // Tay nắm kia: vùng đặt px về đúng cỡ của nó, vùng không đặt cỡ nhận phần còn lại.
    await drag(page, "px 2", -50)
    await expect.poll(() => sizes(page, "px")).toEqual([300, 248, 250])
    await handle(page, "px 2").dblclick()
    await expect.poll(() => sizes(page, "px")).toEqual([300, 298, 200])
    await handle(page, "px 1").dblclick()
    await expect.poll(() => sizes(page, "px")).toEqual([240, 358, 200])
    await page.waitForTimeout(400)
    const menus = () =>
      page.evaluate(() => (window as unknown as { menus: string[] }).menus)
    expect(await menus()).toEqual([])
    // Bấm một lần thì có, để biết chắc phép đếm chạy.
    await handle(page, "px 1").click()
    await expect.poll(async () => (await menus()).length).toBeGreaterThan(0)
  })
})

test.describe("bố cục được nhớ", () => {
  const commits = async (page: Page, name: string) =>
    JSON.parse(
      await at(page, name).locator("[data-commits]").innerText()
    ) as ResizableLayout[]

  test("autoSaveId: tải lại trang vẫn đúng cỡ và trạng thái đóng mở, mỗi lần kéo lưu một lần", async ({
    page,
  }) => {
    await open(page)
    expect(await commits(page, "nhớ")).toEqual([])
    await drag(page, "nhớ 1", 60)
    await expect.poll(() => sizes(page, "nhớ")).toEqual([300, 522])
    await expect
      .poll(() => commits(page, "nhớ"))
      .toEqual([
        { list: { size: "300px", collapsed: false }, detail: { size: 63.504 } },
      ])
    await drag(page, "nhớ 2", 82)
    // Thả tay rồi mới lưu, ở nhịp vẽ sau đó: đợi lưu xong mới tải lại trang.
    await expect
      .poll(() =>
        page.evaluate(() => localStorage.getItem("resizable:review-plain"))
      )
      .not.toBeNull()
    await page.reload()
    await ready(page)
    await expect.poll(() => sizes(page, "nhớ")).toEqual([300, 522])
    await expect.poll(() => sizes(page, "nhớ, không id")).toEqual([329, 493])
    expect(await commits(page, "nhớ")).toEqual([])

    // Nút trên trang đóng vùng: cũng được nhớ, và nút vẫn đúng trạng thái sau khi tải lại.
    const toggle = page.getByRole("button", { name: "Đóng mở danh sách" })
    await toggle.click()
    await expect.poll(async () => (await commits(page, "nhớ")).length).toBe(1)
    await page.reload()
    await ready(page)
    await expect.poll(() => sizes(page, "nhớ")).toEqual([0, 822])
    await toggle.click()
    await expect.poll(() => sizes(page, "nhớ")).toEqual([300, 522])
  })

  test("vùng ẩn hiện theo điều kiện: cỡ của nó không mất khi nó đang ẩn", async ({
    page,
  }) => {
    await open(page)
    const toggle = page.getByRole("button", { name: "Bật tắt xem trước" })
    await expect.poll(() => sizes(page, "tự viết")).toEqual([200, 439, 160])
    await drag(page, "tự viết 2", -79)
    await expect.poll(() => sizes(page, "tự viết")).toEqual([200, 360, 239])
    await toggle.click()
    await expect(handle(page, "tự viết 2")).toHaveCount(0)
    const [side, middle] = await sizes(page, "tự viết")
    expect(side + middle).toBeCloseTo(822, -1)
    await toggle.click()
    await expect.poll(() => sizes(page, "tự viết")).toEqual([200, 360, 239])
    // Đang ẩn mà vùng khác đổi cỡ, rồi tải lại trang.
    await toggle.click()
    await handle(page, "tự viết 1").press("ArrowRight")
    await page.reload()
    await ready(page)
    await expect
      .poll(async () => {
        const kept = await page.evaluate(() =>
          localStorage.getItem("resizable:review-parts")
        )
        return JSON.parse(kept ?? "{}").preview
      })
      .toEqual({ size: expect.closeTo(29.9, 1) })
  })

  test("autoSaveId đổi lúc trang đang chạy: mỗi tên một bố cục, không lẫn sang nhau", async ({
    page,
  }) => {
    await open(page)
    const next = page.getByRole("button", { name: "Đổi dự án" })
    const count = at(page, "hai dự án").locator("[data-count]")
    const kept = () =>
      page.evaluate(() =>
        ["a", "b"].map((id) =>
          JSON.parse(
            localStorage.getItem(`resizable:review-project-${id}`) ?? "null"
          )
        )
      )
    await handle(page, "dự án 1").press("ArrowRight")
    await expect(count).toHaveText("1")
    await expect.poll(() => sizes(page, "hai dự án")).toEqual([452, 370])
    // Dự án b chưa lưu gì: cỡ đặt sẵn, và mới xem thì chưa ghi gì.
    await next.click()
    await expect.poll(() => sizes(page, "hai dự án")).toEqual([411, 411])
    expect((await kept())[1]).toBeNull()
    await expect(count).toHaveText("1")
    await handle(page, "dự án 1").press("Enter")
    await expect(count).toHaveText("2")
    await expect.poll(() => sizes(page, "hai dự án")).toEqual([0, 822])
    await next.click()
    await expect.poll(() => sizes(page, "hai dự án")).toEqual([452, 370])
    await next.click()
    await expect.poll(() => sizes(page, "hai dự án")).toEqual([0, 822])
    await expect(count).toHaveText("2")
    expect(await kept()).toEqual([
      { outline: { size: 55, collapsed: false }, editor: { size: 45 } },
      { outline: { size: 50, collapsed: true } },
    ])
  })

  test("defaultLayout từ cookie: dùng cỡ đã lưu, báo lại một lần khi đổi xong, giữ phần của vùng không có mặt", async ({
    page,
  }) => {
    await open(page)
    const box = at(page, "cookie")
    const told = async () =>
      Number(await box.locator("[data-count]").innerText())
    const { x, y } = await grab(page, "cookie 1")
    // onLayout thì gọi liên tục trong lúc kéo: mỗi đoạn vẽ xong là thêm một lần.
    for (const by of [30, 60, 80]) {
      const before = await told()
      await page.mouse.move(x + by, y)
      await expect
        .poll(() => sizes(page, "cookie"))
        .toEqual([319 + by, 479 - by, 0])
      await expect.poll(told).toBeGreaterThan(before)
    }
    expect(await commits(page, "cookie")).toEqual([])
    await page.mouse.up()
    await expect
      .poll(() => commits(page, "cookie"))
      .toEqual([
        {
          files: { size: 50.025 },
          code: { size: 49.975 },
          terminal: { size: 30, collapsed: true },
          gone: { size: 12 },
        },
      ])
    await expect(box.locator("[data-sizes]")).toHaveText("[50.03,49.97,0]")
  })

  test("dữ liệu hỏng, hoặc trình duyệt không cho lưu: dùng cỡ đặt sẵn, vẫn đổi cỡ được", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      localStorage.setItem("resizable:review-plain", "{hỏng")
      Storage.prototype.setItem = () => {
        throw new Error("hết chỗ")
      }
    })
    const errors: string[] = []
    page.on("pageerror", (error) => errors.push(error.message))
    await open(page)
    await expect.poll(() => sizes(page, "nhớ, không id")).toEqual([247, 575])
    await handle(page, "nhớ 2").press("ArrowRight")
    await expect.poll(() => sizes(page, "nhớ, không id")).toEqual([288, 534])
    expect(errors).toEqual([])
  })

  test("lib/resizable-layout: parseLayout chỉ giữ phần đọc được", () => {
    for (const text of [undefined, null, "", "{hỏng", "null", "12", '"x"'])
      expect(parseLayout(text), String(text)).toBeUndefined()
    expect(
      parseLayout(
        JSON.stringify({
          a: { size: 30, collapsed: true },
          b: { size: "240px", other: 1 },
          c: { size: "30%" },
          d: { size: "calc(1px)", collapsed: "có" },
          e: { size: -5 },
          f: 12,
          g: null,
        })
      )
    ).toEqual({
      a: { size: 30, collapsed: true },
      b: { size: "240px" },
      c: { size: "30%" },
      d: {},
      e: {},
    })
  })
})

test.describe("lib/resizable-layout: các phép tính", () => {
  const spec = (id: string, size?: ResizableSize): PanelSpec => ({
    id,
    size,
    min: 10,
    max: 100,
    closed: 0,
    foldable: true,
    defaultCollapsed: false,
  })
  const nowOf = ({ size }: PanelSpec, collapsed = false) => ({
    size,
    collapsed,
  })

  test("con trỏ dừng ở nửa px: hai vùng px vẫn tròn số và vừa khít khung", () => {
    const panels = [spec("a", "361px"), spec("b", "461px")]
    const at = {
      panels,
      nows: panels.map((panel) => nowOf(panel)),
      px: [361, 461],
      free: 822,
    }
    expect(dragged(at, 0, 345.5).map(({ size }) => size)).toEqual([
      "346px",
      "476px",
    ])
  })

  test("vùng không đặt cỡ: đóng thì nhớ cỡ đang thấy; đóng sẵn mà các vùng kia đã đủ 100% thì mở ra bằng trung bình của chúng", () => {
    const panels = [spec("a", 30), spec("b", 30), spec("c")]
    const nows = panels.map((panel) => nowOf(panel))
    const at = { panels, nows, px: [300, 300, 400], free: 1000 }
    expect(toggled(at, 2)[2]).toEqual({ size: 40, collapsed: true })
    expect(
      declaredPx(
        [spec("a", 60), spec("b", 40), spec("c")],
        [{ size: 60 }, { size: 40 }, {}].map((now) => ({
          ...now,
          collapsed: false,
        })),
        900
      ).map(Math.round)
    ).toEqual([360, 240, 300])
  })
})

test("defaultSize đổi lúc chạy: vùng chưa ai kéo thì theo cỡ mới", async ({
  page,
}) => {
  await open(page)
  await expect.poll(() => sizes(page, "tự viết")).toEqual([200, 439, 160])
  await page.getByRole("button", { name: "Rộng hơn" }).click()
  await expect.poll(() => sizes(page, "tự viết")).toEqual([399, 239, 160])
})

test("trang viết từ phải sang: mũi tên, kéo và chữ trong menu theo phía nhìn thấy", async ({
  page,
}) => {
  await open(page)
  const bar = handle(page, "rtl 1")
  // Vùng trước nằm bên phải: tay nắm sang trái là nó rộng ra.
  await bar.press("ArrowLeft")
  await expect.poll(() => sizes(page, "rtl")).toEqual([288, 534])
  await drag(page, "rtl 1", -82)
  await expect.poll(() => sizes(page, "rtl")).toEqual([370, 452])
  await bar.press("Space")
  await clickItem(page.getByRole("menuitem", { name: "Move right" }))
  await expect.poll(() => sizes(page, "rtl")).toEqual([329, 493])
  await clickItem(page.getByRole("menuitem", { name: "Collapse right panel" }))
  await expect.poll(() => sizes(page, "rtl")).toEqual([0, 822])
})

test("nhóm lồng nhau: mỗi tay nắm chỉ đổi nhóm của nó", async ({ page }) => {
  await open(page)
  const inner = () => sizes(page, "lồng nhau", "height")
  await expect
    .poll(() => sizes(page, "lồng nhau"))
    .toEqual([247, 575, 575, 575])
  expect(await inner()).toEqual([318, 318, 206, 88])
  await handle(page, "lồng trong").press("ArrowUp")
  expect(await inner()).toEqual([318, 318, 191, 103])
  await expect
    .poll(() => sizes(page, "lồng nhau"))
    .toEqual([247, 575, 575, 575])
  await handle(page, "lồng ngoài").press("ArrowRight")
  await expect
    .poll(() => sizes(page, "lồng nhau"))
    .toEqual([288, 534, 534, 534])
  expect(await inner()).toEqual([318, 318, 191, 103])
  // Nhóm trong thu gọn vùng dưới: phía trong menu là top, bottom.
  await handle(page, "lồng trong").press("Space")
  await clickItem(page.getByRole("menuitem", { name: "Collapse bottom panel" }))
  await expect.poll(inner).toEqual([318, 318, 294, 0])
})

test("khung hẹp hơn tổng các cỡ nhỏ nhất: các vùng cùng nhỏ lại, không vùng nào bị đẩy ra ngoài", async ({
  page,
}) => {
  await open(page)
  const group = at(page, "hẹp").locator("[data-slot=resizable-panel-group]")
  expect(await group.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0)
  const bar = handle(page, "hẹp 1")
  await expect(bar).toHaveAttribute("aria-valuemin", "36")
  await expect(bar).toHaveAttribute("aria-valuemax", "36")
  await bar.press("ArrowRight")
  await drag(page, "hẹp 1", 40)
  await expect.poll(() => sizes(page, "hẹp")).toEqual([89, 157])
  // Khung rộng ra thì mỗi vùng về cỡ của nó.
  await at(page, "hẹp")
    .locator("[data-frame]")
    .evaluate((el) => (el.style.width = "848px"))
  await expect.poll(() => sizes(page, "hẹp")).toEqual([240, 582])
})

test("vùng khoá (collapsed không kèm onCollapsedChange): tay nắm không mở được", async ({
  page,
}) => {
  await open(page)
  const bar = handle(page, "khoá 1")
  for (const key of ["Enter", "ArrowRight", "End"]) await bar.press(key)
  await drag(page, "khoá 1", 200)
  await expect.poll(() => sizes(page, "khoá")).toEqual([0, 798, 0])
  await bar.press("Space")
  const items = page.getByRole("menuitem")
  await expect(items).toHaveText(["Move left", "Move right", "Reset size"])
  for (const item of await items.all()) await expect(item).toBeDisabled()
  // Menu đóng xong mới trả focus về tay nắm: bấm phím sớm hơn là phím rơi vào tay nắm cũ.
  await page.keyboard.press("Escape")
  await expect(items).toHaveCount(0)
  await expect(bar).toBeFocused()
  // Vùng chỉ đóng sẵn thì mở được.
  await handle(page, "khoá 2").press("Enter")
  await expect.poll(() => sizes(page, "khoá")).toEqual([0, 638, 160])
})

test("nhóm nằm trong chỗ thu nhỏ một nửa: tay nắm vẫn đi theo con trỏ", async ({
  page,
}) => {
  await open(page)
  await drag(page, "thu nhỏ 1", 50)
  await expect.poll(() => sizes(page, "thu nhỏ")).toEqual([300, 522])
})

test("nơi dùng chặn sự kiện: không kéo, không mở menu; phím vẫn chạy", async ({
  page,
}) => {
  await open(page)
  await drag(page, "chặn 1", 100)
  await handle(page, "chặn 1").click()
  await page.waitForTimeout(400)
  await expect(page.getByRole("menu")).toHaveCount(0)
  await expect.poll(() => sizes(page, "chặn")).toEqual([411, 411])
  await handle(page, "chặn 1").press("ArrowRight")
  await expect.poll(() => sizes(page, "chặn")).toEqual([452, 370])
})

test("không vùng nào thu gọn được: Enter về nhỏ nhất, bấm lần nữa thì trở lại", async ({
  page,
}) => {
  await open(page)
  const bar = handle(page, "chặn 1")
  await bar.press("ArrowRight")
  await bar.press("Enter")
  await expect.poll(() => sizes(page, "chặn")).toEqual([82, 740])
  await bar.press("Enter")
  await expect.poll(() => sizes(page, "chặn")).toEqual([452, 370])
})

test("trang tài liệu: kéo ngang qua chữ mà không bôi đen chữ nào", async ({
  page,
}) => {
  await open(page, DOCS)
  await drag(page, "Đổi rộng danh sách", -150)
  await expect(handle(page, "Đổi rộng danh sách")).toHaveAttribute(
    "aria-valuenow",
    "20"
  )
  expect(await page.evaluate(() => String(getSelection()))).toBe("")
})

test("trang tài liệu: nút trên trang và tay nắm cùng đóng mở mục lục", async ({
  page,
}) => {
  await open(page, DOCS)
  const box = page.locator("section[aria-labelledby=sidebar]")
  const tree = box.getByRole("tree")
  const bar = handle(page, "Đổi rộng mục lục")
  await box.getByRole("button", { name: "Ẩn mục lục" }).click()
  await expect(tree).toBeHidden()
  const show = box.getByRole("button", { name: "Hiện mục lục" })
  await expect(show).toBeFocused()
  await expect(bar).toHaveAttribute("aria-valuenow", "0")
  await bar.press("Enter")
  await expect(tree).toBeVisible()
  await expect(show).toHaveCount(0)
  await tree.getByRole("treeitem", { name: "Làm việc từ xa" }).click()
  await expect(box.locator("[data-slot=resizable-panel] p").first()).toHaveText(
    "Làm việc từ xa"
  )
})

test("trang tài liệu: hai nhóm lồng nhau nhớ riêng bố cục sau khi tải lại", async ({
  page,
}) => {
  await open(page, DOCS)
  const [files, code] = ["Đổi rộng phần tệp", "Đổi cao phần code"].map((name) =>
    handle(page, name)
  )
  await files.press("ArrowRight")
  await code.press("Enter")
  await expect(files).toHaveAttribute("aria-valuenow", "30")
  await expect(code).toHaveAttribute("aria-valuenow", "100")
  await page.reload()
  await ready(page)
  await expect(files).toHaveAttribute("aria-valuenow", "30")
  await expect(code).toHaveAttribute("aria-valuenow", "100")
  const saved = page.locator("section[aria-labelledby=saved]")
  await expect(saved.getByText("Terminal", { exact: true })).toBeHidden()
  await expect(saved.getByText("Code", { exact: true })).toBeVisible()
})

test("vùng đang giữ focus bị ẩn: focus sang tay nắm cạnh nó", async ({
  page,
}) => {
  await open(page)
  const hide = page.getByRole("button", { name: "Ẩn thanh này" })
  await hide.press("Enter")
  await expect(hide).toBeHidden()
  await expect(handle(page, "px 1")).toBeFocused()
})

test.describe("chạm", { tag: "@chromium" }, () => {
  test.use({ hasTouch: true, isMobile: true })

  test("chạm một cái mở menu ngay; kéo bị trình duyệt ngắt giữa chừng thì vẫn xong việc", async ({
    page,
    context,
  }) => {
    await open(page)
    const bar = handle(page, "nhớ 2")
    await bar.evaluate((el) =>
      el.scrollIntoView({ block: "center", behavior: "instant" })
    )
    const cdp = await context.newCDPSession(page)
    const box = (await bar.boundingBox())!
    const [x, y] = [box.x + 12, box.y + box.height / 2]
    const touch = (
      type: "touchStart" | "touchMove" | "touchEnd" | "touchCancel",
      by = 0
    ) =>
      cdp.send("Input.dispatchTouchEvent", {
        type,
        touchPoints: /Start|Move/.test(type) ? [{ x: x + by, y }] : [],
      })
    await touch("touchStart")
    for (const by of [2, 20, 40, 60]) await touch("touchMove", by)
    await expect(bar).toHaveAttribute("data-dragging")
    await touch("touchCancel")
    await expect(bar).not.toHaveAttribute("data-dragging")
    await expect.poll(() => sizes(page, "nhớ, không id")).toEqual([307, 515])
    await expect
      .poll(() =>
        page.evaluate(() => localStorage.getItem("resizable:review-plain"))
      )
      .toContain('"size":37.299')

    // Lần kéo dở không có cú bấm nào theo sau: trình đọc màn hình bấm hộ ngay sau đó vẫn mở menu.
    const menu = page.getByRole("menu")
    await bar.evaluate((el) => (el as HTMLElement).click())
    await settled(menu)
    await page.keyboard.press("Escape")
    await expect(menu).toHaveCount(0)

    await bar.tap()
    await expect(page.getByRole("menuitem").first()).toBeVisible()
  })
})
