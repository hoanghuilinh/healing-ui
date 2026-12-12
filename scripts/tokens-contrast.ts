// pnpm tokens:contrast: đo tương phản mọi cặp token chữ, icon, control trên nền
// ở 10 brand × 5 neutral × Light, Dark (100 tổ hợp), theo luật AI Guide spec 1 mục 7 và spec 4.
// Mốc: chữ 4,5:1; icon, control, focus ring 3:1 (WCAG 1.4.3, 1.4.11).
// Không đo (quyết định đã khoá): border-control, border-primary (spec 6 mục 18), fg-rating, rãnh Switch tắt.
// Các cặp cấm ở spec 1 mục 7 không đo; component không được dùng chúng.
// Tham số: --out <file.md> ghi bảng chi tiết; --verbose in cả cặp đạt sát mốc.
import { writeFileSync } from "node:fs"
import {
  contrast,
  loadTokens,
  over,
  resolveColor,
  toHex,
  type ModeContext,
} from "./lib/tokens.ts"

type Rule = {
  id: string
  label: string
  fg: string[]
  bg: string[]
  min: number
  skip?: [string, string][]
}

const t = (n: string) => `Colors/Text/text-${n}`
const f = (n: string) => `Colors/Foreground/fg-${n}`
const b = (n: string) => `Colors/Background/bg-${n}`
const border = (n: string) => `Colors/Border/border-${n}`
const ring = (n: string) => `Colors/Effects/Focus rings/${n}`
const util = (c: string, n: number) =>
  `Component colors/Utility/${c}/utility-${c.toLowerCase()}-${n}`
// 12 màu của Badge (code `brand` = Brand, `error` = Red, `warning` = Yellow, `success` = Green, `gray` = Neutral).
const BADGE_UTILITY = [
  "Neutral",
  "Brand",
  "Red",
  "Yellow",
  "Green",
  "Slate",
  "Sky",
  "Blue",
  "Indigo",
  "Purple",
  "Pink",
  "Orange",
]

const SURFACES = [
  "primary",
  "primary_alt",
  "primary_hover",
  "secondary",
  "secondary_alt",
  "secondary_hover",
  "tertiary",
  "active",
].map(b)
// Nền xám đậm hơn: spec 1 mục 7 cấm đặt nhóm chữ nhạt này lên (dùng text-tertiary).
const DARKER_SURFACES = ["secondary_hover", "tertiary"].map(b)
const LIGHT_ONLY_TEXT = [
  "placeholder",
  "quaternary",
  "brand-secondary",
  "brand-tertiary",
  "brand-tertiary_alt",
  "warning-primary",
  "success-primary",
].map(t)

const BODY_TEXT = [
  "primary",
  "secondary",
  "secondary_hover",
  "tertiary",
  "tertiary_hover",
  "quaternary",
  "placeholder",
  "brand-primary",
  "brand-secondary",
  "brand-secondary_hover",
  "brand-tertiary",
  "brand-tertiary_alt",
  "error-primary",
  "error-primary_hover",
  "error-required",
  "warning-primary",
  "success-primary",
  "info-primary",
].map(t)

const MEANING_ICONS = [
  "primary",
  "secondary",
  "secondary_hover",
  "tertiary",
  "tertiary_hover",
  "quaternary",
  "quaternary_hover",
  "brand-primary",
  "brand-secondary",
  "brand-secondary_hover",
  "error-primary",
  "error-secondary",
  "warning-primary",
  "warning-secondary",
  "success-primary",
  "success-secondary",
  "info-primary",
  "info-secondary",
].map(f)

const RULES: Rule[] = [
  {
    id: "T1",
    label: "Chữ trên nền surface",
    min: 4.5,
    fg: BODY_TEXT,
    bg: SURFACES,
    skip: LIGHT_ONLY_TEXT.flatMap((x) =>
      DARKER_SURFACES.map((y) => [x, y] as [string, string])
    ),
  },
  {
    id: "T2",
    label: "Chữ trạng thái trên nền -primary cùng màu",
    min: 4.5,
    fg: [],
    bg: [],
  },
  {
    id: "T3",
    label: "Chữ trên nền brand nhạt",
    min: 4.5,
    fg: [
      "brand-primary",
      "brand-secondary",
      "brand-tertiary",
      "primary",
      "secondary",
    ].map(t),
    bg: ["brand-primary", "selected"].map(b),
  },
  {
    id: "T4",
    label: "Chữ trên nút brand",
    min: 4.5,
    fg: [t("on-brand-solid")],
    bg: ["brand-solid", "brand-solid_hover", "brand-solid_pressed"].map(b),
  },
  {
    id: "T5",
    label: "Chữ trắng trên nền đặc",
    min: 4.5,
    fg: [t("white")],
    bg: [
      "primary-solid",
      "secondary-solid",
      "error-solid",
      "error-solid_hover",
      "error-solid_pressed",
      "warning-solid",
      "success-solid",
      "info-solid",
    ].map(b),
  },
  {
    id: "T6",
    label: "Chữ trên nền inverse",
    min: 4.5,
    fg: [t("primary_on-inverse")],
    bg: ["inverse-solid", "inverse-solid_hover", "inverse-solid_pressed"].map(
      b
    ),
  },
  {
    id: "T7",
    label: "Chữ trên section brand",
    min: 4.5,
    fg: [
      "primary_on-brand",
      "secondary_on-brand",
      "tertiary_on-brand",
      "quaternary_on-brand",
    ].map(t),
    bg: ["brand-section", "brand-section_subtle"].map(b),
    skip: [[t("quaternary_on-brand"), b("brand-section_subtle")]],
  },
  {
    id: "T8",
    label: "Chữ utility trên nền utility 100 (Badge soft, Count badge soft, Status badge)",
    min: 4.5,
    fg: [],
    bg: [],
  },
  {
    id: "T9",
    label: "Chữ utility 700 trên nền utility 50 (Badge outline, nhãn Badge duo)",
    min: 4.5,
    fg: [],
    bg: [],
  },
  {
    id: "N1",
    label: "Icon mang nghĩa trên surface",
    min: 3,
    fg: MEANING_ICONS,
    bg: ["primary", "secondary", "secondary_hover", "tertiary"].map(b),
  },
  { id: "N2", label: "Icon trên nút, control", min: 3, fg: [], bg: [] },
  {
    id: "N3",
    label: "Control brand (checked) trên surface",
    min: 3,
    fg: ["brand-control", "brand-control_hover", "brand-control_pressed"].map(
      b
    ),
    bg: ["primary", "secondary", "secondary_hover"].map(b),
  },
  // border-warning, border-success chỉ là viền trang trí (Alert, thẻ trạng thái) đi kèm icon và chữ, không phải viền nhận diện control: không đo.
  {
    id: "N4",
    label: "Viền nhận diện trên surface",
    min: 3,
    fg: ["brand", "error", "error_hover", "info"].map(border),
    bg: ["primary", "secondary"].map(b),
  },
  {
    id: "N5",
    label: "Focus ring trên surface",
    min: 3,
    fg: ["focus-ring", "focus-ring-error"].map(ring),
    bg: ["primary", "secondary", "secondary_hover", "tertiary"].map(b),
  },
  {
    id: "N6",
    label: "Focus ring inverse trên nền inverse",
    min: 3,
    fg: [ring("focus-ring-inverse")],
    bg: [b("primary")],
  },
]

// Lỗi đã biết, đã ghi FIGMA_FEEDBACK: in cảnh báo, không làm hỏng lệnh. Sửa xong ở Figma thì xoá dòng ở đây.
// Rỗng từ CS-010 (FB-13 đã sửa trong Figma). Thêm cặp vào đây kèm mã FB khi chấp nhận lỗi tạm thời.
const KNOWN: { fg: string; bg: string; ref: string }[] = []
const knownOf = (fg: string, bg: string) =>
  KNOWN.find((k) => k.fg === fg && k.bg === bg)

// Cặp ghép theo từng dòng (không nhân chéo).
const ZIPPED: Record<string, [string, string][]> = {
  T8: [
    ...BADGE_UTILITY.map((c) => [util(c, 700), util(c, 100)] as [string, string]),
    // Status badge cancelled: chữ nhạt hơn một bậc.
    [util("Neutral", 600), util("Neutral", 100)],
  ],
  T9: BADGE_UTILITY.map((c) => [util(c, 700), util(c, 50)] as [string, string]),
  T2: [
    [t("error-primary"), b("error-primary")],
    [t("warning-primary"), b("warning-primary")],
    [t("success-primary"), b("success-primary")],
    [t("info-primary"), b("info-primary")],
    [t("brand-secondary"), b("brand-primary")],
  ],
  N2: [
    [f("on-brand-solid"), b("brand-solid")],
    [f("on-brand-solid"), b("brand-solid_hover")],
    [f("on-brand-control"), b("brand-control")],
    [f("on-brand-control"), b("brand-control_hover")],
    [f("on-brand-control"), b("brand-control_pressed")],
    [f("primary_on-inverse"), b("inverse-solid")],
    [f("white"), b("error-solid")],
  ],
}

const all = loadTokens()
const modes = (slug: string) => all.get(slug)!.modes
const contexts: ModeContext[] = []
for (const color of modes("color"))
  for (const brand of modes("brand"))
    for (const neutral of modes("neutral"))
      contexts.push({ color, brand, neutral })

type Result = {
  rule: Rule
  fg: string
  bg: string
  worst: number
  worstAt: ModeContext
  worstHex: [string, string]
  fails: string[]
}
const results: Result[] = []

for (const rule of RULES) {
  const pairs =
    ZIPPED[rule.id] ??
    rule.fg.flatMap((x) => rule.bg.map((y) => [x, y] as [string, string]))
  for (const [fg, bg] of pairs) {
    if (rule.skip?.some(([x, y]) => x === fg && y === bg)) continue
    let worst = Infinity
    let worstAt = contexts[0]
    let worstHex: [string, string] = ["", ""]
    const fails: string[] = []
    for (const ctx of contexts) {
      const page = resolveColor(all, "color", b("primary"), ctx)
      const bgc = over(resolveColor(all, "color", bg, ctx), page)
      const fgc = over(resolveColor(all, "color", fg, ctx), bgc)
      const ratio = contrast(fgc, bgc)
      if (ratio < rule.min)
        fails.push(
          `${ctx.color}/${ctx.brand}/${ctx.neutral} ${ratio.toFixed(2)}`
        )
      if (ratio < worst)
        [worst, worstAt, worstHex] = [ratio, ctx, [toHex(fgc), toHex(bgc)]]
    }
    results.push({ rule, fg, bg, worst, worstAt, worstHex, fails })
  }
}

const short = (p: string) => p.split("/").at(-1)!
const failed = results.filter((r) => r.fails.length && !knownOf(r.fg, r.bg))
const staleKnown = KNOWN.filter((k) =>
  results.some((r) => r.fg === k.fg && r.bg === k.bg && !r.fails.length)
)
const verbose = process.argv.includes("--verbose")

console.log(
  `tokens:contrast: ${results.length} cặp × ${contexts.length} tổ hợp mode = ${results.length * contexts.length} phép đo`
)
for (const rule of RULES) {
  const rs = results.filter((r) => r.rule === rule)
  const bad = rs.filter((r) => r.fails.length)
  const hard = bad.filter((r) => !knownOf(r.fg, r.bg))
  console.log(
    `${hard.length ? "✗" : bad.length ? "!" : "✓"} ${rule.id} ${rule.label} (mốc ${rule.min}:1): ${rs.length - bad.length}/${rs.length} cặp đạt`
  )
  for (const r of bad)
    console.log(
      `    ${knownOf(r.fg, r.bg) ? `[đã biết, ${knownOf(r.fg, r.bg)!.ref}] ` : ""}${short(r.fg)} / ${short(r.bg)}: thấp nhất ${r.worst.toFixed(2)} (${r.worstAt.color}/${r.worstAt.brand}/${r.worstAt.neutral}), ${r.fails.length} tổ hợp hỏng`
    )
  if (verbose)
    for (const r of rs.filter(
      (x) => !x.fails.length && x.worst < rule.min + 0.3
    ))
      console.log(
        `    sát mốc: ${short(r.fg)} / ${short(r.bg)} ${r.worst.toFixed(2)}`
      )
}

// --json <file>: dữ liệu cho trang docs Colors (tỉ lệ thấp nhất của từng cặp).
const jsonIdx = process.argv.indexOf("--json")
if (jsonIdx > 0) {
  const name = (p: string) => p.split("/").at(-1)!.replace(/^(text|fg|bg|border)-/, "$1-").replace(/_/g, "-")
  const data = results.map((r) => ({
    rule: r.rule.id,
    min: r.rule.min,
    fg: name(r.fg),
    bg: name(r.bg),
    worst: Math.floor(r.worst * 100) / 100,
    at: `${r.worstAt.color}, ${r.worstAt.brand}, ${r.worstAt.neutral}`,
    known: knownOf(r.fg, r.bg)?.ref ?? null,
  }))
  writeFileSync(process.argv[jsonIdx + 1], JSON.stringify(data, null, 2) + "\n")
}

const outIdx = process.argv.indexOf("--out")
if (outIdx > 0) {
  const lines = [
    "# Bảng tương phản token",
    "",
    "Sinh bởi `pnpm tokens:contrast --out`. Mỗi dòng là tỉ lệ thấp nhất trên 100 tổ hợp (10 brand × 5 neutral × Light, Dark).",
    "",
    "| Luật | Chữ, icon | Nền | Mốc | Thấp nhất | Ở tổ hợp | Màu | Kết quả |",
    "|---|---|---|---|---|---|---|---|",
    ...results.map(
      (r) =>
        `| ${r.rule.id} | \`${short(r.fg)}\` | \`${short(r.bg)}\` | ${r.rule.min} | ${r.worst.toFixed(2)} | ${r.worstAt.color}, ${r.worstAt.brand}, ${r.worstAt.neutral} | ${r.worstHex.join(" trên ")} | ${r.fails.length ? `Hỏng ${r.fails.length}${knownOf(r.fg, r.bg) ? ` (${knownOf(r.fg, r.bg)!.ref})` : ""}` : "Đạt"} |`
    ),
    "",
  ]
  writeFileSync(process.argv[outIdx + 1], lines.join("\n"))
  console.log(`Đã ghi ${process.argv[outIdx + 1]}`)
}

for (const k of staleKnown)
  console.log(
    `Cặp ${short(k.fg)} / ${short(k.bg)} (${k.ref}) đã đạt: xoá khỏi KNOWN.`
  )
if (failed.length || staleKnown.length) {
  if (failed.length) console.error(`\n${failed.length} cặp không đạt.`)
  process.exit(1)
}
