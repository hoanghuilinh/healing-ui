import { expect, test, type Page } from "@playwright/test"

import { ready } from "./hydrated"
import { holdClock } from "./page-clock"
import { safariEngine } from "./safari-engine"
import { standOn } from "./stand-on"

// Bấm nút bằng bàn phím mà nút bị khoá hay biến mất thì trình duyệt bỏ focus: người dùng bàn phím mất chỗ đang đứng, trình đọc
// màn hình về đầu trang. Nền chung của các nút (useKeepFocus trong lib/tab-stops) giữ focus lại hoặc đưa sang điểm dừng gần nhất.

async function open(page: Page) {
  await page.goto("/review/keep-focus")
  await ready(page)
}

/** Mở trang mà việc hẹn "một lúc sau" của nó chỉ tới khi bài thử gọi `later`: máy chậm tới đâu cũng kịp xem lúc trước đó. */
const openHeld = (page: Page) => holdClock(page, () => open(page))
const later = (page: Page) => page.clock.runFor(1000)

/** Tên phần tử đang focus. Chuỗi rỗng: focus đã rơi về trang. */
const focused = (page: Page) =>
  page.evaluate(() => {
    const el = document.activeElement as HTMLElement
    if (el === document.body) return ""
    return el.getAttribute("aria-label") ?? el.innerText.trim()
  })

const button = (page: Page, name: string) =>
  page.getByRole("button", { name, exact: true })

/** Đứng ở nút rồi bấm phím. */
async function press(page: Page, name: string, key = "Enter") {
  await standOn(button(page, name))
  await page.keyboard.press(key)
}

test.describe("nút bị khoá", () => {
  test("vừa bấm bằng phím thì vẫn giữ focus, sang chỗ khác mới khoá hẳn", async ({
    page,
  }) => {
    await open(page)
    const link = (name: string) => page.getByRole("link", { name, exact: true })
    const controls = [
      { el: button(page, "Lock button"), stays: false },
      { el: button(page, "Lock icon button"), stays: false },
      // Còn href thì khoá rồi vẫn tới được bằng Tab, để người dùng biết có nó.
      { el: link("Lock button link"), stays: true },
      { el: button(page, "Lock text button"), stays: false },
      { el: link("Lock link"), stays: false },
      { el: button(page, "Lock toggle"), stays: false },
      { el: button(page, "Lock chip"), stays: false },
      { el: button(page, "Lock group item"), stays: false },
      { el: button(page, "Lock add people"), stays: false },
    ]
    const count = page.locator("#lock output")
    for (const [i, { el, stays }] of controls.entries()) {
      await standOn(el)
      await page.keyboard.press("Enter")
      await expect(count).toHaveText(String(i + 1))
      await expect(el).toHaveAttribute("aria-disabled", "true")
      await expect(el).toBeFocused()
      // Khoá rồi thì bấm nữa cũng không chạy. Phím Space trên link là cuộn trang, không phải bấm.
      await page.keyboard.press("Enter")
      if (await el.evaluate((e) => e.tagName === "BUTTON"))
        await page.keyboard.press("Space")
      await expect(el).toBeFocused()

      await page.keyboard.press("Tab")
      await expect(el).not.toBeFocused()
      await page.keyboard.press("Shift+Tab")
      expect(await el.evaluate((e) => e === document.activeElement)).toBe(stays)
      await expect(count).toHaveText(String(i + 1))
    }
  })

  test("sang trang bằng nút có href: tới trang cuối vẫn là link, vẫn giữ focus", async ({
    page,
  }) => {
    await open(page)
    for (const variant of ["link", "button", "icon", "group"]) {
      const next = page.getByRole("link", { name: `Next ${variant}` })
      await expect(next).toHaveAttribute("href", "?page=2")
      await standOn(next)
      await page.keyboard.press("Enter")
      await expect(next).toHaveAttribute("aria-disabled", "true")
      await expect(next).not.toHaveAttribute("href")
      await expect(next).toBeFocused()
      await page.keyboard.press("Tab")
      await expect(next).not.toBeFocused()
      await expect(next).not.toHaveAttribute("tabindex")
    }
  })

  test("đang đứng bằng Tab, chưa bấm: dữ liệu tải lại làm nút bị khoá thì vẫn giữ focus", async ({
    page,
  }) => {
    await openHeld(page)
    await press(page, "Refresh soon")
    await page.keyboard.press("Tab")
    await page.keyboard.press("Tab")
    await expect(button(page, "Open two")).toBeFocused()
    await later(page)
    await expect(button(page, "Open one")).toHaveCount(0)
    await expect(button(page, "Open two")).toBeDisabled()
    await expect(button(page, "Open two")).toBeFocused()
  })

  test("vừa hiện ra đã nhận focus (autoFocus), sau đó mới bị khoá", async ({
    page,
  }) => {
    await openHeld(page)
    await press(page, "Show late button")
    await expect(button(page, "Late button")).toBeFocused()
    await later(page)
    await expect(button(page, "Late button")).toBeDisabled()
    await expect(button(page, "Late button")).toBeFocused()
  })

  test("nơi dùng tự đặt focusableWhenDisabled thì theo nơi dùng", async ({
    page,
  }) => {
    await open(page)
    await standOn(button(page, "Before own choice"))
    await page.keyboard.press("Tab")
    await expect(button(page, "Always reachable")).toBeFocused()
    await expect(button(page, "Always reachable")).toBeDisabled()
    await page.keyboard.press("Tab")
    await page.keyboard.press("Enter")
    await expect(button(page, "Never held")).toHaveJSProperty("disabled", true)
    await expect(button(page, "Never held")).not.toBeFocused()
  })

  test("bấm chuột trước, gõ phím sau ngay ở nút đó", async ({ page }) => {
    await open(page)
    const twice = button(page, "Lock on second press")
    await twice.click()
    await expect(page.locator("[id='second press'] output")).toHaveText("1")
    await page.keyboard.press("Enter")
    await expect(twice).toBeDisabled()
    await expect(twice).toBeFocused()
  })

  test("trong khung nổi: giữ focus lúc đang đứng ở nút, sang nút khác trong khung thì khoá hẳn", async ({
    page,
  }) => {
    await open(page)
    await press(page, "Open locks")
    const lock = button(page, "Lock here")
    await expect(lock).toBeFocused()
    await page.keyboard.press("Enter")
    await expect(lock).toHaveAttribute("aria-disabled", "true")
    await expect(lock).toBeFocused()
    await page.keyboard.press("Tab")
    await expect(button(page, "Next here")).toBeFocused()
    await expect(lock).toHaveJSProperty("disabled", true)
  })

  test("Number input: trình đọc màn hình bấm nút cộng tới số lớn nhất", async ({
    page,
  }) => {
    await open(page)
    await press(page, "Lock increase")
    await expect(page.getByLabel("Guests")).toHaveValue("1")
    await expect(button(page, "Lock increase")).toBeDisabled()
    await expect(button(page, "Lock increase")).toBeFocused()
  })

  test("trong nhóm: nút vừa bấm bị khoá thì vẫn đứng ở đó, mũi tên đi tiếp, Tab ra khỏi nhóm", async ({
    page,
  }) => {
    await open(page)
    for (const kind of ["toggle", "chip"]) {
      const item = (name: string) => button(page, `Full ${kind} ${name}`)
      await standOn(item("two"))
      await page.keyboard.press("Enter")
      await expect(item("two")).toBeDisabled()
      await expect(item("two")).toHaveAttribute("aria-pressed", "true")
      await expect(item("two")).toBeFocused()
      // Khoá rồi thì bấm nữa cũng không đổi.
      await page.keyboard.press("Enter")
      await expect(item("two")).toHaveAttribute("aria-pressed", "true")
      await page.keyboard.press("ArrowRight")
      await expect(item("three")).toBeFocused()
      // Rời đi rồi thì khoá hẳn, mũi tên bỏ qua.
      await expect(item("two")).toHaveJSProperty("disabled", true)
      await page.keyboard.press("ArrowLeft")
      await expect(item("one")).toBeFocused()
      await page.keyboard.press("Tab")
      await expect(item("one")).not.toBeFocused()
      await page.keyboard.press("Shift+Tab")
      await expect(item("one")).toBeFocused()
    }
  })

  test("cả nhóm khoá trong lúc lưu: lưu xong vẫn đứng ở nút vừa bấm, bấm tiếp được", async ({
    page,
  }) => {
    await open(page)
    for (const [kind, role, state] of [
      ["toggle", "button", "aria-pressed"],
      ["chip", "button", "aria-pressed"],
      ["segment", "radio", "aria-checked"],
    ] as const) {
      const item = (name: string) =>
        page.getByRole(role, { name: `Save ${kind} ${name}`, exact: true })
      await standOn(item("two"))
      await page.keyboard.press("Space")
      await expect(item("two")).toHaveAttribute(state, "true")
      await expect(item("three")).toBeDisabled()
      await expect(item("two")).toBeDisabled()
      await expect(item("two")).toBeFocused()
      await expect(item("three")).toBeEnabled()
      await expect(item("two")).toBeFocused()
      await page.keyboard.press("ArrowRight")
      await expect(item("three")).toBeFocused()
    }
  })

  test("gửi form bằng Enter trong ô nhập: focus ở lại ô nhập, nút gửi khoá hẳn", async ({
    page,
  }) => {
    await open(page)
    await page.getByLabel("Your answer").fill("Yes")
    await page.keyboard.press("Enter")
    await expect(button(page, "Send")).toHaveJSProperty("disabled", true)
    await expect(page.getByLabel("Your answer")).toBeFocused()
  })

  test("bấm chuột thì khoá hẳn như trình duyệt", async ({ page }) => {
    await open(page)
    await button(page, "Lock button").click()
    await expect(button(page, "Lock button")).toHaveJSProperty("disabled", true)
    expect(await focused(page)).toBe("")
  })
})

test.describe("nút biến mất", () => {
  test("gỡ một dòng: sang dòng kế, dòng cuối thì về dòng trước, hết dòng thì sang nút đứng sau", async ({
    page,
  }) => {
    await open(page)
    await press(page, "Remove two from files")
    await expect(button(page, "Remove three from files")).toBeFocused()
    await page.keyboard.press("Enter")
    await expect(button(page, "Remove one from files")).toBeFocused()
    await page.keyboard.press("Enter")
    await expect(button(page, "After files")).toBeFocused()
    // Thấy được viền focus, như khi đi tới bằng Tab.
    await expect(button(page, "After files")).toHaveCSS(
      "box-shadow",
      /rgb|oklab|color/
    )
    expect(
      await page.evaluate(() =>
        document.activeElement!.matches(":focus-visible")
      )
    ).toBe(true)
  })

  test("giữ phím Enter không gỡ luôn dòng kế tiếp", async ({ page }) => {
    await open(page)
    await standOn(button(page, "Remove one from files"))
    for (let i = 0; i < 4; i++) await page.keyboard.down("Enter")
    await page.keyboard.up("Enter")
    await expect(button(page, "Remove two from files")).toBeFocused()
    await page.keyboard.press("Enter")
    await expect(button(page, "Remove three from files")).toBeFocused()
  })

  test("đóng thông báo, tải thêm, sang bước kế: tới đúng nội dung vừa hiện ra", async ({
    page,
  }) => {
    await open(page)
    await press(page, "Close notice")
    await expect(button(page, "After alert")).toBeFocused()
    await press(page, "Load more posts")
    await expect(page.getByRole("link", { name: "posts 3" })).toBeFocused()
    // Tải hai lượt mới hết: tới mục đầu của lượt sau, không phải của lượt trước.
    await press(page, "Load more photos")
    await expect(page.getByRole("link", { name: "photos 4" })).toBeVisible()
    await expect(button(page, "Load more photos")).toBeFocused()
    await page.keyboard.press("Enter")
    await expect(page.getByRole("link", { name: "photos 5" })).toBeFocused()
    await press(page, "Continue")
    await expect(page.getByLabel("Answer 2")).toBeFocused()
  })

  test("Enter trong ô nhập gửi form, form nhường chỗ cho lời cảm ơn: focus sang điểm dừng kế", async ({
    page,
  }) => {
    await open(page)
    const email = page.getByLabel("Your email")
    // Điểm dừng kế phải nằm trong màn hình mới được chọn.
    await email.evaluate((el) =>
      el.scrollIntoView({ block: "center", behavior: "instant" })
    )
    await email.fill("minh@example.com")
    await page.keyboard.press("Enter")
    await expect(page.getByText("Thanks for signing up")).toBeVisible()
    await expect(button(page, "After newsletter")).toBeFocused()
  })

  test("bước cũ chỉ bị ẩn (Activity, thuộc tính hidden), không bị gỡ: focus sang bước mới, quay lại cũng vậy", async ({
    page,
  }) => {
    await open(page)
    for (const kind of ["activity", "attribute"]) {
      await press(page, `Leave ${kind} 1`)
      await expect(button(page, `Leave ${kind} 1`)).toHaveCount(0)
      await expect(button(page, `Leave ${kind} 2`)).toBeFocused()
      await page.keyboard.press("Enter")
      await expect(button(page, `Leave ${kind} 1`)).toBeFocused()
    }
  })

  test("điểm dừng kế nằm ngoài mép trái màn hình: về điểm dừng trước", async ({
    page,
  }) => {
    await open(page)
    await press(page, "Close the tip")
    await expect(button(page, "Close the tip")).toHaveCount(0)
    await expect(button(page, "Before off canvas")).toBeFocused()
  })

  test("nút đứng sát trước bị khoá cùng lúc: không nhận focus được nên bỏ qua, sang điểm dừng kế", async ({
    page,
  }) => {
    await open(page)
    await press(page, "Send reply")
    await expect(button(page, "Discard reply")).toHaveJSProperty(
      "disabled",
      true
    )
    await expect(button(page, "After locks neighbour")).toBeFocused()
  })

  test("Tag, Badge, Chip: gỡ bằng Enter hay Delete", async ({ page }) => {
    await open(page)
    await press(page, "Remove tag one", "Delete")
    await expect(button(page, "Remove tag two")).toBeFocused()
    await press(page, "Remove badge two")
    await expect(button(page, "Remove badge three")).toBeFocused()
    // Nút xoá của Chip mất thì về nút mở nằm cùng khung, không nhảy ra ngoài.
    await press(page, "Clear status")
    await expect(button(page, "Status:")).toBeFocused()
  })

  test("chọn xong thì mục rời danh sách: Checkbox, Switch, Toggle, Chip", async ({
    page,
  }) => {
    await open(page)
    const kinds = {
      checkbox: "checkbox",
      switch: "switch",
      toggle: "button",
      chip: "button",
    } as const
    for (const [kind, role] of Object.entries(kinds)) {
      const pick = (name: string) =>
        page.getByRole(role, { name: `Pick ${kind} ${name}`, exact: true })
      await standOn(pick("two"))
      await page.keyboard.press("Space")
      await expect(pick("two")).toHaveCount(0)
      await expect(pick("three")).toBeFocused()
      await page.keyboard.press("Space")
      await expect(pick("one")).toBeFocused()
    }
  })

  test("cùng component đổi từ nút sang link: focus ở lại chỗ đó, ref trỏ vào thẻ mới", async ({
    page,
  }) => {
    await open(page)
    const seen = page.locator("#swap output")
    await press(page, "Create report")
    await expect(page.getByRole("link", { name: "Open report" })).toBeFocused()
    await button(page, "Read ref").click()
    await expect(seen).toHaveText("A true")
    await standOn(page.getByRole("link", { name: "Open report" }))
    await page.keyboard.press("Enter")
    await expect(button(page, "Create report")).toBeFocused()
    await button(page, "Read ref").click()
    await expect(seen).toHaveText("BUTTON true")
  })

  test("nút có sẵn trong component: tin nhắn, cảm xúc, List, Bar list, Badge group, Sidebar, lịch", async ({
    page,
  }) => {
    await open(page)
    const parts = page.locator("#parts")
    for (const [one, two] of [
      ["Delete message one", "Delete message two"],
      ["like", "love"],
      ["row one", "row two"],
      ["bar one", "bar two"],
      ["news one", "news two"],
      ["menu one", "menu two"],
      ["rail one", "rail two"],
      ["event one", "event two"],
      ["booking one", "booking two"],
    ] as const) {
      const part = (name: string) => parts.getByRole("button", { name })
      await standOn(part(one))
      await page.keyboard.press("Enter")
      await expect(part(one)).toHaveCount(0)
      await expect(part(two)).toBeFocused()
    }
  })

  test("danh sách trong khung nổi: focus ở lại trong khung", async ({
    page,
  }) => {
    await open(page)
    await press(page, "Open list")
    await expect(button(page, "Remove one here")).toBeFocused()
    await page.keyboard.press("Enter")
    await expect(button(page, "Remove one here")).toHaveCount(0)
    await expect(button(page, "Remove two here")).toBeFocused()
    await page.keyboard.press("Tab")
    await expect(button(page, "Remove three here")).toBeFocused()
    await page.keyboard.press("Enter")
    await expect(button(page, "Remove two here")).toBeFocused()
    // Hết dòng thì đứng ở chính khung nổi: Escape vẫn đóng được và trả focus về nút mở.
    await page.keyboard.press("Enter")
    await expect(button(page, "Remove two here")).toHaveCount(0)
    await expect(page.getByRole("dialog")).toBeFocused()
    await page.keyboard.press("Escape")
    await expect(button(page, "Open list")).toBeFocused()
  })

  test("sang cửa sổ khác trong lúc chờ gỡ: quay lại vẫn thấy focus ở nút kế", async ({
    page,
  }) => {
    await openHeld(page)
    await press(page, "Remove slowly")
    const removing = button(page, "Removing")
    await expect(removing).toBeFocused()
    // Cửa sổ mất focus thì trình duyệt báo blur, còn nút vẫn là phần tử đang focus của trang.
    await removing.evaluate((el) => el.dispatchEvent(new FocusEvent("blur")))
    await later(page)
    await expect(removing).toHaveCount(0)
    await expect(button(page, "Count refs")).toBeFocused()
  })

  test("ref của nơi dùng: hàm mới ở mỗi lần vẽ, hàm thường, hàm trả về hàm dọn, đối tượng", async ({
    page,
  }) => {
    await openHeld(page)
    const seen = page.locator("#refs output")
    await button(page, "Count refs").click()
    await expect(seen).toHaveText("1 1 1 Object")
    await press(page, "Remove slowly")
    await expect(button(page, "Removing")).toBeFocused()
    await later(page)
    await expect(button(page, "Removing")).toHaveCount(0)
    await expect(button(page, "Count refs")).toBeFocused()
    await page.keyboard.press("Enter")
    // Nút gỡ rồi thì ref đối tượng cũng về null.
    await expect(seen).toHaveText("0 0 0")
  })

  test("xoá dòng từ menu của dòng: xoá ngay, hay chờ một lúc rồi mới xoá", async ({
    page,
  }) => {
    await open(page)
    const item = (name: string) => page.getByRole("menuitem", { name })
    await press(page, "Actions for one")
    await expect(item("Delete now")).toBeFocused()
    await page.keyboard.press("Enter")
    await expect(button(page, "Actions for one")).toHaveCount(0)
    await expect(button(page, "Actions for two")).toBeFocused()

    await page.keyboard.press("Enter")
    await expect(item("Delete now")).toBeFocused()
    await page.keyboard.press("ArrowDown")
    await page.keyboard.press("Enter")
    // Menu đóng thì Base UI trả focus về nút mở, dòng mất sau đó.
    await expect(button(page, "Actions for two")).toBeFocused()
    await expect(button(page, "Actions for two")).toHaveCount(0)
    await expect(button(page, "Actions for three")).toBeFocused()
  })

  for (const kind of ["Shared", "Own"])
    test(`xoá dòng qua hộp thoại xác nhận (${kind})`, async ({ page }) => {
      await open(page)
      await press(page, `${kind} delete one`)
      await expect(button(page, "Cancel")).toBeFocused()
      await page.keyboard.press("Tab")
      await expect(button(page, "Confirm")).toBeFocused()
      await page.keyboard.press("Enter")
      await expect(page.getByRole("alertdialog")).toHaveCount(0)
      await expect(button(page, `${kind} delete one`)).toHaveCount(0)
      await expect(button(page, "Shared delete two")).toBeFocused()
    })

  for (const kind of ["inside", "apart"]) {
    test(`dòng và hộp thoại mất cùng lúc: focus đi một lần, không rơi về trang (${kind})`, async ({
      page,
    }) => {
      await open(page)
      // Khung nổi mở trước đó: Base UI nhớ nút của nó làm chỗ trả focus khi nút mở hộp thoại không còn.
      await press(page, `Open filters ${kind}`)
      await expect(page.getByRole("dialog", { name: "Filters" })).toBeFocused()
      await page.keyboard.press("Escape")
      await expect(page.getByRole("dialog", { name: "Filters" })).toHaveCount(0)
      await expect(button(page, `Open filters ${kind}`)).toBeFocused()

      await press(page, `Drop two ${kind}`)
      await standOn(button(page, "Drop it"))
      await page.evaluate(() => {
        const moves: string[] = []
        Object.assign(window, { moves })
        addEventListener("focusin", (event) =>
          moves.push((event.target as HTMLElement).innerText)
        )
      })
      await page.keyboard.press("Enter")
      await expect(button(page, `Drop two ${kind}`)).toHaveCount(0)
      await expect.poll(() => focused(page)).not.toBe("")
      expect(
        await page.evaluate(
          () => (window as unknown as { moves: string[] }).moves
        )
      ).toEqual([
        kind === "inside" ? "Drop three inside" : "Open filters apart",
      ])
    })
  }

  test("mở hộp thoại bằng chuột rồi xác nhận bằng bàn phím", async ({
    page,
  }) => {
    await open(page)
    await button(page, "Shared delete one").click()
    await expect(button(page, "Cancel")).toBeFocused()
    await page.keyboard.press("Tab")
    await page.keyboard.press("Enter")
    await expect(page.getByRole("alertdialog")).toHaveCount(0)
    await expect(button(page, "Shared delete one")).toHaveCount(0)
    await expect(button(page, "Shared delete two")).toBeFocused()
  })
})

// Bộ test chạy trên Chrome là chính, nên giả lại hai chỗ Firefox, Safari làm khác.
test.describe("trình duyệt khác Chrome", () => {
  /** Xoá hết dòng của danh sách trong khung nổi: focus đứng ở chính khung, Escape đóng khung và về nút mở. */
  async function emptyList(page: Page) {
    await open(page)
    await press(page, "Open list")
    for (const name of ["one", "two", "three"]) {
      await expect(button(page, `Remove ${name} here`)).toBeFocused()
      await page.keyboard.press("Enter")
      await expect(button(page, `Remove ${name} here`)).toHaveCount(0)
    }
    await expect(page.getByRole("dialog")).toBeFocused()
    await page.keyboard.press("Escape")
    await expect(button(page, "Open list")).toBeFocused()
  }

  test("không hiện viền focus khi gõ phím sau lúc dùng chuột (Firefox): phím gõ ngay trên nút vẫn tính là đang dùng bàn phím", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      const { matches } = Element.prototype
      Element.prototype.matches = function (selector: string) {
        return selector !== ":focus-visible" && matches.call(this, selector)
      }
    })
    await open(page)
    const twice = button(page, "Lock on second press")
    await twice.click()
    await expect(page.locator("[id='second press'] output")).toHaveText("1")
    await page.keyboard.press("Enter")
    await expect(twice).toBeDisabled()
    await expect(twice).toBeFocused()

    await button(page, "Own delete one").click()
    await expect(button(page, "Cancel")).toBeFocused()
    await page.keyboard.press("Tab")
    await page.keyboard.press("Enter")
    await expect(button(page, "Own delete one")).toHaveCount(0)
    await expect(button(page, "Shared delete two")).toBeFocused()

    await press(page, "Remove one from files")
    await expect(button(page, "Remove two from files")).toBeFocused()
    // Dùng chuột trở lại thì để yên như trình duyệt.
    await button(page, "Close notice").click()
    await expect(button(page, "Close notice")).toHaveCount(0)
    expect(await focused(page)).toBe("")
  })

  test("không báo blur khi phần tử đang focus bị gỡ (Firefox, Safari): khung nổi hết dòng thì focus đứng ở chính khung", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      let removing = false
      const { removeChild } = Node.prototype
      Node.prototype.removeChild = function <T extends Node>(child: T): T {
        removing = true
        try {
          return removeChild.call(this, child) as T
        } finally {
          removing = false
        }
      }
      for (const type of ["blur", "focusout"])
        addEventListener(
          type,
          (event) => {
            if (removing) event.stopImmediatePropagation()
          },
          true
        )
    })
    await emptyList(page)
  })

  test("Safari trên máy Mac: phần tử canh ở hai đầu khung nổi không phải chỗ đứng, hết dòng thì khung vẫn mở", async ({
    page,
  }) => {
    await safariEngine(page)
    await emptyList(page)
  })
})

// Phần trang trình duyệt đang bỏ qua (content-visibility) mà bị hỏi vị trí thì phải tính bố cục ngay: khung chat nghìn tin, hỏi hết
// mọi nút là mỗi lần bấm khựng gần một giây.
test("bấm nút không hỏi vị trí của mọi nút trên trang, kể cả lúc nút biến mất", async ({
  page,
}) => {
  await open(page)
  const asked = await page.evaluateHandle(() => {
    const seen = { count: 0 }
    const { getClientRects } = Element.prototype
    Element.prototype.getClientRects = function () {
      seen.count += 1
      return getClientRects.call(this)
    }
    return seen
  })
  const count = () =>
    asked.evaluate((seen) => {
      const { count } = seen
      seen.count = 0
      return count
    })
  // Trang này có hơn trăm nút đứng trước hai nút đem ra thử.
  await button(page, "After go").click()
  expect(await count()).toBeLessThan(10)
  await press(page, "After go")
  expect(await count()).toBeLessThan(10)
  await press(page, "Remove two from files")
  await expect(button(page, "Remove two from files")).toHaveCount(0)
  await expect(button(page, "Remove three from files")).toBeFocused()
  expect(await count()).toBeLessThan(20)
})

test.describe("những lúc không được chuyển focus", () => {
  test("nơi dùng tự chuyển focus thì giữ chỗ nơi dùng chọn", async ({
    page,
  }) => {
    await open(page)
    await press(page, "Remove two from own")
    await expect(button(page, "Remove two from own")).toHaveCount(0)
    await expect(page.getByLabel("Add a file")).toBeFocused()
    await press(page, "Remove two from list")
    await expect(button(page, "Remove two from list")).toHaveCount(0)
    await expect(page.getByRole("list", { name: "List of list" })).toBeFocused()
    // Đưa focus trong effect, khi dòng đã bị gỡ.
    await press(page, "Remove two from late")
    await expect(button(page, "Remove two from late")).toHaveCount(0)
    await expect(page.getByRole("list", { name: "List of late" })).toBeFocused()
    await press(page, "Open help")
    await expect(page.getByRole("dialog", { name: "Help" })).toBeFocused()
  })

  test("ref viết thẳng gắn lại mỗi lần vẽ: đóng khung nổi thì focus về nút đã mở, không sang nút kế", async ({
    page,
  }) => {
    await open(page)
    await press(page, "Open with inline ref")
    const popup = page.getByRole("dialog", { name: "Inline ref" })
    await expect(popup).toBeFocused()
    await page.keyboard.press("Escape")
    await expect(popup).toHaveCount(0)
    await expect(button(page, "Open with inline ref")).toBeFocused()
  })

  test("ref viết thẳng, giữ phím Enter: nút vẫn chạy liên tục", async ({
    page,
  }) => {
    await open(page)
    await standOn(button(page, "Add one"))
    for (let i = 0; i < 5; i++) await page.keyboard.down("Enter")
    await page.keyboard.up("Enter")
    await expect(page.locator("[id=counter] output")).toHaveText("5")
    await expect(button(page, "Add one")).toBeFocused()
  })

  test("gỡ bằng chuột", async ({ page }) => {
    await open(page)
    await button(page, "Remove two from files").click()
    await expect(button(page, "Remove two from files")).toHaveCount(0)
    expect(await focused(page)).toBe("")
    // Vừa gỡ một dòng bằng phím rồi chuyển sang chuột: viền focus của lần trước không tính cho lần này.
    await press(page, "Remove one from files")
    await expect(button(page, "Remove three from files")).toBeFocused()
    await button(page, "Close notice").click()
    await expect(button(page, "Close notice")).toHaveCount(0)
    expect(await focused(page)).toBe("")
  })

  for (const back of [false, true])
    test(`dòng tự mất vì dữ liệu tải lại, người dùng chỉ đang đứng ở đó${back ? ", vừa bấm Tab ra thanh địa chỉ rồi quay lại" : ""}`, async ({
      page,
    }) => {
      await openHeld(page)
      await press(page, "Refresh soon")
      await page.keyboard.press("Tab")
      const one = button(page, "Open one")
      await expect(one).toBeFocused()
      if (back) {
        // Trình duyệt chạy thử không có thanh địa chỉ. Thứ trang thấy là phím Tab bấm ở nút mà focus không sang phần tử nào khác.
        await one.evaluate((el) =>
          el.addEventListener("keydown", (event) => event.preventDefault())
        )
        await page.keyboard.press("Tab")
        await expect(one).toBeFocused()
      }
      await later(page)
      await expect(one).toHaveCount(0)
      expect(await focused(page)).toBe("")
    })

  test("khung tự ẩn sau một lúc, người dùng chỉ đang đứng ở nút bên trong", async ({
    page,
  }) => {
    await openHeld(page)
    await press(page, "Hide soon")
    await page.keyboard.press("Tab")
    await expect(button(page, "Inside the panel")).toBeFocused()
    await later(page)
    await expect(button(page, "Inside the panel")).toHaveCount(0)
    await expect.poll(() => focused(page)).toBe("")
  })

  test("bấm nút của dòng rồi sang ô khác trong dòng, dòng tự mất sau đó", async ({
    page,
  }) => {
    await openHeld(page)
    await press(page, "Archive row")
    await page.keyboard.press("Tab")
    await expect(page.getByLabel("Note of the row")).toBeFocused()
    await later(page)
    await expect(page.getByLabel("Note of the row")).toHaveCount(0)
    expect(await focused(page)).toBe("")
  })

  test("điểm dừng gần nhất nằm ngoài màn hình", async ({ page }) => {
    await open(page)
    await press(page, "Dismiss")
    await expect(page.getByText("Dismissed")).toBeVisible()
    expect(await focused(page)).toBe("")
  })

  test("bấm xong thì sang trang khác", async ({ page }) => {
    await open(page)
    await press(page, "Go to another page")
    await page.waitForURL("**/review/toolbar-keys")
    await expect(button(page, "Before")).toBeVisible()
    expect(await focused(page)).toBe("")
  })
})

test.describe("khung nổi đang mờ dần để đóng mà người dùng đã sang ô khác: không kéo focus về", () => {
  /** Mở khung, bấm Escape, khung vừa bắt đầu mờ dần thì focus sang một ô khác trên trang. */
  async function leaveEarly(page: Page, popup: string) {
    await expect(page.locator(popup)).toBeVisible()
    await page.evaluate((popup) => {
      const other = document.body.appendChild(document.createElement("input"))
      other.id = "other"
      const watch = new MutationObserver(() => {
        if (!document.querySelector(`${popup}[data-closed]`)) return
        watch.disconnect()
        other.focus({ preventScroll: true })
      })
      watch.observe(document.body, {
        subtree: true,
        attributeFilter: ["data-closed"],
      })
    }, popup)
    await page.keyboard.press("Escape")
    await expect(page.locator(popup)).toBeHidden()
    await expect(page.locator("#other")).toBeFocused()
  }
  const go = async (page: Page, path: string) => {
    await page.goto(path)
    await ready(page)
  }

  test("Date picker mở thành ngăn kéo", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await go(page, "/docs/components/date-picker")
    for (const name of ["Auto: one date", "Sheet: one date"]) {
      await button(page, name).click()
      await leaveEarly(page, "[data-slot=date-picker-content][data-type=sheet]")
      await page.evaluate(() => document.querySelector("#other")!.remove())
    }
  })

  test("menu của Resizable, menu của Tree view", async ({ page }) => {
    await go(page, "/review/resizable-panels")
    await page.getByRole("separator", { name: "px 1", exact: true }).click()
    await leaveEarly(page, "[role=menu]")
    await go(page, "/review/tree-view-move")
    await page.locator("[data-slot=tree-view-handle]").first().click()
    await leaveEarly(page, "[role=menu]")
  })

  test("Rich text editor: chọn kiểu chữ, màu, link", async ({ page }) => {
    for (const [name, popup] of [
      ["Text style", "[data-slot=select-content]"],
      ["Text color, Default", "[role=menu]"],
      ["Insert link", "[role=dialog]"],
    ] as const) {
      await go(page, "/docs/components/rich-text-editor")
      const editor = page
        .locator("[data-slot=rich-text-editor]")
        .filter({ has: page.getByRole("textbox", { name: "Release notes" }) })
      await editor.getByLabel(name, { exact: true }).click()
      await leaveEarly(page, popup)
    }
  })

  test("Tour", async ({ page }) => {
    await go(page, "/docs/components/tour")
    await button(page, "Bắt đầu tour").click()
    await leaveEarly(page, "[data-slot=tour]")
  })

  test("menu và hộp thoại trong block", async ({ page }) => {
    for (const [block, name, popup] of [
      ["chat-01", "New message", "[role=menu]"],
      ["chat-03", "Shortcuts", "[role=menu]"],
      ["data-table-01", "Edit Alisa Hester", "[role=dialog]"],
    ] as const) {
      await go(page, `/view/${block}`)
      await button(page, name).click()
      await leaveEarly(page, popup)
    }
  })
})
