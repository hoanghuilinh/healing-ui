export const SITE_NAME = "Healing UI"
/** Địa chỉ production (metadataBase: link ảnh Open Graph tuyệt đối). */
export const SITE_URL = "https://healing-ui.vercel.app"
export const SITE_DESCRIPTION =
  "Thư viện component dựng từ [HL] Design System, dùng chung cho dev và designer."

/** Khung nội dung chung của docs site. Giai đoạn 1 đổi padding theo mốc breakpoint của Figma. */
// Khung trang theo token 5. Breakpoint của Figma. Không dùng class max-w cỡ áo: tên spacing token (--spacing-6xl) chiếm các class đó.
export const CONTAINER =
  "mx-auto w-full max-w-(--container-max-width-desktop) px-(--container-padding)"

import { COMPONENTS, type ComponentEntry } from "./generated/components"

export type NavItem = {
  label: string
  /** Không có href: component chưa có trang, sidebar ghi "Coming soon". */
  href?: string
}
export type NavGroup = { title: string; items: readonly NavItem[] }

/** Thanh trên cùng (CLAUDE.md A12). Search (Cmd+K) nằm riêng. */
export const TOP_NAV = [
  { href: "/docs", label: "Docs" },
  { href: "/docs/components", label: "Components" },
  { href: "/blocks", label: "Blocks" },
  { href: "/charts", label: "Charts" },
  { href: "/typeset", label: "Typeset" },
  { href: "/create", label: "Create" },
] as const

const fromMapping = (group: ComponentEntry["group"]): NavItem[] =>
  COMPONENTS.filter((c) => c.group === group).map((c) => ({
    label: c.name,
    href: c.hasPage ? `/docs/components/${c.slug}` : undefined,
  }))

// Cụm Charts: trang tổng quan Chart đứng đầu, các loại biểu đồ theo A-Z.
const CHARTS = fromMapping("charts").sort(
  (a, b) => Number(b.label === "Chart") - Number(a.label === "Chart")
)

/** Mục lục docs site: sidebar, trang /docs và test dùng chung. Component lấy từ bảng mapping (pnpm mapping:build). */
export const DOCS_NAV: readonly NavGroup[] = [
  {
    title: "Get Started",
    items: [
      { href: "/docs", label: "Introduction" },
      { href: "/docs/installation", label: "Installation" },
      { href: "/docs/theming", label: "Theming" },
      { href: "/docs/language", label: "Language" },
      { href: "/docs/accessibility", label: "Accessibility" },
    ],
  },
  {
    title: "Foundations",
    items: [
      { href: "/docs/colors", label: "Colors" },
      { href: "/docs/gradients", label: "Gradients" },
      { href: "/docs/typography", label: "Typography" },
      { href: "/docs/spacing", label: "Spacing" },
      { href: "/docs/radius", label: "Radius" },
      { href: "/docs/shadows", label: "Shadows" },
    ],
  },
  { title: "Components", items: fromMapping("components") },
  { title: "Charts", items: CHARTS },
  { title: "AI Elements", items: fromMapping("ai") },
]

/** Mọi trang docs có thật (có href), dùng cho test và sitemap. */
export const DOCS_PAGES: readonly string[] = [
  ...new Set(
    DOCS_NAV.flatMap((g) => g.items.flatMap((i) => (i.href ? [i.href] : [])))
  ),
  "/docs/components",
]
