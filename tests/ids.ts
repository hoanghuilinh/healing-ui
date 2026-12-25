import type { Page } from "@playwright/test"

/**
 * Id lỗi trên trang: hai phần tử cùng id, thuộc tính trỏ tới id không có (nhãn, câu gợi ý không ai đọc được), hơn một thẻ main.
 * Nhãn của Field chỉ có id sau khi hydrate, nên gọi trong expect.poll.
 *
 * Id lặp trong SVG mà không nơi nào trỏ tới thì bỏ qua: gói icon xuất kèm id của lớp vẽ, dùng một icon hai lần là lặp. Có nơi trỏ
 * tới (clip-path, gradient) thì vẫn báo, vì bản đầu bị ẩn đi là các bản sau mất hình.
 */
export function idProblems(page: Page) {
  return page.evaluate(() => {
    const problems = new Set<string>()
    const tag = (el: Element) =>
      `<${el.tagName.toLowerCase()} ${el.getAttribute("data-slot") ?? el.getAttribute("role") ?? ""}>`

    const first = new Map<string, Element>()
    for (const el of document.querySelectorAll("[id]")) {
      const twin = first.get(el.id)
      if (!twin) first.set(el.id, el)
      else if (
        !el.closest("svg") ||
        document.documentElement.innerHTML.includes(`#${el.id}`)
      )
        problems.add(`id "${el.id}" lặp: ${tag(twin)} và ${tag(el)}`)
    }

    const references = [
      "for",
      "form",
      "headers",
      "list",
      "aria-activedescendant",
      "aria-controls",
      "aria-describedby",
      "aria-details",
      "aria-errormessage",
      "aria-flowto",
      "aria-labelledby",
      "aria-owns",
    ]
    for (const name of references)
      for (const el of document.querySelectorAll(`[${name}]`))
        for (const id of el.getAttribute(name)!.split(/\s+/).filter(Boolean))
          if (!first.has(id))
            problems.add(`${name}="${id}" không trỏ tới đâu: ${tag(el)}`)

    const mains = document.querySelectorAll("main, [role=main]").length
    if (mains > 1) problems.add(`${mains} thẻ main`)
    return [...problems]
  })
}
