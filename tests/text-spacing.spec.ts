import { expect, test, type Page } from "@playwright/test"

import {
  brokenWords,
  cutControls,
  cutText,
  doubleText,
  hiddenText,
  stickingOut,
  stuckParagraphs,
  TEXT_SPACING,
  touchScreen,
  unreadable,
} from "./cut-text"
import { ready } from "./hydrated"
import { eachPopup, POPUP_PAGES } from "./open-popups"
import { PAGES } from "./pages"

// WCAG 1.4.12 Text spacing: người đọc khó khăn (loạn đọc, mắt kém) tự giãn dòng, giãn chữ, giãn từ bằng tiện ích của trình duyệt.
// Chữ dài thêm khoảng một phần tư, dòng cao thêm: không chữ nào bị khung cắt mất, đè lên nhau, và nhãn phải rút gọn bằng dấu ba
// chấm thì rê chuột vào đọc được đủ. Trang block còn thử thêm chữ dài gấp đôi: người dùng block luôn thay chữ mẫu bằng chữ của mình.
// Mỗi bề ngang đo trang lúc chưa đổi gì trước, chỉ báo chỗ mới hỏng; riêng chữ, nút chìa ra ngoài ô chứa nó và hai đoạn văn
// dính liền thì lúc nào cũng báo.
const WIDTHS = [1280, 390]
// 1024: bản máy tính ở chỗ chật nhất, Figma chỉ vẽ từ 1280 trở lên.
const VIEW_WIDTHS = [1024, 768, 390]
const DOUBLE = "chữ gấp đôi"

// Cố ý, không phải mất chữ:
const EXCEPT = [
  "[data-slot=avatar]", // ảnh đại diện xếp chồng, chữ cái đầu của tên bị ảnh sau che
  "[data-slot=code-block]", // mã thu gọn mờ dần, nút Show more nằm trên phần mờ
  "[data-slot=list-swipe-actions]", // nút vuốt nằm dưới hàng, vuốt mới hiện
  "[data-slot=message-scroller-button]", // nút về cuối nổi trên khung chat, tin cuộn bên dưới
]
const EXCEPT_VIEW = [
  ...EXCEPT,
  "[aria-hidden=true]", // hình minh hoạ dựng bằng HTML: màn hình, điện thoại, bảng mẫu
  "[data-slot=testimonial-masonry]", // tường trích dẫn mờ dần ở đáy
]
// Rút gọn, có cách đọc đủ khác: tên trong thẻ tài khoản (menu của thẻ ghi đủ), giá trị trong ô bảng sửa được (bấm vào là thấy đủ).
const SHORT = "[data-slot=account-card], [data-slot=table-cell-value]"
// Badge là nhãn vài chữ, luôn một dòng: giãn chữ phải đủ, còn dài gấp đôi trong cột hẹp thì có dấu ba chấm.
const LABEL = "[data-slot=badge]"
// Thanh điều hướng ở đúng 1024 px: nhãn dài thêm nửa vẫn đủ chỗ, gấp đôi thì không.
const NAVBAR = "/view/navbar-"

async function settle(page: Page) {
  // Component đo chữ (Tabs, biểu đồ, thẻ gộp "+2") sắp lại sau khi khung đổi cỡ.
  await page.evaluate(
    () =>
      new Promise((done) =>
        requestAnimationFrame(() =>
          requestAnimationFrame(() => requestAnimationFrame(done))
        )
      )
  )
}

async function spread(page: Page) {
  const style = await page.addStyleTag({ content: TEXT_SPACING })
  await settle(page)
  return () => style.evaluate((el) => (el as Element).remove())
}

for (const path of PAGES) {
  const view = path.startsWith("/view/")
  const except = (view ? EXCEPT_VIEW : EXCEPT).join(", ")
  test(`chữ giãn ra, dài thêm không mất chữ nào: ${path}`, async ({
    page,
    browserName,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" })
    const widths = view ? VIEW_WIDTHS : WIDTHS
    await page.setViewportSize({ width: widths[0], height: 900 })
    await page.goto(path)
    await ready(page)
    // Khung chat chưa xếp chỗ cho hàng tin ở xa màn hình (content-visibility): bắt xếp hết thì mới đo được.
    await page.addStyleTag({
      content: "* { content-visibility: visible !important }",
    })
    await page.evaluate(() => document.fonts.ready)
    const measure = async (label = "") => [
      ...(await cutText(page)),
      ...(await hiddenText(page, except)),
      ...(await unreadable(page, "body", `${except}, ${SHORT}${label}`)).map(
        (t) => `${t} không đọc được đủ`
      ),
      ...(await page.evaluate(() => {
        const { scrollWidth, clientWidth } = document.documentElement
        const extra = scrollWidth - clientWidth
        return extra > 0 ? [`trang tràn ${extra} px`] : []
      })),
    ]
    // Cùng một chỗ có thể lệch vài px sau khi chữ giãn ra.
    const place = (error: string) => error.replace(/ -?\d+ px$/, "")
    const errors: string[] = []
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 })
      // Điện thoại không có chuột: chữ chỉ hiện khi trỏ vào thì ở đó hiện sẵn.
      if (width < 768 && browserName === "chromium") await touchScreen(page)
      const before = new Set((await measure()).map(place))
      for (const error of [
        ...(await stickingOut(page, except)),
        ...(await stuckParagraphs(page)),
      ])
        errors.push(`${width} px: ${error}`)
      const changes = {
        "giãn chữ": () => spread(page),
        ...(view &&
          !(width === 1024 && path.startsWith(NAVBAR)) && {
            [DOUBLE]: () => doubleText(page),
          }),
      }
      for (const [name, change] of Object.entries(changes)) {
        const back = await change()
        await settle(page)
        const double = name === DOUBLE
        for (const error of [
          ...(await measure(double ? `, ${LABEL}` : "")),
          ...(await stickingOut(page, except)),
          ...(double ? await brokenWords(page) : []),
        ])
          if (!before.has(place(error)))
            errors.push(`${width} px, ${name}: ${error}`)
        await back()
        await settle(page)
      }
    }
    expect(errors).toEqual([])
  })
}

for (const name of POPUP_PAGES) {
  test(`tự giãn chữ, khung nổi không mất chữ nào: ${name}`, async ({
    page,
  }) => {
    test.slow()
    await page.emulateMedia({ reducedMotion: "reduce" })
    await page.setViewportSize({ width: 1280, height: 900 })
    await eachPopup(
      page,
      name,
      async (popup, label) => {
        const bad = [
          ...(await cutText(page, "[data-scan]")),
          ...(await cutControls(popup)),
          ...(await unreadable(page, "[data-scan]")),
        ]
        expect(bad, label).toEqual([])
      },
      async () => {
        await spread(page)
      }
    )
  })
}
