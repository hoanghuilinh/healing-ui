import { expect, test, type Page } from "@playwright/test"

// Bấm nút bằng bàn phím mà nút bị khoá hay biến mất thì trình duyệt bỏ focus: người dùng bàn phím mất chỗ đang đứng, trình đọc
// màn hình về đầu trang. Nền chung của các nút (useKeepFocus trong lib/tab-stops) giữ focus lại hoặc đưa sang điểm dừng gần nhất.

async function open(page: Page) {
  await page.goto("/review/keep-focus")
  await page.waitForLoadState("networkidle")
}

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
  await button(page, name).focus()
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
    ]
    const count = page.locator("#lock output")
    for (const [i, { el, stays }] of controls.entries()) {
      await el.focus()
      await page.keyboard.press("Enter")
      await expect(count).toHaveText(String(i + 1))
      await expect(el).toHaveAttribute("aria-disabled", "true")
      await expect(el).toBeFocused()
      // Khoá rồi thì bấm nữa cũng không chạy.
      await page.keyboard.press("Enter")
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
      await next.focus()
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
    await open(page)
    await press(page, "Refresh soon")
    await page.keyboard.press("Tab")
    await page.keyboard.press("Tab")
    await expect(button(page, "Open two")).toBeFocused()
    await expect(button(page, "Open one")).toHaveCount(0)
    await expect(button(page, "Open two")).toBeDisabled()
    await expect(button(page, "Open two")).toBeFocused()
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
    await button(page, "Remove one from files").focus()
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
    await press(page, "Load more")
    await expect(page.getByRole("link", { name: "Post 3" })).toBeFocused()
    await press(page, "Continue")
    await expect(page.getByLabel("Answer 2")).toBeFocused()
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
      await pick("two").focus()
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
    await page.getByRole("link", { name: "Open report" }).focus()
    await page.keyboard.press("Enter")
    await expect(button(page, "Create report")).toBeFocused()
    await button(page, "Read ref").click()
    await expect(seen).toHaveText("BUTTON true")
  })

  test("ref của nơi dùng: hàm mới ở mỗi lần vẽ, hàm thường, hàm trả về hàm dọn", async ({
    page,
  }) => {
    await open(page)
    const seen = page.locator("#refs output")
    await button(page, "Count refs").click()
    await expect(seen).toHaveText("1 1 1")
    await press(page, "Remove slowly")
    await expect(button(page, "Removing")).toBeFocused()
    await expect(button(page, "Removing")).toHaveCount(0)
    await expect(button(page, "Count refs")).toBeFocused()
    await page.keyboard.press("Enter")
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
})

test.describe("những lúc không được chuyển focus", () => {
  test("nơi dùng tự chuyển focus thì giữ chỗ nơi dùng chọn", async ({
    page,
  }) => {
    await open(page)
    await press(page, "Remove two from own")
    await expect(button(page, "Remove two from own")).toHaveCount(0)
    await expect(page.getByLabel("Add a file")).toBeFocused()
  })

  test("gỡ bằng chuột", async ({ page }) => {
    await open(page)
    await button(page, "Remove two from files").click()
    await expect(button(page, "Remove two from files")).toHaveCount(0)
    expect(await focused(page)).toBe("")
  })

  test("dòng tự mất vì dữ liệu tải lại, người dùng chỉ đang đứng ở đó", async ({
    page,
  }) => {
    await open(page)
    await press(page, "Refresh soon")
    await page.keyboard.press("Tab")
    await expect(button(page, "Open one")).toBeFocused()
    await expect(button(page, "Open one")).toHaveCount(0)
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
