"use client"

import * as React from "react"
import ArrowDownIcon from "@healing-icons/react/outline/arrow-down"
import ArrowUpIcon from "@healing-icons/react/outline/arrow-up"
import ChartColumnIcon from "@healing-icons/react/outline/chart-column"
import MagnifierSlashIcon from "@healing-icons/react/outline/magnifier-slash"
import TriangleWarningIcon from "@healing-icons/react/outline/triangle-warning"

import {
  type ChartTextProps,
  useChartText,
} from "@/registry/healing/lib/chart-text"
import { asWritten } from "@/registry/healing/lib/inline-text"
import { cn } from "@/registry/healing/lib/utils"
import { Badge } from "@/registry/healing/ui/badge"
import { Button } from "@/registry/healing/ui/button"
import { Card, CardDescription, CardTitle } from "@/registry/healing/ui/card"
import {
  EmptyState,
  EmptyStateContent,
  EmptyStateDescription,
  EmptyStateHeader,
  EmptyStateMedia,
  EmptyStateTitle,
} from "@/registry/healing/ui/empty-state"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { Skeleton } from "@/registry/healing/ui/skeleton"

// Chart card theo Figma 17062:3959 (docs/mapping/chart.md).
// Khung thẻ cho một biểu đồ: tiêu đề, chọn kỳ, menu, số KPI, vùng nội dung cùng chiều cao ở mọi state.

type ChartCardState = "default" | "loading" | "empty" | "error" | "no-results"

type ChartCardProps = Omit<React.ComponentProps<"section">, "title"> & {
  title: React.ReactNode
  /** Cấp heading của tiêu đề. Mặc định 3. */
  level?: 2 | 3 | 4 | 5 | 6
  description?: React.ReactNode
  /** Icon 20 trước tiêu đề. */
  icon?: React.ReactNode
  /** Chọn kỳ, thường là SegmentedControl; dưới 768 xuống dòng riêng. */
  period?: React.ReactNode
  /** Nút góc phải: menu, mở báo cáo (IconButton, ButtonUtility). */
  action?: React.ReactNode
  /** Số KPI trên biểu đồ. */
  value?: React.ReactNode
  /** Mức đổi, kèm dấu + hoặc −. positive mặc định: tăng là tốt; đặt positive={false} khi xấu đi. */
  delta?: { value: string; direction: "up" | "down"; positive?: boolean }
  /** Câu so sánh cạnh mức đổi, ví dụ "vs last period". */
  note?: React.ReactNode
  /** Nguồn dữ liệu, giờ cập nhật. */
  footer?: React.ReactNode
  /** Chiều cao tối thiểu của vùng nội dung, px. Mặc định 294 (dưới 768 là 254); đặt nhỏ hơn cho nội dung thấp như Bar list, phễu ngang. */
  contentMinHeight?: number
  /** Lấy từ trạng thái truy vấn: đang tải, lỗi, rỗng, lọc không ra kết quả. */
  state?: ChartCardState
  /** Nút Try again khi state="error". */
  onRetry?: () => void
  /** Nút Clear filters khi state="no-results". */
  onClearFilters?: () => void
  /** Đổi tiêu đề, mô tả của state đang hiện. */
  message?: { title?: React.ReactNode; description?: React.ReactNode }
  /** Đổi chữ có sẵn (tiếng Anh). Dùng chung bộ chữ với các biểu đồ. */
  labels?: ChartTextProps["labels"]
}

const MESSAGE = {
  empty: {
    icon: ChartColumnIcon,
    title: "emptyTitle",
    description: "emptyText",
  },
  error: {
    icon: TriangleWarningIcon,
    title: "errorTitle",
    description: "errorText",
  },
  "no-results": {
    icon: MagnifierSlashIcon,
    title: "noResultsTitle",
    description: "noResultsText",
  },
} as const

// Chiều cao cột của khung chờ, tính theo phần trăm vùng nội dung (Figma Skeleton 90 đến 200 trên 190).
const BARS = [47, 63, 53, 79, 68, 84, 58, 74, 95, 63, 79, 100]

/** Thẻ biểu đồ. Vùng nội dung giữ cùng chiều cao giữa các state nên bố cục không nhảy. */
function ChartCard({
  title,
  level = 3,
  description,
  icon,
  period,
  action,
  value,
  delta,
  note,
  footer,
  contentMinHeight,
  state = "default",
  onRetry,
  onClearFilters,
  message,
  labels,
  className,
  children,
  ...props
}: ChartCardProps) {
  const id = React.useId()
  const contentRef = React.useRef<HTMLDivElement>(null)
  const names = useChartText({ labels }).labels
  const good = delta?.positive ?? delta?.direction === "up"
  const DeltaIcon = delta?.direction === "down" ? ArrowDownIcon : ArrowUpIcon
  const info =
    state === "default" || state === "loading" ? null : MESSAGE[state]
  /** Nút vừa bấm mất đi khi state đổi: đưa focus về vùng nội dung trước, không để rơi về đầu trang. */
  function act(run: () => void) {
    contentRef.current?.focus({ preventScroll: true })
    run()
  }
  return (
    <section
      data-slot="chart-card"
      data-state={state}
      aria-labelledby={id}
      aria-busy={state === "loading" || undefined}
      className={cn("min-w-0 print:break-inside-avoid", className)}
      {...props}
    >
      {/* Dưới 768 như Card size sm (padding 16, bo 12). Viền nằm trong padding (khác Card), như Figma. overflow-visible để tooltip vượt được mép thẻ. */}
      <Card
        size="lg"
        className="h-full gap-3xl overflow-visible p-[calc(var(--card-pad)-var(--card-bw))] max-tablet:rounded-xl max-tablet:[--card-pad:16px]"
      >
        {/* Tiêu đề giữ đủ chỗ cho từ dài nhất của nó; không đủ thì period xuống dòng dưới. */}
        <div className="flex flex-wrap items-start gap-x-xl gap-y-3xl">
          <div className="flex max-w-full flex-1 flex-col">
            <div className="flex items-start gap-md">
              {icon && (
                <span
                  aria-hidden
                  className="flex shrink-0 pt-xxs text-fg-secondary [&_svg]:size-5"
                >
                  {icon}
                </span>
              )}
              <CardTitle id={id} level={level}>
                {title}
              </CardTitle>
            </div>
            {description && <CardDescription>{description}</CardDescription>}
          </div>
          {period && (
            <div className="max-w-full shrink-0 max-tablet:order-last max-tablet:basis-full">
              {period}
            </div>
          )}
          {action && <div className="flex shrink-0 items-center">{action}</div>}
        </div>
        {value != null && (
          <div className="flex flex-wrap items-baseline gap-x-md gap-y-xs">
            <span className="text-display-xs font-semibold text-primary">
              {asWritten(value)}
            </span>
            {delta && (
              <Badge
                type="soft"
                size="sm"
                color={good ? "success" : "error"}
                iconLeading={<DeltaIcon />}
              >
                {delta.value}
              </Badge>
            )}
            {note && (
              <span className="min-w-0 text-sm text-tertiary">
                {asWritten(note)}
              </span>
            )}
          </div>
        )}
        <div
          ref={contentRef}
          data-slot="chart-card-content"
          tabIndex={-1}
          // Dưới 768 biểu đồ trong thẻ thấp hơn khi đứng riêng 32 px (Figma: vùng nội dung 222, từ 768 là 294).
          className="flex min-h-[222px] flex-1 flex-col outline-none max-tablet:[--chart-height-small:190px] tablet:min-h-[294px]"
          style={{ minHeight: contentMinHeight }}
        >
          {/* Có sẵn từ đầu nên trình đọc màn hình đọc được lúc state đổi; biểu đồ nằm ngoài để không đọc cả bảng số. */}
          <div
            role="status"
            className={state === "default" ? undefined : "flex flex-1 flex-col"}
          >
            {state === "loading" && (
              <div className="flex flex-1 flex-col justify-end gap-md">
                <span className="sr-only">{names.loading}</span>
                <div
                  aria-hidden
                  className="flex h-40 items-end gap-md tablet:h-[190px]"
                >
                  {BARS.map((height, i) => (
                    <Skeleton
                      key={i}
                      shape="rectangle"
                      className="w-auto flex-1 rounded-xs max-tablet:nth-[n+10]:hidden"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
                <Skeleton shape="line" className="h-3 w-full" />
              </div>
            )}
            {info && (
              <EmptyState className="my-auto gap-xl">
                <EmptyStateHeader>
                  <EmptyStateMedia className="mb-md">
                    <FeaturedIcon
                      type="soft"
                      size="md"
                      color={state === "error" ? "error" : "gray"}
                    >
                      <info.icon />
                    </FeaturedIcon>
                  </EmptyStateMedia>
                  <EmptyStateTitle as="p" className="text-sm">
                    {message?.title ?? names[info.title]}
                  </EmptyStateTitle>
                  <EmptyStateDescription>
                    {message?.description ?? names[info.description]}
                  </EmptyStateDescription>
                </EmptyStateHeader>
                {state === "error" && onRetry && (
                  <EmptyStateContent className="w-auto">
                    <Button
                      size="sm"
                      hierarchy="secondary"
                      onClick={() => act(onRetry)}
                    >
                      {names.retry}
                    </Button>
                  </EmptyStateContent>
                )}
                {state === "no-results" && onClearFilters && (
                  <EmptyStateContent className="w-auto">
                    <Button
                      size="sm"
                      hierarchy="tertiary"
                      onClick={() => act(onClearFilters)}
                    >
                      {names.clearFilters}
                    </Button>
                  </EmptyStateContent>
                )}
              </EmptyState>
            )}
          </div>
          {state === "default" && children}
        </div>
        {footer && (
          <div className="text-xs text-quaternary">{asWritten(footer)}</div>
        )}
      </Card>
    </section>
  )
}

export { ChartCard }
export type { ChartCardProps, ChartCardState }
