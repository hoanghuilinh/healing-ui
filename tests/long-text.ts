import type { Page } from "@playwright/test"

/**
 * Tìm lỗi của chữ dài hơn khung: lòi ra ngoài, bị cắt mà không có dấu ba chấm, đè lên chữ khác, bị bóp thành một cột chữ.
 * Chạy trong trang (Playwright gửi nguyên hàm sang trình duyệt) nên không dùng được gì ở ngoài hàm.
 */
export function measureLongText(frame: Element): string[] {
  const bad: string[] = []
  const f = frame.getBoundingClientRect()
  type Line = { l: number; r: number; t: number; b: number }
  type Words = { el: Element; text: string; lines: Line[] }
  const texts: Words[] = []
  const scrolled: Words[] = []

  const short = (s: string) => `"${s.trim().slice(0, 18)}"`
  const shown = (el: Element) =>
    el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) &&
    !el.closest(".sr-only")
  const clear = (color: string) => /rgba\(.*, 0\)|transparent/.test(color)
  /** Khung cuộn dọc cũng có overflow-x là auto, nên chỉ tính khung đang thật sự rộng hơn chỗ hiện. */
  const sideways = (el: Element) =>
    /auto|scroll/.test(getComputedStyle(el).overflowX) &&
    el.scrollWidth > el.clientWidth + 1
  const scroller = (el: Element) => {
    for (let a = el.parentElement; a && a !== frame; a = a.parentElement)
      if (sideways(a)) return a
    return null
  }
  /** Khung cha gần nhất, kể cả chính khung đang đo. */
  function* boxes(el: Element) {
    for (
      let a: Element | null = el;
      a && a !== frame.parentElement;
      a = a.parentElement
    )
      yield a
  }
  const clip = (q: DOMRect, box: Line): Line => ({
    l: Math.max(q.left, box.l),
    r: Math.min(q.right, box.r),
    t: Math.max(q.top, box.t),
    b: Math.min(q.bottom, box.b),
  })
  const real = (a: Line) => a.r - a.l > 1 && a.b - a.t > 1
  const cross = (a: Line, b: Line) => [
    Math.min(a.r, b.r) - Math.max(a.l, b.l),
    Math.min(a.b, b.b) - Math.max(a.t, b.t),
  ]

  /** Chữ nằm trong khung có dấu ba chấm: phần dài hơn khung đã được cắt gọn. Chính khung đó vẫn bị đo. */
  const shortened = (el: Element) => {
    let box = el
    while (getComputedStyle(box).display === "inline" && box.parentElement)
      box = box.parentElement
    const s = getComputedStyle(box)
    return (
      box !== el && s.textOverflow === "ellipsis" && s.overflowX !== "visible"
    )
  }

  // Phần tử lòi khỏi khung. Điểm, ô của biểu đồ ([data-mark]) nằm trên mép vùng vẽ: nửa hình ở ngoài là đúng.
  let out = 1
  let who = ""
  for (const el of frame.querySelectorAll("*")) {
    if (
      (el instanceof SVGElement && el.tagName !== "svg") ||
      el.matches("[data-mark]")
    )
      continue
    const r = el.getBoundingClientRect()
    const past = Math.max(r.right - f.right, f.left - r.left)
    if (
      past <= out ||
      r.width < 2 ||
      r.height < 2 ||
      !shown(el) ||
      scroller(el) ||
      shortened(el)
    )
      continue
    out = past
    who = (el as HTMLElement).dataset.slot ?? el.tagName.toLowerCase()
  }
  if (who) bad.push(`${who} lòi ${Math.round(out)} px`)

  // Vùng vốn cuộn ngang. Vùng khác mà cuộn ngang được là do chữ dài đẩy ra (danh sách cuộn dọc cũng có overflow-x là auto).
  const wide =
    "[data-slot=tabs-list], [data-slot=table-scroll], [data-slot=gantt-chart], [data-slot=resource-schedule], pre, div:not([data-slot])[tabindex='0']"
  for (const el of [frame, ...frame.querySelectorAll<HTMLElement>("*")])
    if (sideways(el) && !el.matches(wide) && shown(el))
      bad.push(
        `${(el as HTMLElement).dataset.slot ?? el.tagName.toLowerCase()} phải cuộn ngang`
      )

  // Chữ vẽ bằng ::before (Wheel picker) không có nút chữ nào trong trang: hộp chữ phải vừa phần tử.
  for (const el of frame.querySelectorAll<HTMLElement>("*")) {
    const s = getComputedStyle(el, "::before")
    if (/^(none|normal|"")$/.test(s.content) || !shown(el)) continue
    if (parseFloat(s.width) > el.clientWidth + 1)
      bad.push(`chữ ::before lòi ${short(el.dataset.label ?? s.content)}`)
  }

  // Ô nhập phải còn chỗ để gõ. Không tính ô mã từng ký tự, ô ẩn chỉ để gửi form.
  for (const el of frame.querySelectorAll<HTMLInputElement>(
    "input:not([aria-hidden=true], [tabindex='-1'], [maxlength='1']), textarea:not([aria-hidden=true])"
  )) {
    const s = getComputedStyle(el)
    const text = /^(text|email|search|tel|url|number|password|textarea)$/
    if (!shown(el) || !text.test(el.type)) continue
    const room =
      el.getBoundingClientRect().width -
      parseFloat(s.paddingLeft) -
      parseFloat(s.paddingRight)
    if (room < 32) bad.push(`ô nhập còn ${Math.round(room)} px`)
  }

  const walker = document.createTreeWalker(frame, NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) {
    const node = walker.currentNode as Text
    const el = node.parentElement
    const text = node.data.trim()
    if (!text || !el || !shown(el) || el.closest("svg, script, style")) continue
    const range = document.createRange()
    range.selectNodeContents(node)
    const all = [...range.getClientRects()]
    const area = sideways(el) ? el : scroller(el)
    if (area) {
      const q = area.getBoundingClientRect()
      const box = { l: q.left, r: q.right, t: q.top, b: q.bottom }
      scrolled.push({
        el,
        text,
        lines: all.map((a) => clip(a, box)).filter(real),
      })
      continue
    }
    const style = getComputedStyle(el)
    // Chữ chỉ dành cho trình đọc màn hình: khung 1 px, đứng ngoài dòng chảy. Khung còn 0 px vì hết chỗ thì vẫn là lỗi.
    const own = el.getBoundingClientRect()
    if (
      (own.width <= 2 || own.height <= 2) &&
      /absolute|fixed/.test(style.position)
    )
      continue
    const r = range.getBoundingClientRect()
    if (r.width < 1) continue

    // Phần chữ còn thấy sau mọi khung cắt.
    const box = { l: r.left, r: r.right, t: r.top, b: r.bottom }
    let shortened = false
    let clamped = false
    // Vùng cuộn dọc: chữ khuất vì chưa cuộn tới là bình thường, khung bên ngoài vùng cuộn không còn cắt chữ nữa.
    let view: DOMRect | null = null
    for (const a of boxes(el)) {
      const s = getComputedStyle(a)
      const q = a.getBoundingClientRect()
      const lines = Number(s.webkitLineClamp) > 0
      clamped ||= lines
      if (s.overflowX !== "visible") {
        const cut = Math.max(box.r - q.right, q.left - box.l)
        // text-overflow không có tác dụng với chữ nằm thẳng trong khung flex, grid.
        const dots =
          s.textOverflow === "ellipsis" && !/flex|grid/.test(s.display)
        if (cut > 2 && !/auto|scroll/.test(s.overflowX) && !dots && !lines)
          bad.push(`cắt ${short(text)}`)
        if (cut > 2) shortened = true
        box.l = Math.max(box.l, q.left)
        box.r = Math.min(box.r, q.right)
      }
      if (
        /auto|scroll/.test(s.overflowY) &&
        a.scrollHeight > a.clientHeight + 1
      )
        view ??= q
      else if (!view && !/visible|auto|scroll/.test(s.overflowY)) {
        box.t = Math.max(box.t, q.top)
        box.b = Math.min(box.b, q.bottom)
      }
    }
    const width = box.r - box.l
    const past = Math.max(box.r - f.right, f.left - box.l)
    if (past > 1.5) bad.push(`chữ lòi ${Math.round(past)} px ${short(text)}`)
    if (width < 1 || box.b - box.t < 1) {
      bad.push(`mất hẳn ${short(text)}`)
      continue
    }
    // Chữ dọc theo trục biểu đồ: dấu ba chấm nằm theo chiều dọc.
    if (style.writingMode !== "horizontal-tb") {
      if (r.height > box.b - box.t + 2 && style.textOverflow !== "ellipsis")
        bad.push(`cắt chữ dọc ${short(text)}`)
      continue
    }

    const control = el.closest(
      "button, a, [role=tab], [role=radio], [data-slot*=badge], [data-slot*=trigger]"
    )
    if (
      control &&
      control !== frame &&
      getComputedStyle(control).display !== "inline"
    ) {
      const q = control.getBoundingClientRect()
      if (Math.max(box.b - q.bottom, q.top - box.t) > 1)
        bad.push(`cao hơn khung nút ${short(text)}`)
    }
    const seen = (q: DOMRect) =>
      Math.min(q.bottom, box.b) - Math.max(q.top, box.t)
    if (all.some((q) => q.width > 1 && seen(q) > 1 && seen(q) < q.height * 0.8))
      bad.push(`xén ngang ${short(text)}`)
    if (!clamped && all.some((q) => q.width > 1 && seen(q) <= 1))
      bad.push(`mất dòng ${short(text)}`)

    const port = view as DOMRect | null
    const lines = all
      .map((q) => clip(q, box))
      .map((q) =>
        port
          ? {
              ...q,
              t: Math.max(q.t, port.top),
              b: Math.min(q.b, port.bottom),
            }
          : q
      )
      .filter(real)
    const rows = new Set(lines.map((q) => Math.round(q.t))).size
    if (shortened && text.length <= 12)
      bad.push(`nhãn ngắn bị cắt ${short(text)}`)
    if (width < 14 && r.width > 20)
      bad.push(`còn ${Math.round(width)} px cho ${short(text)}`)
    if (rows > 2 && width < parseFloat(style.fontSize) * 4)
      bad.push(`bóp còn ${Math.round(width)} px ${short(text)}`)
    // Từ ngắn, vừa khung mà bị bẻ giữa chừng.
    for (const m of node.data.matchAll(/\S{1,12}(?!\S)/g)) {
      if (m.index && /\S/.test(node.data[m.index - 1])) continue
      const word = document.createRange()
      word.setStart(node, m.index)
      word.setEnd(node, m.index + m[0].length)
      const tops = [...word.getClientRects()]
        .filter((q) => q.width > 0.5)
        .map((q) => Math.round(q.top))
      if (new Set(tops).size > 1) {
        bad.push(`bẻ từ "${m[0]}"`)
        break
      }
    }
    texts.push({ el, text, lines })
  }

  texts.forEach((a, i) => {
    for (const b of texts.slice(i + 1))
      for (const x of a.lines)
        for (const y of b.lines) {
          const [w, h] = cross(x, y)
          if (w > 3 && h > 5)
            bad.push(`${short(a.text)} đè lên ${short(b.text)}`)
        }
  })

  // Dấu ba chấm của line-clamp canh giữa có thể lấn ra ngoài khung và mất chấm cuối.
  for (const el of frame.querySelectorAll("*")) {
    const s = getComputedStyle(el)
    if (
      !(Number(s.webkitLineClamp) > 0) ||
      !shown(el) ||
      el.scrollHeight <= el.clientHeight + 1
    )
      continue
    if (el.scrollWidth - el.clientWidth > parseFloat(s.paddingRight) + 0.5)
      bad.push(`dấu ba chấm bị cắt ${short(el.textContent)}`)
  }

  // Chữ giữa vòng tròn (Donut, Activity gauge) chạm vào nét vòng.
  for (const center of frame.querySelectorAll("[data-slot=chart-center]")) {
    const ring = [
      ...center.parentElement!.querySelectorAll<SVGGeometryElement>(
        "svg path, svg circle"
      ),
    ].filter(shown)
    for (const w of texts.filter((t) => center.contains(t.el)))
      for (const a of w.lines)
        for (const [x, y] of [
          [a.l, a.t + 3],
          [a.r, a.t + 3],
          [a.l, a.b - 3],
          [a.r, a.b - 3],
        ])
          for (const g of ring) {
            const s = getComputedStyle(g)
            const at = new DOMPoint(x, y).matrixTransform(
              g.getScreenCTM()!.inverse()
            )
            if (
              (s.fill !== "none" && g.isPointInFill(at)) ||
              (s.stroke !== "none" && g.isPointInStroke(at))
            )
              bad.push(`chữ đè vòng ${short(w.text)}`)
          }
  }

  // Icon (nút nổi, dấu đóng) đè lên chữ mà không có nền che.
  for (const svg of frame.querySelectorAll("svg")) {
    const q = svg.getBoundingClientRect()
    if (!shown(svg) || (q.width > 40 && q.height > 40)) continue
    for (const w of [...texts, ...scrolled]) {
      if (svg.contains(w.el)) continue
      const over = w.lines.some((a) => {
        const [x, y] = cross(a, {
          l: q.left,
          r: q.right,
          t: q.top,
          b: q.bottom,
        })
        return x > 3 && y > 5
      })
      if (!over) continue
      let solid = false
      for (
        let a: Element | null = svg;
        a && !a.contains(w.el);
        a = a.parentElement
      )
        solid ||= !clear(getComputedStyle(a).backgroundColor)
      for (
        let a: Element | null = w.el;
        a && !a.contains(svg);
        a = a.parentElement
      )
        solid ||= !clear(getComputedStyle(a).backgroundColor)
      if (!solid) bad.push(`icon đè lên ${short(w.text)}`)
    }
  }

  // Chữ vẽ trong SVG (nhãn trục, nhãn dữ liệu).
  const marks: { el: SVGTextElement; text: string; q: DOMRect }[] = []
  for (const el of frame.querySelectorAll<SVGTextElement>("svg text")) {
    const svg = el.ownerSVGElement!
    const text = el.textContent.trim()
    const q = el.getBoundingClientRect()
    if (!text || q.width < 1 || !shown(el) || scroller(svg)) continue
    const s = svg.getBoundingClientRect()
    if (Math.max(q.right - f.right, f.left - q.left) > 1.5)
      bad.push(`chữ svg lòi ${short(text)}`)
    const cut = Math.max(
      q.right - s.right,
      s.left - q.left,
      q.bottom - s.bottom,
      s.top - q.top
    )
    if (cut > 1.5 && getComputedStyle(svg).overflow !== "visible")
      bad.push(`chữ svg bị cắt ${short(text)}`)
    marks.push({ el, text, q })
  }
  marks.forEach((a, i) => {
    if (getComputedStyle(a.el).rotate !== "none") return
    for (const b of marks.slice(i + 1)) {
      if (a.el.contains(b.el) || b.el.contains(a.el)) continue
      const x = Math.min(a.q.right, b.q.right) - Math.max(a.q.left, b.q.left)
      const y = Math.min(a.q.bottom, b.q.bottom) - Math.max(a.q.top, b.q.top)
      if (x > 3 && y > 5)
        bad.push(`chữ svg ${short(a.text)} đè lên ${short(b.text)}`)
    }
  })
  return [...new Set(bad)]
}

/** Đo mọi ô mẫu ([data-case] có [data-frame] bên trong) của trang /review/long-text. Trả về số ô và các lỗi "tên ô: lỗi". */
export async function measureCases(page: Page) {
  await page.addScriptTag({
    content: `window.measureLongText = ${measureLongText.toString()}`,
  })
  return page.evaluate(() => {
    const measure = (
      window as unknown as { measureLongText: (el: Element) => string[] }
    ).measureLongText
    const cases = [...document.querySelectorAll<HTMLElement>("[data-case]")]
    return {
      count: cases.length,
      errors: cases.flatMap((c) =>
        measure(c.querySelector("[data-frame]")!).map(
          (e) => `${c.dataset.case}: ${e}`
        )
      ),
    }
  })
}
