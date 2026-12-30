// Tên trong Figma ứng với gì trong mã: các bảng của trang docs Figma. tests/figma-names.spec.ts đối chiếu từng dòng với token (tokens/)
// và với CSS mà class sinh ra, nên đổi tên ở một phía là bài thử báo.

/** Loại biến, tên biến như Dev Mode hiện (trường Code syntax của biến), class dùng biến đó. */
export const FIGMA_VARIABLES: readonly (readonly [
  kind: string,
  variable: string,
  classes: readonly string[],
])[] = [
  ["Màu chữ", "--color-text-primary", ["text-primary"]],
  ["Màu nền", "--color-bg-secondary", ["bg-secondary"]],
  ["Màu viền", "--color-border-secondary", ["border-secondary"]],
  ["Màu icon", "--color-fg-quaternary", ["text-fg-quaternary"]],
  ["Màu phân loại", "--color-utility-green-100", ["bg-utility-green-100"]],
  ["Khoảng cách", "--spacing-2xl", ["p-2xl", "gap-2xl"]],
  ["Bo góc", "--radius-xl", ["rounded-xl"]],
  ["Bề rộng", "--width-md", ["w-md", "max-w-md"]],
  ["Cỡ icon", "--icon-size-md", ["size-(--icon-size-md)"]],
  [
    "Riêng một component",
    "--button-padding-x-md",
    ["px-(--button-padding-x-md)"],
  ],
  ["Nhịp chuyển động", "--easing-enter", ["ease-enter"]],
  ["Thời lượng", "--duration-fast", ["duration-(--duration-fast)"]],
]

/** Tên style trong Figma và class tương ứng. */
export const FIGMA_STYLES: readonly (readonly [
  style: string,
  classes: string,
])[] = [
  ["Text sm/Regular", "text-sm"],
  ["Text md/Semibold", "text-md font-semibold"],
  ["Display xs/Semibold", "text-display-xs font-semibold"],
  ["Uppercase/Text xs-Semibold", "text-xs font-semibold uppercase"],
  ["Code/Text sm-Regular", "font-mono text-sm"],
  ["Shadows/Base/shadow-lg", "shadow-lg"],
  ["Focus rings/focus-ring", "focus-visible:shadow-focus-ring"],
  ["Backdrop blurs/backdrop-blur-md", "backdrop-blur-md"],
  [
    "Gradient/Brand/600 -> 500 (90deg)",
    "bg-(image:--gradient-brand-600-500-90deg)",
  ],
]

/** Collection, các mode của nó, cách chọn mode trong mã. */
export const FIGMA_MODES: readonly (readonly [
  collection: string,
  modes: string,
  code: string,
])[] = [
  ["3. Color", "Light, Dark", 'data-theme="dark"'],
  ["1. Brand", "Blue, Orange, Violet…", 'data-brand="violet"'],
  ["2. Neutral", "Neutral, Stone, Mist…", 'data-neutral="stone"'],
  ["4.2 Radius", "Default, Ultra rounded", 'data-radius="ultra-rounded"'],
  ["6. Typography", "Inter, Onest, Fraunces…", 'data-font="onest"'],
  ["5. Breakpoint", "Desktop, Tablet, Mobile", "tablet:, desktop:"],
]
