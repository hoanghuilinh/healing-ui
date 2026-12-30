export const SITE_NAME = "Healing UI"
/** Địa chỉ production (metadataBase: link ảnh Open Graph tuyệt đối). */
export const SITE_URL = "https://healing-ui.vercel.app"
export const SITE_DESCRIPTION =
  "Thư viện component dựng từ [HL] Design System, dùng chung cho dev và designer."

/** Mã nguồn và file Figma: thanh trên, chân trang, trang chủ. */
export const REPO_URL = "https://github.com/hoanghuilinh/healing-ui"
export const FIGMA_URL =
  "https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/-HL--Design-System"

/** Khung nội dung chung của docs site. Giai đoạn 1 đổi padding theo mốc breakpoint của Figma. */
// Khung trang theo token 5. Breakpoint của Figma.
export const CONTAINER =
  "mx-auto w-full max-w-(--container-max-width-desktop) px-(--container-padding)"

import { COMPONENTS, type ComponentEntry } from "./generated/components"

export type NavItem = {
  label: string
  /** Không có href: component chưa có trang, sidebar ghi "Coming soon". */
  href?: string
  /** Từ khoá cho search, tiếng Việt và tiếng Anh. Component lấy ở mục 16 bảng mapping nên không khai báo ở đây. */
  keywords?: readonly string[]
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
      {
        href: "/docs",
        label: "Introduction",
        keywords: ["giới thiệu", "bắt đầu", "tổng quan", "getting started"],
      },
      {
        href: "/docs/installation",
        label: "Installation",
        keywords: [
          "cài đặt",
          "thêm vào dự án",
          "shadcn cli",
          "registry",
          "npm",
          "pnpm",
          "yarn",
          "bun",
        ],
      },
      {
        href: "/docs/theming",
        label: "Theming",
        keywords: [
          "chủ đề",
          "giao diện tối",
          "dark mode",
          "màu thương hiệu",
          "brand color",
          "token",
          "biến css",
        ],
      },
      {
        href: "/docs/language",
        label: "Language",
        keywords: [
          "ngôn ngữ",
          "tiếng việt",
          "tiếng nhật",
          "bản dịch",
          "i18n",
          "locale",
        ],
      },
      {
        href: "/docs/rtl",
        label: "Right to left",
        keywords: [
          "rtl",
          "phải sang trái",
          "hướng chữ",
          "chiều viết",
          "chiều đọc",
          "tiếng ả rập",
          "tiếng do thái",
          "arabic",
          "hebrew",
          "direction",
        ],
      },
      {
        href: "/docs/accessibility",
        label: "Accessibility",
        keywords: [
          "trợ năng",
          "tiếp cận",
          "a11y",
          "wcag",
          "trình đọc màn hình",
          "screen reader",
          "bàn phím",
        ],
      },
      {
        href: "/docs/ai-assistants",
        label: "AI assistants",
        keywords: [
          "trợ lý ai",
          "skill",
          "agent skills",
          "mcp",
          "llms.txt",
          "markdown",
          "claude",
          "cursor",
          "copilot",
          "codex",
        ],
      },
      {
        href: "/docs/monorepo",
        label: "Monorepo",
        keywords: [
          "workspace",
          "turborepo",
          "packages/ui",
          "nhiều app",
          "dùng chung component",
          "pnpm workspace",
        ],
      },
      {
        href: "/docs/javascript",
        label: "JavaScript",
        keywords: [
          "js",
          "jsx",
          "không dùng typescript",
          "tsx false",
          "jsconfig",
        ],
      },
      {
        href: "/docs/figma",
        label: "Figma",
        keywords: [
          "thiết kế",
          "designer",
          "dev mode",
          "variable",
          "text style",
          "effect style",
          "bàn giao",
          "handoff",
          "design to code",
          "mcp",
        ],
      },
      {
        href: "/docs/changelog",
        label: "Changelog",
        keywords: [
          "có gì mới",
          "tin mới",
          "bản mới",
          "cập nhật",
          "thay đổi",
          "what's new",
          "release notes",
          "rss",
        ],
      },
    ],
  },
  {
    title: "Foundations",
    items: [
      {
        href: "/docs/colors",
        label: "Colors",
        keywords: ["màu", "màu sắc", "bảng màu", "palette", "tương phản màu"],
      },
      {
        href: "/docs/gradients",
        label: "Gradients",
        keywords: ["chuyển màu", "dải màu"],
      },
      {
        href: "/docs/typography",
        label: "Typography",
        keywords: [
          "chữ",
          "kiểu chữ",
          "cỡ chữ",
          "phông chữ",
          "font",
          "text style",
          "letter spacing",
        ],
      },
      {
        href: "/docs/spacing",
        label: "Spacing",
        keywords: [
          "khoảng cách",
          "padding",
          "margin",
          "gap",
          "chiều cao ô nhập",
        ],
      },
      {
        href: "/docs/radius",
        label: "Radius",
        keywords: ["bo góc", "border radius", "rounded"],
      },
      {
        href: "/docs/shadows",
        label: "Shadows",
        keywords: [
          "đổ bóng",
          "elevation",
          "box shadow",
          "vòng focus",
          "làm mờ nền",
          "blur",
        ],
      },
    ],
  },
  {
    title: "Forms",
    items: [
      {
        href: "/docs/forms",
        label: "Forms",
        keywords: [
          "form",
          "biểu mẫu",
          "kiểm tra dữ liệu",
          "validation",
          "gửi form",
          "server action",
          "useActionState",
          "nhập lại",
          "reset",
        ],
      },
      {
        href: "/docs/forms/react-hook-form",
        label: "React Hook Form",
        keywords: ["rhf", "Controller", "zod", "resolver", "useFieldArray"],
      },
      {
        href: "/docs/forms/tanstack-form",
        label: "TanStack Form",
        keywords: ["react-form", "zod", "standard schema"],
      },
      {
        href: "/docs/forms/formisch",
        label: "Formisch",
        keywords: ["valibot"],
      },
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
