import { expect, test, type Locator, type Page } from "@playwright/test"

import { background, token } from "./colors"
import { hydrated } from "./hydrated"
import { clickItem, settled } from "./settled"
import { takeNext } from "./taken-key"

// Thanh bên sidebar-01 đến 06 (Figma Sidebar 18273:24635), thẻ nổi bật sidebar-card-01 đến 13 (.Nav featured card 1157:90307) và bản
// thẻ nổi ở /review/sidebar-floating. Component Sidebar: sidebar.spec.ts, sidebar-rail.spec.ts.

const NAMES = [
  "sidebar-01",
  "sidebar-02",
  "sidebar-03",
  "sidebar-04",
  "sidebar-05",
  "sidebar-06",
] as const

async function open(page: Page, path: string, width = 1280, height = 1200) {
  await page.setViewportSize({ width, height })
  await page.goto(path.startsWith("/") ? path : `/view/${path}`)
  await hydrated(page)
}

const bar = (page: Page) =>
  page.getByRole("navigation", { name: "Main", exact: true })
/** Cột thứ hai của sidebar-02 và 05, mang tên của nhóm đang mở. */
const column = (page: Page, name: string) =>
  page.getByRole("navigation", { name, exact: true })
const title = (page: Page) => page.getByRole("heading", { level: 1 })
const current = (target: Locator) => target.locator("[aria-current=page]")

async function openDrawer(page: Page) {
  await page.getByRole("button", { name: "Open menu" }).click()
  const drawer = page.getByRole("dialog")
  await expect(drawer).toBeVisible()
  return drawer
}

type Box = { x: number; y: number; width: number; height: number }
const box = async (target: Locator) => (await target.boundingBox()) as Box
const bottom = ({ y, height }: Box) => y + height

test("sidebar: vị trí từng phần theo Figma ở 1280", async ({ page }) => {
  // Mở nhiều trang: máy bận thì 30 giây không đủ.
  test.slow()
  // Thanh bắt đầu ở x nào, rộng bao nhiêu; y của ô tìm và của mục đầu tiên. Ô tìm và các mục đều cao 36, xếp liền nhau; riêng thanh chỉ có icon cách nhau 2.
  const layout = {
    "sidebar-01": { x: 0, width: 280, search: 64, first: 120 },
    "sidebar-02": { x: 0, width: 280, search: 64, first: 120 },
    "sidebar-03": { x: 0, width: 280, search: 64, first: 120 },
    "sidebar-04": { x: 0, width: 280, search: 18, first: 92 },
    "sidebar-05": { x: 0, width: 68, search: 56, first: 112 },
    "sidebar-06": { x: 68, width: 280, search: 20, first: 76 },
  }
  for (const name of NAMES) {
    await open(page, name)
    const { x, width, search, first } = layout[name]
    expect(await box(bar(page)), name).toEqual({ x, y: 0, width, height: 1200 })
    const field = bar(page).getByRole("button", { name: "Search" })
    expect((await box(field)).y, name).toBe(search)
    const rows = bar(page).locator(
      "[data-slot=sidebar-content] li > :is(a, button)"
    )
    expect(await box(rows.first()), name).toMatchObject({
      x: x + 16,
      y: first,
      height: 36,
    })
    expect((await box(rows.nth(1))).y, name).toBe(
      first + (name === "sidebar-05" ? 38 : 36)
    )
    // Phần tử cuối của chân thanh cách đáy 20, ở cột icon là 16.
    const last = bar(page).locator("[data-slot=sidebar-footer] > :last-child")
    expect(bottom(await box(last)), name).toBe(
      name === "sidebar-05" ? 1184 : 1180
    )
  }

  await open(page, "sidebar-02")
  expect(await box(column(page, "Dashboard"))).toMatchObject({
    x: 280,
    width: 256,
  })
  await open(page, "sidebar-05")
  expect(await box(column(page, "Dashboard"))).toMatchObject({
    x: 68,
    width: 256,
  })
  await open(page, "sidebar-06")
  const rail = column(page, "Workspaces")
  expect(await box(rail)).toMatchObject({ x: 0, width: 68 })
  // Đúng giữa cột dù cột có viền 1 px ở một bên.
  expect(
    await box(rail.getByRole("button", { name: "Acme Corp" }))
  ).toMatchObject({ x: 14, width: 40 })
})

for (const name of ["sidebar-02", "sidebar-05"])
  test(`${name}: bấm một nhóm thì các trang của nó hiện ở cột thứ hai`, async ({
    page,
  }) => {
    await open(page, name)
    const group = (label: string) =>
      bar(page).getByRole("button", { name: label })
    // Trang đang mở nằm trong nhóm Dashboard nên cột của nhóm đó mở sẵn.
    await expect(group("Dashboard")).toHaveAttribute("aria-expanded", "true")
    await expect(group("Dashboard")).toHaveAttribute("aria-current", "true")
    await expect(current(column(page, "Dashboard"))).toHaveText("Overview")
    // Figma: cột cạnh thanh icon mở đầu bằng tên nhóm, cách đỉnh 24; cột cạnh thanh rộng thì mục đầu cách đỉnh 20.
    const slim = name === "sidebar-05"
    const first = column(page, "Dashboard")
      .locator(slim ? "[data-slot=sidebar-group-label]" : "a")
      .first()
    expect((await box(first)).y).toBe(slim ? 24 : 20)

    // Xem nhóm khác: cột đổi, còn mục sáng vẫn là nhóm chứa trang đang mở.
    await group("Projects").click()
    await expect(column(page, "Projects").getByRole("link")).toHaveText([
      "Healing UI",
      "Website",
      "Mobile app",
      "Archived",
    ])
    await expect(group("Projects")).toHaveAttribute("aria-expanded", "true")
    await expect(group("Projects")).not.toHaveAttribute("aria-current")
    await expect(group("Dashboard")).toHaveAttribute("aria-expanded", "false")
    await expect(group("Dashboard")).toHaveAttribute("aria-current", "true")
    await expect(title(page)).toHaveText("Overview")
    // Mở bằng chuột thì focus ở lại nút, chỉ bàn phím mới được đưa vào cột.
    await expect(group("Projects")).toBeFocused()
    // Chuột đi rồi nút của nhóm đang xem vẫn có nền, để biết cột bên cạnh là của nút nào.
    await page.mouse.move(900, 900)
    await expect(group("Projects")).toHaveCSS(
      "background-color",
      await token(page, "--color-bg-primary-hover")
    )

    // Bấm lại thì cột đóng, nội dung trang rộng ra.
    const before = await box(title(page))
    const id = await group("Projects").getAttribute("aria-controls")
    await group("Projects").click()
    await expect(column(page, "Projects")).toBeHidden()
    // Cột trượt vào mà vẫn còn các trang của nhóm, không trống giữa chừng.
    await expect(page.locator(`[id="${id}"] a`)).toHaveCount(4)
    await expect(group("Projects")).toHaveAttribute("aria-expanded", "false")
    await expect
      .poll(async () => before.x - (await box(title(page))).x)
      .toBe(256)

    // Vào một trang: cột ở lại và chỉ đúng trang đó.
    await group("Tasks").click()
    await column(page, "Tasks").getByRole("link", { name: "My tasks" }).click()
    await expect(title(page)).toHaveText("My tasks")
    await expect(current(column(page, "Tasks"))).toContainText("My tasks")
    await expect(group("Tasks")).toHaveAttribute("aria-current", "true")

    await page.keyboard.press("Control+b")
    await expect(column(page, "Tasks")).toBeHidden()
    await page.keyboard.press("Control+b")
    await expect(column(page, "Tasks")).toBeVisible()

    // Trang không thuộc nhóm nào thì không có cột; Back thì cột trở lại.
    await bar(page).getByRole("link", { name: "Settings" }).click()
    await expect(title(page)).toHaveText("Settings")
    await expect(column(page, "Tasks")).toBeHidden()
    await expect(bar(page).locator("[aria-expanded=true]")).toHaveCount(0)
    await page.goBack()
    await expect(column(page, "Tasks")).toBeVisible()
  })

test("sidebar-02, 05: mở cột bằng bàn phím thì vào thẳng cột, Esc hay Ctrl B về lại nút", async ({
  page,
}) => {
  for (const name of ["sidebar-02", "sidebar-05"]) {
    await open(page, name)
    const users = bar(page).getByRole("button", { name: "Users" })
    const links = column(page, "Users").getByRole("link")
    await users.focus()
    await page.keyboard.press("Enter")
    await expect(links.first()).toBeFocused()
    await page.keyboard.press("Tab")
    await expect(links.nth(1)).toBeFocused()
    await page.keyboard.press("Escape")
    await expect(users).toBeFocused()
    await expect(column(page, "Users")).toBeVisible()
    await page.keyboard.press("Space")
    await expect(column(page, "Users")).toBeHidden()
    await expect(users).toBeFocused()

    await page.keyboard.press("Enter")
    await expect(links.first()).toBeFocused()
    await page.keyboard.press("Control+b")
    await expect(column(page, "Users")).toBeHidden()
    await expect(users).toBeFocused()
  }
})

test("sidebar: tìm trang bằng nút trong thanh, bằng Ctrl K; mục của trang tìm được hiện ra trong thanh", async ({
  page,
}) => {
  // Mở nhiều trang: máy bận thì 30 giây không đủ.
  test.slow()
  for (const name of NAMES) {
    await open(page, name)
    const input = page.getByRole("combobox", { name: "Search pages" })
    const search = bar(page).getByRole("button", { name: "Search" })
    await search.click()
    await expect(input).toBeFocused()
    await page.keyboard.press("Escape")
    await expect(input).toHaveCount(0)
    await expect(search).toBeFocused()

    await page.keyboard.press("Control+k")
    await input.fill("no such page")
    await expect(page.getByText("No pages found.")).toBeVisible()
    // 03 và 04 có dữ liệu riêng, bốn thanh còn lại chung một bộ.
    const [query, found] = {
      "sidebar-03": ["shar", "Shared"],
      "sidebar-04": ["cal", "Calendar"],
    }[name as string] ?? ["team", "Teams"]
    await input.fill(query!)
    await expect(page.getByRole("option")).toHaveText([found!])
    await page.keyboard.press("Enter")
    await expect(input).toHaveCount(0)
    await expect(title(page)).toHaveText(found!)
    const here = current(page.getByRole("navigation"))
    await expect(here, name).toContainText(found!)
    await expect(here).toBeVisible()
  }
})

test("sidebar: bảng tìm mở đóng bằng Ctrl K, gõ tên nhóm ra các trang trong nhóm, không có liên kết ra ngoài", async ({
  page,
}) => {
  await open(page, "sidebar-01")
  const input = page.getByRole("combobox", { name: "Search pages" })
  const options = page.getByRole("option")
  const search = bar(page).getByRole("button", { name: "Search" })
  await expect(search).toHaveAttribute("aria-haspopup", "dialog")
  await expect(search).toHaveAttribute("aria-keyshortcuts", "Meta+K Control+K")

  // Ctrl Shift K, Ctrl Alt K là phím của trình duyệt, của ứng dụng khác; Ctrl K thì trình duyệt không được nhận nữa.
  await page.evaluate(() => {
    window.addEventListener("keydown", (event) => {
      if (event.key.toLowerCase() === "k")
        document.body.dataset.kept = String(event.defaultPrevented)
    })
  })
  for (const keys of ["Control+Shift+K", "Control+Alt+k", "k"]) {
    await page.keyboard.press(keys)
    await expect(page.locator("body"), keys).toHaveAttribute(
      "data-kept",
      "false"
    )
    await expect(input, keys).toHaveCount(0)
  }
  // Ô khác trong trang đã dùng Ctrl K (ô tìm riêng của một bảng) thì bảng tìm không mở; lần bấm sau mới mở.
  await takeNext(page, "k")
  await page.keyboard.press("Control+k")
  await page.keyboard.press("Control+k")
  await expect(input).toBeFocused()
  await expect(page.locator("body")).toHaveAttribute("data-kept", "true")

  await expect(options.filter({ hasText: "Support" })).toHaveCount(1)
  await expect(options.filter({ hasText: "Documentation" })).toHaveCount(0)
  await input.fill("tasks")
  await expect(options).toHaveText(["My tasks", "Assigned"])
  await page.keyboard.press("Control+k")
  await expect(input).toHaveCount(0)
})

test("sidebar: Skip link không đổi trang đang mở, nút Back của trình duyệt về lại trang trước", async ({
  page,
}) => {
  await open(page, "sidebar-01")
  await bar(page).getByRole("link", { name: "Settings" }).click()
  await expect(title(page)).toHaveText("Settings")
  // Skip link đổi địa chỉ thành #content, đó là chỗ trong trang chứ không phải trang khác.
  await page.getByRole("link", { name: "Skip to content" }).press("Enter")
  await expect(page).toHaveURL(/#content$/)
  await expect(title(page)).toHaveText("Settings")
  await expect(current(bar(page))).toHaveText("Settings")
  await page.goBack()
  await expect(page).toHaveURL(/#\/settings$/)
  await page.goBack()
  await expect(page).not.toHaveURL(/#/)
  await expect(title(page)).toHaveText("Overview")
  await expect(current(bar(page))).toHaveText("Overview")
})

test("sidebar: bấm chỗ nào trên thẻ tài khoản cũng mở menu, đổi tài khoản thì thẻ và ảnh cùng đổi", async ({
  page,
}) => {
  await open(page, "sidebar-01")
  const button = bar(page).getByRole("button", { name: "Account menu" })
  const menu = page.getByRole("menu")
  // Chỗ email, chỗ ảnh đại diện: nút phủ cả thẻ. Người bấm thì menu đã hiện trước khi nhả chuột (page.mouse.click nhấn, nhả cùng lúc).
  for (const [x, y] of [
    [120, 1160],
    [60, 1134],
  ] as const) {
    await page.mouse.move(x, y)
    await page.mouse.down()
    await expect(menu).toBeVisible()
    await page.mouse.up()
    await settled(menu)
    await expect(menu).toBeVisible()
    await page.keyboard.press("Escape")
    await expect(menu).toHaveCount(0)
    await expect(button).toBeFocused()
  }
  await page.keyboard.press("Enter")
  await expect(
    page.getByRole("menuitemradio", { name: /Olivia Rhye/ })
  ).toHaveAttribute("aria-checked", "true")
  // Menu mở ra bên phải thanh, đáy ngang đáy thẻ.
  const popup = await box(menu)
  expect(popup.x).toBeGreaterThanOrEqual(263)
  expect(bottom(popup)).toBeCloseTo(1180, 1)
  await clickItem(page.getByRole("menuitemradio", { name: /Sienna Hewitt/ }))
  await expect(menu).toHaveCount(0)
  await expect(bar(page)).toContainText("sienna@example.com")
  await expect(bar(page)).not.toContainText("Olivia")
  await expect(button).toBeFocused()

  await open(page, "sidebar-05")
  const avatar = bar(page)
    .getByRole("button", { name: "Account menu" })
    .locator("[data-slot=avatar-fallback]")
  await expect(avatar).toHaveText("OR")
  const card = column(page, "Dashboard").getByRole("button", {
    name: "Account menu",
  })
  await card.click()
  await clickItem(page.getByRole("menuitemradio", { name: /Sienna Hewitt/ }))
  await expect(avatar).toHaveText("SH")
  await expect(column(page, "Dashboard")).toContainText("Sienna Hewitt")
  // Focus về thẻ khi menu đóng xong: chờ nó rồi mới gõ phím.
  await expect(menu).toHaveCount(0)
  await expect(card).toBeFocused()
  // Esc trong menu mở từ cột chỉ đóng menu, không trả focus về nút của nhóm. Ctrl B trong menu không đóng cột: menu mất chỗ đứng, đóng menu
  // xong focus cũng mất theo.
  await page.keyboard.press("Enter")
  await expect(menu).toBeVisible()
  await page.keyboard.press("Control+b")
  await page.keyboard.press("Escape")
  await expect(menu).toHaveCount(0)
  await expect(card).toBeFocused()
  // Cột đang trượt vào vẫn còn thấy một lúc: đọc trạng thái ở nút, đổi ngay khi cột bị đóng.
  await expect(
    bar(page).getByRole("button", { name: "Dashboard" })
  ).toHaveAttribute("aria-expanded", "true")
  await expect(column(page, "Dashboard")).toBeVisible()
})

test("sidebar-06: đổi không gian làm việc thì về trang đầu; tên hiện ở tooltip, ngăn kéo có menu ghi tên", async ({
  page,
}) => {
  await open(page, "sidebar-06")
  const rail = column(page, "Workspaces")
  const nova = rail.getByRole("button", { name: "Nova Travel" })
  await bar(page).getByRole("link", { name: "Analytics" }).click()
  await expect(title(page)).toHaveText("Analytics")
  await nova.click()
  await expect(title(page)).toHaveText("Overview")
  await expect(rail.locator("[aria-current]")).toHaveCount(1)
  await expect(nova).toHaveAttribute("aria-current", "true")
  await rail.getByRole("button", { name: "Lotus Books" }).hover()
  await expect(
    page.locator("[data-slot=tooltip-content]", { hasText: "Lotus Books" })
  ).toBeVisible()

  await page.setViewportSize({ width: 393, height: 852 })
  const drawer = await openDrawer(page)
  const button = drawer.getByRole("button", { name: "Workspace:" })
  await expect(button).toContainText("Nova Travel")
  // Vùng chạm cao 44 mà ô tìm bên dưới vẫn đứng đúng chỗ như các thanh bên khác.
  expect((await box(button)).height).toBe(44)
  const search = drawer.getByRole("button", { name: "Search" })
  expect((await box(search)).y).toBe(60)
  await button.click()
  await clickItem(page.getByRole("menuitemradio", { name: "Lotus Books" }))
  await expect(page.getByRole("menu")).toHaveCount(0)
  await expect(drawer).toBeVisible()
  await expect(button).toContainText("Lotus Books")
})

test("sidebar-01: nhóm đang đóng mà chứa trang hiện tại thì cả nhóm sáng thay cho mục con", async ({
  page,
}) => {
  await open(page, "sidebar-01")
  const group = bar(page).getByRole("button", { name: "Dashboard" })
  const link = current(bar(page))
  await expect(link).toHaveText("Overview")
  await expect(group).not.toHaveAttribute("aria-current")
  await group.click()
  await expect(link).toHaveCount(0)
  await expect(group).toHaveAttribute("aria-current", "true")
  await page.mouse.move(900, 900)
  expect(await background(group)).toBe(
    await token(page, "--color-bg-secondary")
  )
  // Mở lại thì chỉ mục con sáng; nhóm không chứa trang hiện tại thì đóng cũng không sáng.
  await group.click()
  await expect(link).toHaveText("Overview")
  await expect(group).not.toHaveAttribute("aria-current")
  await expect(
    bar(page).getByRole("button", { name: "Tasks" })
  ).not.toHaveAttribute("aria-current")
})

test("sidebar-03, 04: nhóm mở sẵn trên máy tính, đóng trong ngăn kéo; mỗi nhóm có tên là một danh sách có tên", async ({
  page,
}) => {
  await open(page, "sidebar-03")
  await expect(
    bar(page).getByRole("button", { name: "Folders" })
  ).toHaveAttribute("aria-expanded", "true")
  await expect(
    bar(page).getByRole("link", { name: "All files 18 files" })
  ).toBeVisible()
  await expect(bar(page).getByRole("separator")).toHaveCount(2)
  await open(page, "sidebar-03", 393, 852)
  await expect(
    (await openDrawer(page)).getByRole("button", { name: "Folders" })
  ).toHaveAttribute("aria-expanded", "false")

  await open(page, "sidebar-04")
  for (const [name, rows] of [
    ["General", 4],
    ["Workspace", 3],
    ["Members", 4],
  ] as const)
    await expect(
      bar(page).getByRole("list", { name }).getByRole("listitem")
    ).toHaveCount(rows)
})

test("sidebar trên điện thoại: nút X đúng chỗ nút mở, thẻ nổi bật cuộn theo danh sách, chọn trang thì ngăn kéo đóng", async ({
  page,
}) => {
  // Mở nhiều trang: máy bận thì 30 giây không đủ.
  test.slow()
  for (const name of NAMES) {
    await open(page, name, 393, 852)
    await expect(bar(page)).toHaveCount(0)
    const menu = await box(page.getByRole("button", { name: "Open menu" }))
    const drawer = await openDrawer(page)
    await expect(async () => {
      const close = drawer.getByRole("button", { name: "Close menu" })
      expect(await box(close)).toEqual(menu)
    }).toPass()

    // Chân ngăn kéo chỉ có liên kết và thẻ tài khoản, chỗ còn lại là của danh sách.
    const card = drawer.locator("[role=group]")
    if (await card.count())
      await expect(
        drawer.locator("[data-slot=sidebar-content] [role=group]")
      ).toHaveCount(1)
    await expect(
      drawer.locator("[data-slot=sidebar-footer] [role=group]")
    ).toHaveCount(0)

    const link = drawer
      .locator("[data-slot=sidebar-footer], [data-slot=sidebar-content]")
      .getByRole("link", { name: /^(Settings|Projects)/ })
    const wanted = (await link.first().textContent())!
    await link.first().click()
    await expect(drawer).toHaveCount(0)
    await expect(title(page)).toHaveText(wanted)
    await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused()
  }
})

test("sidebar trên điện thoại: thanh hai cột mở nhóm ngay trong ngăn kéo, trang nào cũng tới được", async ({
  page,
}) => {
  for (const name of ["sidebar-02", "sidebar-05"]) {
    await open(page, name, 393, 852)
    const drawer = await openDrawer(page)
    const group = drawer.getByRole("button", { name: "Projects" })
    const link = drawer.getByRole("link", { name: "Website" })
    await expect(link, name).toHaveCount(0)
    await group.click()
    await expect(group, name).toHaveAttribute("aria-expanded", "true")
    await expect(link, name).toBeVisible()
    // Các trang con nằm ngay dưới nút của nhóm.
    expect((await box(link)).y, name).toBeGreaterThan((await box(group)).y)
    await link.click()
    await expect(drawer, name).toHaveCount(0)
    await expect(title(page), name).toHaveText("Website")
  }
})

test("sidebar trên điện thoại: menu tài khoản mở lên trên thẻ, rộng bằng thẻ", async ({
  page,
}) => {
  await open(page, "sidebar-01", 393, 852)
  const drawer = await openDrawer(page)
  const button = drawer.getByRole("button", { name: "Account menu" })
  await button.click()
  const menu = page.getByRole("menu")
  await expect(menu).toBeVisible()
  const card = drawer.locator("[data-slot=sidebar-footer] > :last-child")
  await expect(async () => {
    const [popup, below] = [await box(menu), await box(card)]
    expect(popup).toMatchObject({ x: below.x, width: below.width })
    expect(bottom(popup)).toBe(below.y - 8)
  }).toPass()
  await clickItem(page.getByRole("menuitemradio", { name: /Sienna Hewitt/ }))
  await expect(menu).toHaveCount(0)
  await expect(drawer).toBeVisible()
  await expect(card).toContainText("sienna@example.com")
})

test("sidebar trên điện thoại: bảng tìm mở từ ngăn kéo thay chỗ ngăn kéo", async ({
  page,
}) => {
  await open(page, "sidebar-01", 393, 852)
  const drawer = await openDrawer(page)
  await drawer.getByRole("button", { name: "Search" }).click()
  const search = page.getByRole("dialog", { name: "Search" })
  await expect(search).toBeVisible()
  await expect(page.getByRole("dialog")).toHaveCount(1)
  await page.getByRole("combobox", { name: "Search pages" }).fill("invites")
  await page.keyboard.press("Enter")
  await expect(search).toHaveCount(0)
  await expect(title(page)).toHaveText("Invites")
})

test("sidebar: không tràn ngang ở 320 đến 1280, thanh hai cột là ngăn kéo tới 1023", async ({
  page,
}) => {
  test.slow()
  for (const name of NAMES)
    for (const width of [320, 768, 1023, 1024, 1280]) {
      await open(page, name, width, 700)
      const over = await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth
      )
      expect(over, `${name} ở ${width}`).toBe(0)
      const drawerBelow = name === "sidebar-02" ? 1024 : 768
      await expect(bar(page), `${name} ở ${width}`).toHaveCount(
        width < drawerBelow ? 0 : 1
      )
    }
})

test("sidebar bản thẻ nổi: thẻ cách mép 4, cột thứ hai nằm trên nền xám mà trang đang mở vẫn thấy được", async ({
  page,
}) => {
  // Mở nhiều trang: máy bận thì 30 giây không đủ.
  test.slow()
  // Trang xem nằm dưới đầu trang của website, cao 57.
  const top = 57
  for (const [type, x, width] of [
    ["simple", 4, 276],
    ["dual-tier", 4, 276],
    ["dividers", 4, 276],
    ["subheadings", 4, 276],
    ["slim", 4, 64],
    ["workspace", 76, 276],
  ] as const) {
    await open(page, `/review/sidebar-floating/${type}`)
    expect(await box(bar(page)), type).toMatchObject({ x, y: top + 4, width })
    await expect(bar(page), type).toHaveCSS("border-radius", "12px")
    expect(await background(bar(page)), type).toBe(
      await token(page, "--color-bg-primary")
    )
  }
  for (const type of ["dual-tier", "slim"]) {
    await open(page, `/review/sidebar-floating/${type}`)
    const row = current(column(page, "Dashboard"))
    await expect(row).toHaveText("Overview")
    const page_ = await token(page, "--color-bg-secondary")
    expect(await background(row), type).not.toBe(page_)
    expect(await background(row), type).not.toBe("rgba(0, 0, 0, 0)")
    // Cột không phải là thẻ: không nền riêng, phần đầu thấp thêm 4 cho ngang với phần đầu của thẻ.
    const second = column(page, "Dashboard")
    expect(await background(second), type).toBe("rgba(0, 0, 0, 0)")
    await expect(second, type).toHaveCSS("padding-top", "4px")
  }
})

test("sidebar-card: 13 thẻ cao đúng như Figma, nút X 36 cách hai mép 4, đóng được", async ({
  page,
}) => {
  test.slow()
  // 0: thẻ luôn hiện, không có nút X.
  const cards: [height: number, close: number][] = [
    [156, 36],
    [269.5, 36],
    [208, 36],
    [204, 36],
    [172, 36],
    [200, 36],
    [244, 0],
    [200, 36],
    [160, 36],
    [172, 36],
    [176, 36],
    [124, 0],
    [276, 36],
  ]
  for (const [i, [height, close]] of cards.entries()) {
    const name = `sidebar-card-${String(i + 1).padStart(2, "0")}`
    await open(page, name, 1280, 700)
    const card = page.locator("[role=group][aria-labelledby]").first()
    const frame = await box(card)
    expect(frame, name).toMatchObject({ width: 248, height })
    await expect(card, name).toHaveAccessibleName(/\w+/)
    const button = card.locator("[data-slot=close-button]")
    await expect(button, name).toHaveCount(close ? 1 : 0)
    if (!close) continue
    expect(await box(button), name).toEqual({
      x: frame.x + 248 - 4 - close,
      y: frame.y + 4,
      width: close,
      height: close,
    })
    await button.click()
    await expect(card, name).toHaveCount(0)
  }
})

test("sidebar-card-13: mã QR luôn đen trên trắng, có mép 4 ô, nút dưới mở cùng địa chỉ", async ({
  page,
}) => {
  await page.addInitScript(() => localStorage.setItem("theme", "dark"))
  await open(page, "sidebar-card-13", 1280, 700)
  await expect(page.locator("html")).toHaveClass(/dark/)
  const code = page.getByRole("img", { name: /^QR code for/ })
  await expect(code).toHaveCSS("background-color", "rgb(255, 255, 255)")
  await expect(code).toHaveCSS("color", "rgb(0, 0, 0)")
  const [x, y, width, height] = (await code.getAttribute("viewBox"))!
    .split(" ")
    .map(Number)
  const drawn = await code.locator("path").evaluate((path) => {
    const { x, y, width } = (path as SVGPathElement).getBBox()
    return { x, y, width }
  })
  expect(drawn).toMatchObject({ x: 0, y: 0.5 })
  expect([x, y]).toEqual([-4, -4])
  expect([width, height]).toEqual([drawn.width + 8, drawn.width + 8])
  const address = (await code.getAttribute("aria-label"))!.split(" ").pop()
  await expect(
    page.getByRole("link", { name: "Open the download page" })
  ).toHaveAttribute("href", address!)
})
