// Lớp màu cho chế độ tương phản cao (Windows Contrast Themes, `forced-colors: active`).
// Ở chế độ này trình duyệt thay màu chữ, nền, viền bằng vài màu hệ thống người dùng đã chọn, bỏ box-shadow và
// gradient. Hệ thống vẽ viền ô nhập, vòng focus, khung thẻ bằng box-shadow, còn trạng thái đã chọn bằng nền, nên
// không làm gì thì mất hết. Tệp CSS sinh ra trả lại:
//   1. Token màu thành màu hệ thống, chỉ những màu để vẽ hình (icon, viền, mặt nền). Chữ để trình duyệt tự đặt,
//      nhờ vậy link vẫn là LinkText, chữ trong nút vẫn là ButtonText.
//   2. Class vẽ bằng bóng (inset-ring, ring, shadow-focus-ring) có thêm outline cùng chỗ, cùng độ dày.
//   3. Nền đổi khi rê chuột (bg-*-hover) thành viền Highlight; phần bị khoá (opacity-50) thành GrayText, không mờ.
//   4. Class cho component: forced-highlight (đã chọn), forced-action (nút chính), forced-edge (khung chỉ có nền),
//      forced-track (rãnh mảnh), forced-focus-ring (vòng focus viết bằng shadow riêng).
// Tailwind cho khai báo @utility trùng tên class có sẵn: class gốc giữ nguyên, phần thêm nằm trong @media.

/** Màu hệ thống cho từng họ token (tên bỏ --color-). null: để trình duyệt tự đặt. Luật đầu tiên khớp thì dùng. */
const RULES: [RegExp, string | null][] = [
  [/^text-disabled$/, "GrayText"],
  [/^text-/, null],
  [/^fg-disabled/, "GrayText"],
  [/^fg-brand-/, "Highlight"],
  [/^fg-/, "CanvasText"],
  [/^check-icon-fg-/, "CanvasText"],
  [/^focus-ring/, "Highlight"],
  // border-white là khe tách hai hình chồng nhau (avatar), phải trùng nền.
  [/^border-white$/, "Canvas"],
  [/^border-disabled/, "GrayText"],
  [/^border-brand(-alt)?$/, "Highlight"],
  [/^border-.+-hover$/, "Highlight"],
  [/(^|-)border(-|$)/, "CanvasText"],
  // Nền kính (trắng 50% trở lên): nội dung cuộn phía sau sẽ lẫn vào chữ, nên tô đặc.
  [/^alpha-white-[5-9]0$/, "Canvas"],
  // Màn phủ mờ cả ảnh và đầu trong suốt của gradient: tô đặc thì che mất nội dung.
  [/^bg-(overlay-veil|primary-fade-end)$/, "transparent"],
  [/^(bg-|slider-handle-bg$|avatar-styles-bg-)/, "Canvas"],
]
const systemColor = (name: string) => RULES.find(([re]) => re.test(name))?.[1] ?? null

/** Trong svg (biểu đồ) trình duyệt không đổi màu: chữ thành CanvasText, lưới và rãnh nhạt pha từ hai màu hệ thống. */
const svgColor = (name: string) => {
  if (name === "text-disabled") return null
  if (name.startsWith("text-")) return "CanvasText"
  if (/^border-(primary|secondary|tertiary)/.test(name)) return "color-mix(in srgb, CanvasText 25%, Canvas)"
  if (/^bg-(secondary|tertiary|quaternary)(-alt)?$/.test(name)) return "color-mix(in srgb, CanvasText 12%, Canvas)"
  return null
}

const indent = (lines: string[], n: number) => lines.map((l) => (l ? " ".repeat(n) + l : l)).join("\n")
/** Class trùng tên class có sẵn hoặc class mới; nội dung chỉ áp dụng ở chế độ tương phản cao. */
const utility = (name: string, lines: string[]) =>
  `@utility ${name} {\n  @media (forced-colors: active) {\n${indent(lines, 4)}\n  }\n}\n`

/** Mọi cách một phần tử tự báo là đang bị khoá. */
export const DISABLED = ':disabled, [data-disabled], [aria-disabled="true"]'

const OUTLINE = [
  "outline: var(--forced-width) solid var(--forced-color) !important;",
  "outline-offset: var(--forced-offset) !important;",
]

const HIGHLIGHT = [
  "--forced-filled: 1;",
  "--forced-self: Canvas;",
  "--forced-text: var(--forced-on, HighlightText);",
  "--forced-line: var(--forced-text);",
  "forced-color-adjust: none;",
  "background-color: var(--forced-fill, Highlight) !important;",
  "color: var(--forced-on, HighlightText) !important;",
  "box-shadow: none !important;",
  "",
  "&, &::before, &::after {",
  "  background-image: none !important;",
  "}",
  ":where(& *) {",
  "  --forced-focus: var(--forced-text);",
  "  color: inherit !important;",
  "  background-color: transparent !important;",
  "  border-color: currentcolor !important;",
  "}",
]

/** colors: tên biến màu bỏ `--color-`. focusRings: tên class vòng focus (shadow-focus-ring, …). */
export function forcedColorsCss(colors: string[], focusRings: string[]) {
  const root = colors.flatMap((n) => (systemColor(n) ? [`--color-${n}: ${systemColor(n)};`] : []))
  const svg = colors.flatMap((n) => (svgColor(n) ? [`--color-${n}: ${svgColor(n)};`] : []))
  const solids = colors.filter((n) => /^bg-(.+-)?solid$/.test(n) || /^bg-overlay-control(-light)?$/.test(n))
  // Ô Checkbox, Radio, Switch (bg-brand-control-hover) quá nhỏ để thêm khung khi rê chuột.
  const hovers = colors.filter((n) => /^bg-.+-hover$/.test(n) && n !== "bg-brand-control-hover")

  return `/* 1. Token thành màu hệ thống. color-scheme theo bảng màu người dùng chọn, không theo giao diện của trang. */
@media (forced-colors: active) {
  :root, .dark, [data-theme] {
    color-scheme: light dark;
  }

  :root, [data-theme], [data-brand], [data-neutral] {
${indent(root, 4)}
  }

  svg {
${indent(svg, 4)}
  }
}

/* 2. Nét vẽ bằng bóng có thêm outline cùng chỗ.
   --forced-edge: độ dày viền; --forced-out: phần viền nằm ngoài khung (ring); --forced-ring: 1 khi có vòng focus;
   --forced-filled: 1 khi phần tử tô Highlight; --forced-hover: 1 khi đang rê chuột. Đã có viền mà focus thì viền dày
   thêm 2 px; không có viền, hoặc đang tô Highlight, thì vòng cách khung 2 px như giao diện thường. Mảng tô Highlight
   tự nó đã là khung nên chỉ kẻ viền khi rê chuột. */
@layer base {
  @media (forced-colors: active) {
    *, ::before, ::after {
      --forced-edge: 0px;
      --forced-out: 0px;
      --forced-ring: 0;
      --forced-filled: 0;
      --forced-hover: 0;
      --forced-inner-color: initial;
      --forced-ring-color: initial;
      --forced-edge-color: initial;
      --forced-line-width: calc(var(--forced-edge) * (1 - var(--forced-filled) * max(var(--forced-ring), 1 - var(--forced-hover))));
      --forced-gap: max(0px, 2px - 4 * var(--forced-line-width));
      --forced-width: calc(var(--forced-line-width) + var(--forced-ring) * 2px);
      --forced-shrink: calc(var(--forced-filled) * var(--forced-hover) * (1 - var(--forced-ring)) * 2px);
      --forced-offset: calc(var(--forced-out) - var(--forced-line-width) + var(--forced-ring) * var(--forced-gap) - var(--forced-shrink));
      --forced-color: var(--forced-inner-color, var(--forced-ring-color, var(--forced-line, var(--forced-edge-color, currentcolor))));
    }

    /* Mục đang trỏ hoặc đang đứng bằng phím mũi tên trong menu, danh sách chọn. */
    [data-highlighted]:is([role^="menuitem"], [role="option"]) {
      outline: 2px solid Highlight !important;
      outline-offset: -2px !important;
    }
  }
}

${utility("inset-ring", ["--forced-edge: 1px;", "--forced-edge-color: var(--tw-inset-ring-color, currentcolor);", ...OUTLINE])}
${utility("inset-ring-*", ["--forced-edge: calc(--value(integer) * 1px);", "--forced-edge: --value([length]);", "--forced-edge-color: var(--tw-inset-ring-color, currentcolor);", ...OUTLINE])}
${utility("ring", ["--forced-edge: 1px;", "--forced-out: 1px;", "--forced-edge-color: var(--tw-ring-color, currentcolor);", ...OUTLINE])}
${utility("ring-*", ["--forced-edge: calc(--value(integer) * 1px);", "--forced-edge: --value([length]);", "--forced-out: calc(--value(integer) * 1px);", "--forced-out: --value([length]);", "--forced-edge-color: var(--tw-ring-color, currentcolor);", ...OUTLINE])}
${utility("ring-inset", ["--forced-out: 0px !important;"])}
${focusRings.map((r) => utility(r, ["--forced-ring: 1;", "--forced-ring-color: var(--forced-focus, Highlight);", ...OUTLINE])).join("\n")}
/* Vòng focus vẽ sẵn bằng outline (trong khung cuộn): cùng công thức, để viền của trạng thái khác không đè mất. */
${utility("outline-2", ["&:focus-visible, :focus-visible > & {", "  --forced-ring: 1;", "  --forced-ring-color: var(--forced-focus, Highlight);", ...OUTLINE.map((l) => `  ${l}`), "}"])}
${utility("-outline-offset-2", ["--forced-inner-color: var(--forced-text, Highlight);", "--forced-offset: calc(-1 * var(--forced-width));"])}
/* Vòng focus viết bằng shadow riêng của component (ghép với bóng khác). */
${utility("forced-focus-ring", ["--forced-ring: 1;", "--forced-ring-color: var(--forced-focus, Highlight);", ...OUTLINE])}
/* Rãnh mảnh (Progress, Slider): viền nằm ngoài để không che phần đã tô. */
${utility("forced-track", ["--forced-edge: 1px;", "--forced-out: 1px;", ...OUTLINE])}
/* Khung chỉ có nền: nền thành Canvas nên kẻ viền trong 1 px để còn thấy khung. */
${["forced-edge", ...solids].map((n) => utility(n, ["--forced-edge: 1px;", ...OUTLINE])).join("\n")}
/* Nền đổi khi rê chuột, khi bảng nổi đang mở: viền Highlight. Phần tử đang tô Highlight thì viền lùi vào trong 2 px.
   Màu nền khi rê chuột không có đuôi -hover thì thêm hover:forced-hover. Phần tử bị khoá, chỉ đọc thì không có viền này
   (:where để không tăng độ ưu tiên của class). */
${["forced-hover", ...hovers].map((n) => utility(n, [`&:where(:not(${DISABLED}, [data-readonly])) {`, ...["--forced-edge: 1px;", "--forced-edge-color: Highlight;", "--forced-hover: 1;", ...OUTLINE].map((l) => `  ${l}`), "}"])).join("\n")}
/* 3. Đã chọn: nền Highlight, mọi thứ bên trong theo HighlightText. Phải tắt forced-color-adjust, nếu không trình
   duyệt lót nền Canvas dưới từng dòng chữ; vì vậy cũng phải tự bỏ gradient. */
${utility("forced-highlight", HIGHLIGHT)}
/* Nút chính: cùng nền Highlight. Khi bị khoá thì không tô nữa, chỉ còn viền và chữ GrayText như mọi nút khác, để nút
   không bấm được không nổi hơn nút bấm được; đang tải thì vẫn tô. */
${utility("forced-action", [`&:is([data-loading], :not(${DISABLED})) {`, ...HIGHLIGHT.map((l) => (l ? `  ${l}` : l)), "}"])}
/* 4. Phần bị khoá, hoặc khung bọc sát một ô bị khoá: GrayText, không mờ. Ô đã chọn mà bị khoá thì tô GrayText. */
${utility("opacity-50", [
  `&:is(${DISABLED}, :has(> :disabled), :is(${DISABLED}) *) {`,
  "  --forced-fill: GrayText;",
  "  --forced-on: Canvas;",
  "  --forced-text: var(--forced-self, GrayText);",
  "  --forced-line: GrayText;",
  "  opacity: 1 !important;",
  "  color: var(--forced-self, GrayText) !important;",
  "",
  "  :where(& *) {",
  "    color: inherit !important;",
  "  }",
  "  &, &::before, &::after, :where(& *) {",
  "    border-color: GrayText !important;",
  "  }",
  "}",
])}
/* 5. Chấm, núm vẽ bằng nền: theo màu chữ của nơi chứa (HighlightText trong ô đã chọn, GrayText khi khoá). */
${["bg-current", "bg-fg-white", "bg-fg-on-brand-solid", "bg-fg-on-brand-control", "bg-fg-control-thumb-off"].map((n) => utility(n, ["background-color: var(--forced-text, CanvasText) !important;"])).join("\n")}`
}
