// Luật tô màu, đặt cỡ icon của một component chỉ áp cho icon của chính nó (docs/ui-rules.md B31). "[&_svg]:size-5" đặt ở nơi nhận nội
// dung tuỳ ý (tab, mục menu, ô nhập…) thì phóng to và đổi màu cả icon của Badge, Kbd, Checkbox, nút nằm bên trong. Cách viết đúng:
//   [&_:where(svg:not(&_[data-slot]:not([data-slot=<phần riêng>],[data-slot=spinner],&)_svg))]:size-5
//   [&_:where(svg:not([class*='text-'],&_[data-slot]:not([data-slot=spinner],&)_svg))]:text-fg-quaternary
import { readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { type Check, splitVariants } from "./common.ts"

const UI = "registry/healing/ui"

/** Chỗ chỉ chứa đúng icon của nó (ô icon, nút chỉ có icon, dấu tích): số luật được viết thẳng lên svg. Đã xem từng chỗ 30/12/2026. */
const ONLY_ITS_ICON: Record<string, [number, string]> = {
  alert: [4, "ô icon, nút X"],
  attachment: [2, "ô icon, nút gỡ"],
  "audio-player": [1, "nút phát"],
  "avatar-group": [3, "nút thêm người"],
  avatar: [1, "dấu trạng thái"],
  badge: [2, "ô icon, nút gỡ"],
  "bar-list": [1, "ô icon"],
  breadcrumb: [1, "nút ba chấm"],
  bubble: [2, "nút cảm xúc"],
  "button-utility": [1, "nút chỉ có icon"],
  carousel: [2, "nút trước, sau"],
  "chart-base": [1, "ô icon của tooltip"],
  "chart-card": [1, "ô icon"],
  checkbox: [3, "dấu tích"],
  chip: [1, "nút xoá"],
  "close-button": [9, "nút X"],
  "color-picker": [1, "nút hút màu"],
  combobox: [6, "mũi tên, nút gỡ của chip"],
  "featured-icon": [12, "icon là cả component"],
  "file-upload": [5, "ô icon, nút"],
  "input-group": [2, "nút chỉ có icon trong ô"],
  kbd: [2, "phím"],
  list: [1, "nút lộ ra khi vuốt"],
  marker: [1, "ô icon"],
  message: [5, "ô icon, nút chỉ có icon"],
  metric: [1, "ô icon của xu hướng"],
  "number-input": [8, "nút tăng, giảm"],
  "property-field": [1, "ô icon"],
  rating: [3, "ngôi sao"],
  "requirement-list": [1, "dấu đạt"],
  "search-bar": [2, "nút xoá"],
  select: [2, "mũi tên"],
  "status-badge": [2, "ô icon"],
  steps: [2, "ô số của bước"],
  switch: [3, "icon trong núm"],
  "tab-bar": [1, "ô icon"],
  table: [1, "ô icon của tiêu đề cột"],
  tabs: [1, "số đếm"],
  "time-picker": [1, "ô icon"],
  timeline: [2, "dấu mốc"],
  toolbar: [1, "nút chỉ có icon"],
  trace: [1, "ô icon"],
  "tree-view": [2, "ô icon"],
}

/** Nhắm mọi svg bên trong: [&_svg], [&_svg:not(…)], [&_:where(svg…)]. Con trực tiếp ([&>svg]) và phần có tên ([&_[data-slot=x]_svg]) thì đã rõ. */
const EVERY = /^\[(:where\(&\)|&)_(:where\()?svg(?![\w-])/

export const check: Check = {
  name: "icon-scope",
  run(root, report) {
    for (const file of readdirSync(join(root, UI)).filter((name) => name.endsWith(".tsx"))) {
      const lines = readFileSync(join(root, UI, file), "utf8").split("\n")
      const name = file.replace(/\.tsx$/, "")
      const direct: number[] = []
      lines.forEach((line, i) => {
        if (/^\s*(\/\/|\/?\*)/.test(line)) return
        for (const [word] of line.matchAll(/[^\s"`]*\[(?:&|:where\(&\))_(?::where\()?svg[^\s"`]*/g)) {
          const [variants, utility] = splitVariants(word)
          const target = variants.find((v) => EVERY.test(v))
          if (!target || !/^-?(size|w|h|text)-/.test(utility)) continue
          const say = (wrong: string) => report(`${UI}/${file}:${i + 1}  [icon-scope]  ${wrong}: ${word}`)
          if (!target.includes(":where(svg")) direct.push(i + 1)
          else if (target.startsWith("[:where(&)")) {
            if (utility.startsWith("text-")) say("màu đặt lên icon của cả component khác nằm bên trong")
          } else if (!/\[data-slot/.test(target)) say("chưa chừa icon của component khác nằm bên trong")
          else if (/&_\[data-slot\]:not\((?!(?:\[[^\]]*\],)*&\))/.test(target)) say("thiếu & ở cuối danh sách phần riêng, khung cùng kiểu nằm trong nhau mất cỡ icon")
        }
      })
      const [allowed, what] = ONLY_ITS_ICON[name] ?? [0, ""]
      if (direct.length > allowed)
        report(
          `${UI}/${file}:${direct.join(",")}  [icon-scope]  ${direct.length} luật đặt thẳng lên mọi svg bên trong${allowed ? `, đã xem ${allowed} (${what})` : ""}: ` +
            `viết như đầu tệp scripts/lib/check/icon-scope.ts, hoặc chỗ đó chỉ chứa icon của nó thì sửa ONLY_ITS_ICON`
        )
      else if (direct.length < allowed) report(`scripts/lib/check/icon-scope.ts  [icon-scope]  ${name}: còn ${direct.length} luật, ONLY_ITS_ICON ghi ${allowed}`)
    }
  },
}
