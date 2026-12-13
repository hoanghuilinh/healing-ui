export const SITE_NAME = "Healing UI"
export const SITE_DESCRIPTION =
  "Thư viện component dựng từ [HL] Design System, dùng chung cho dev và designer."

/** Khung nội dung chung của docs site. Giai đoạn 1 đổi padding theo mốc breakpoint của Figma. */
// Khung trang theo token 5. Breakpoint của Figma. Không dùng class max-w cỡ áo: tên spacing token (--spacing-6xl) chiếm các class đó.
export const CONTAINER =
  "mx-auto w-full max-w-(--container-max-width-desktop) px-(--container-padding)"

/** Mục lục docs site: thanh điều hướng bên trái và trang /docs dùng chung. Thêm trang mới vào đây. */
export const DOCS_NAV = [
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
  {
    title: "Components",
    items: [
      { href: "/docs/badge", label: "Badge" },
      { href: "/docs/badge-duo", label: "Badge duo" },
      { href: "/docs/badge-group", label: "Badge group" },
      { href: "/docs/button", label: "Button" },
      { href: "/docs/count-badge", label: "Count badge" },
      { href: "/docs/dot", label: "Dot" },
      { href: "/docs/icon-button", label: "Icon button" },
      { href: "/docs/icon-button-group", label: "Icon button group" },
      { href: "/docs/status-badge", label: "Status badge" },
    ],
  },
] as const
