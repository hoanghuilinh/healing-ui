import * as React from "react"

import { asWritten } from "@/registry/healing/lib/inline-text"
import { cn } from "@/registry/healing/lib/utils"

// Figma: Page header (1239:122640) và Section header (1214:38). Bảng ánh xạ: docs/mapping/page-header.md.
// Cùng khung (tiêu đề, mô tả, hành động, kẻ dưới), khác cỡ chữ và cấp heading: Page header là h1, Section header là h2.
// style banner-* của Figma là cover (ảnh bìa) với align start, center. Dưới 768 px (tablet) phần hành động xuống dưới chữ như
// breakpoint=mobile của Figma.

// Từ tablet, tiêu đề và nút chung một hàng; tiêu đề giữ ít nhất 256 px (Section header 160), nút không vừa phần còn lại thì xuống
// dòng dưới như màn hẹp (nhãn nút dài, khung hẹp trong màn rộng).
const TEXT_ROOM = "tablet:basis-64"

type HeaderBaseProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode
  /** Mô tả dưới tiêu đề (Figma showDescription; style avatar là email). */
  description?: React.ReactNode
  /** Nút hành động (Figma slot actions, tối đa 4 Button sm), Button group hoặc ô tìm (Section header type search). */
  actions?: React.ReactNode
  /** Kẻ dưới border-secondary (Figma showDivider). Mặc định true. */
  divider?: boolean
}

type PageHeaderProps = HeaderBaseProps & {
  /** Breadcrumb trên tiêu đề (Figma showBreadcrumbs); màn hẹp thường là một Link xs gray quay lại. */
  breadcrumb?: React.ReactNode
  /** Avatar 2xl 56 trước tiêu đề (Figma style avatar). Có cover: Avatar 6xl ring đè lên ảnh bìa, dưới 768 px tự về 96. */
  avatar?: React.ReactNode
  /**
   * Ảnh bìa trên cùng, cao 240 (dưới 768 px là 160), bo 12 (Figma style banner-*): img, Image của Next (fill) hoặc khối có nền.
   * Phần tử đầu tiên phủ kín khung; nút đặt sau nó tự chọn chỗ bằng absolute. Đầu trang có ảnh bìa tự chừa lề hai bên, nên đặt
   * ngoài phần đệm của trang.
   */
  cover?: React.ReactNode
  /** start (mặc định) · center: avatar, chữ, nút, ô tìm xếp dọc ở giữa (Figma banner-*-centered). */
  align?: "start" | "center"
  /** Ô tìm sau nhóm nút (Figma showSearch): rộng 280, dưới 768 px rộng hết hàng. */
  search?: React.ReactNode
  /** Thẻ tiêu đề. Mặc định h1. */
  titleAs?: "h1" | "h2" | "div"
}

// Avatar 6xl (160) đứng riêng: dưới 768 px về đúng số đo của 5xl (96) như breakpoint=mobile của Figma. Cỡ khác giữ nguyên.
const PHOTO = [
  "max-tablet:**:data-[size=6xl]:size-24 max-tablet:**:data-[size=6xl]:text-display-sm max-tablet:**:data-[size=6xl]:after:shadow-xl",
  "max-tablet:**:data-[size=6xl]:[--avatar-inset:4px] max-tablet:**:data-[size=6xl]:[--avatar-status:33px]",
  "max-tablet:**:data-[size=6xl]:data-[shape=rounded]:[--avatar-radius:24px]",
]

/**
 * Đầu trang ứng dụng: breadcrumb, tiêu đề (h1, Text xl Semibold), mô tả (Text md text-tertiary), hành động, ô tìm; thêm được ảnh bìa.
 * Khác Section header: Page header một lần mỗi trang, chứa h1.
 */
function PageHeader({
  title,
  description,
  actions,
  divider = true,
  breadcrumb,
  avatar,
  cover,
  align = "start",
  search,
  titleAs: Title = "h1",
  className,
  ...props
}: PageHeaderProps) {
  const center = align === "center"
  const covered = cover != null
  // Avatar nằm trong hàng tiêu đề (style avatar), hoặc đứng riêng: đè lên ảnh bìa, hay ở giữa.
  const alone = avatar != null && (covered || center)
  const beside = avatar != null && !alone
  const text = (
    <div
      data-slot="page-header-text"
      className={cn(
        "flex min-w-0 flex-col gap-xxs",
        center ? "w-full max-w-144 text-center" : cn("flex-1", !beside && TEXT_ROOM)
      )}
    >
      <Title data-slot="page-header-title" className="text-xl font-semibold text-primary">
        {asWritten(title)}
      </Title>
      {description != null ? (
        <p data-slot="page-header-description" className="text-md text-tertiary">
          {asWritten(description)}
        </p>
      ) : null}
    </div>
  )
  const row = (
    <div
      className={cn(
        "flex min-w-0 flex-col gap-2xl",
        center ? "col-span-3 w-full items-center tablet:gap-3xl" : "tablet:flex-row tablet:flex-wrap tablet:items-start",
        alone && !center && "basis-full tablet:basis-auto"
      )}
    >
      {beside ? (
        <div className={cn("flex min-w-0 flex-1 items-center gap-xl", TEXT_ROOM)}>
          <span className="shrink-0">{avatar}</span>
          {text}
        </div>
      ) : (
        text
      )}
      {actions != null ? (
        <div
          data-slot="page-header-actions"
          className={cn("flex min-w-0 flex-wrap items-center gap-xl", center && "justify-center")}
        >
          {actions}
        </div>
      ) : null}
      {search != null ? (
        <div data-slot="page-header-search" className="w-full tablet:w-70">
          {search}
        </div>
      ) : null}
    </div>
  )
  const photo = alone ? (
    <span
      data-slot="page-header-avatar"
      className={cn(
        "flex shrink-0",
        PHOTO,
        covered && (center ? "col-start-2 row-start-1 -mt-12 self-start tablet:-mt-16" : "-mt-12 tablet:-mt-10"),
        center && "self-center"
      )}
    >
      {avatar}
    </span>
  ) : null

  let layout: string
  let body: React.ReactNode
  if (!alone || !covered) {
    layout = cn("flex flex-col gap-2xl", center && "tablet:items-center tablet:gap-3xl")
    body = (
      <>
        {breadcrumb}
        {photo}
        {row}
      </>
    )
  } else if (center) {
    // Màn hẹp: breadcrumb bên trái avatar, ngay dưới ảnh bìa. Màn rộng: dưới cùng; thứ tự trong HTML theo màn rộng.
    layout =
      "grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] gap-y-2xl tablet:flex tablet:flex-col tablet:items-center tablet:gap-3xl"
    body = (
      <>
        {photo}
        {row}
        {breadcrumb != null ? (
          <div className="col-start-1 row-start-1 mb-xl flex self-end pe-md tablet:mb-0 tablet:self-auto tablet:pe-0">
            {breadcrumb}
          </div>
        ) : null}
      </>
    )
  } else {
    // Màn hẹp: avatar và breadcrumb chung hàng đầu. Màn rộng: avatar đứng trái, phần còn lại thành cột.
    layout = "flex flex-wrap gap-2xl tablet:flex-nowrap tablet:gap-3xl"
    body = (
      <>
        {photo}
        <div className="contents tablet:flex tablet:min-w-0 tablet:flex-1 tablet:flex-col tablet:gap-2xl tablet:pt-4xl">
          {breadcrumb != null ? (
            <div className="-mb-xs flex min-w-0 flex-1 justify-end self-end tablet:mb-0 tablet:flex-none tablet:justify-start tablet:self-auto">
              {breadcrumb}
            </div>
          ) : null}
          {row}
        </div>
      </>
    )
  }

  if (!covered)
    return (
      <div
        data-slot="page-header"
        data-align={align}
        className={cn("w-full", layout, divider && "border-b border-secondary pb-2xl", className)}
        {...props}
      >
        {body}
      </div>
    )
  return (
    <div data-slot="page-header" data-align={align} className={cn("w-full", className)} {...props}>
      <div className="px-xs pt-xs">
        <div
          data-slot="page-header-cover"
          className="relative h-40 overflow-hidden rounded-xl bg-tertiary forced-edge tablet:h-60 [&>:first-child]:size-full [&>:first-child]:object-cover"
        >
          {cover}
        </div>
      </div>
      <div className="mx-auto w-full max-w-(--container-max-width-desktop) px-(--container-padding)">
        <div
          data-slot="page-header-content"
          className={cn(
            layout,
            !alone && (center ? "pt-3xl tablet:pt-5xl" : "pt-3xl tablet:pt-4xl"),
            divider && cn("border-b border-secondary pb-2xl", alone && center ? "tablet:pb-3xl" : "tablet:pb-4xl")
          )}
        >
          {body}
        </div>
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
      className={cn(
        // Khi in: tiêu đề không đứng một mình cuối tờ, nội dung của nó sang tờ sau thì nó sang theo.
        "flex w-full flex-col gap-3xl print:break-inside-avoid print:break-after-avoid",
        divider && !tabs && "border-b border-secondary pb-3xl",
        className
      )}
      {...props}
    >
      <div className="flex items-start gap-2xl">
        <div className="flex min-w-0 flex-1 flex-col gap-2xl tablet:flex-row tablet:flex-wrap tablet:items-start">
          <div data-slot="section-header-text" className="flex min-w-0 flex-1 flex-col gap-xxs tablet:basis-40">
            <Title
              data-slot="section-header-title"
              className={cn("font-semibold text-primary", size === "md" ? "text-lg tablet:text-xl" : "text-md")}
            >
              {asWritten(title)}
            </Title>
            {description != null ? (
              <p data-slot="section-header-description" className="text-sm text-tertiary">
                {asWritten(description)}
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
