import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"

// Figma: Page header (1239:122640, style simple, avatar) và Section header (1214:38). Bảng ánh xạ: docs/mapping/page-header.md.
// Cùng khung (tiêu đề, mô tả, hành động, kẻ dưới), khác cỡ chữ và cấp heading: Page header là h1, Section header là h2.
// Banner (ảnh bìa) để Blocks. Dưới 768 px (tablet) phần hành động xuống dưới chữ như breakpoint=mobile của Figma.

// Từ tablet, tiêu đề và nút chung một hàng; tiêu đề giữ ít nhất 256 px (Section header 160), nút không vừa phần còn lại thì xuống
// dòng dưới như màn hẹp (nhãn nút dài, khung hẹp trong màn rộng).
const TEXT_ROOM = "tablet:basis-64"

type HeaderBaseProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode
  /** Mô tả dưới tiêu đề (Figma showDescription; style avatar là email). */
  description?: React.ReactNode
  /** Nút hành động (Figma slot actions, tối đa 4 Button sm), Button group hoặc ô tìm (Figma showSearch, type search). */
  actions?: React.ReactNode
  /** Kẻ dưới border-secondary (Figma showDivider). Mặc định true. */
  divider?: boolean
}

type PageHeaderProps = HeaderBaseProps & {
  /** Breadcrumb trên tiêu đề (Figma showBreadcrumbs); màn hẹp thường là một Link xs gray quay lại. */
  breadcrumb?: React.ReactNode
  /** Avatar 2xl 56 trước tiêu đề (Figma style avatar). */
  avatar?: React.ReactNode
  /** Thẻ tiêu đề. Mặc định h1. */
  titleAs?: "h1" | "h2" | "div"
}

/**
 * Đầu trang ứng dụng: breadcrumb, tiêu đề (h1, Text xl Semibold), mô tả (Text md text-tertiary), hành động.
 * Khác Section header: Page header một lần mỗi trang, chứa h1.
 */
function PageHeader({
  title,
  description,
  actions,
  divider = true,
  breadcrumb,
  avatar,
  titleAs: Title = "h1",
  className,
  ...props
}: PageHeaderProps) {
  const text = (
    <div data-slot="page-header-text" className={cn("flex min-w-0 flex-1 flex-col gap-xxs", avatar == null && TEXT_ROOM)}>
      <Title data-slot="page-header-title" className="text-xl font-semibold text-primary">
        {title}
      </Title>
      {description != null ? (
        <p data-slot="page-header-description" className="text-md text-tertiary">
          {description}
        </p>
      ) : null}
    </div>
  )
  return (
    <div
      data-slot="page-header"
      className={cn("flex w-full flex-col gap-2xl", divider && "border-b border-secondary pb-2xl", className)}
      {...props}
    >
      {breadcrumb}
      <div className="flex flex-col gap-2xl tablet:flex-row tablet:flex-wrap tablet:items-start">
        {avatar != null ? (
          <div className={cn("flex min-w-0 flex-1 items-center gap-xl", TEXT_ROOM)}>
            <span className="shrink-0">{avatar}</span>
            {text}
          </div>
        ) : (
          text
        )}
        {actions != null ? (
          <div data-slot="page-header-actions" className="flex min-w-0 flex-wrap items-center gap-xl">
            {actions}
          </div>
        ) : null}
      </div>
    </div>
  )
}

type SectionHeaderProps = HeaderBaseProps & {
  /** sm: tiêu đề Text md Semibold (mặc định) · md: Text xl Semibold (desktop). */
  size?: "sm" | "md"
  /** Nút menu ba chấm góc phải (Figma showDropdownIcon): đặt MenuTrigger với IconButton. */
  menu?: React.ReactNode
  /** Tabs dưới tiêu đề (Figma showTabs). */
  tabs?: React.ReactNode
  /** Thẻ tiêu đề. Mặc định h2. */
  titleAs?: "h2" | "h3" | "h4" | "div"
}

/** Tiêu đề một khối trong trang: tiêu đề (h2), mô tả, hành động, menu, tabs, kẻ dưới. */
function SectionHeader({
  title,
  description,
  actions,
  divider = true,
  size = "sm",
  menu,
  tabs,
  titleAs: Title = "h2",
  className,
  ...props
}: SectionHeaderProps) {
  return (
    <div
      data-slot="section-header"
      data-size={size}
      className={cn("flex w-full flex-col gap-3xl", divider && !tabs && "border-b border-secondary pb-3xl", className)}
      {...props}
    >
      <div className="flex items-start gap-2xl">
        <div className="flex min-w-0 flex-1 flex-col gap-2xl tablet:flex-row tablet:flex-wrap tablet:items-start">
          <div data-slot="section-header-text" className="flex min-w-0 flex-1 flex-col gap-xxs tablet:basis-40">
            <Title
              data-slot="section-header-title"
              className={cn("font-semibold text-primary", size === "md" ? "text-lg tablet:text-xl" : "text-md")}
            >
              {title}
            </Title>
            {description != null ? (
              <p data-slot="section-header-description" className="text-sm text-tertiary">
                {description}
              </p>
            ) : null}
          </div>
          {actions != null ? (
            <div data-slot="section-header-actions" className="flex min-w-0 flex-wrap items-center gap-xl">
              {actions}
            </div>
          ) : null}
        </div>
        {menu != null ? <div className="flex shrink-0 tablet:self-start">{menu}</div> : null}
      </div>
      {tabs}
    </div>
  )
}

export { PageHeader, SectionHeader }
export type { PageHeaderProps, SectionHeaderProps }
