"use client"

import * as React from "react"
import AlertWarningIcon from "@healing-icons/react/outline/alert-warning"
import CheckIcon from "@healing-icons/react/outline/check"

import { localeDigits } from "@/registry/healing/lib/digits"
import { asWritten } from "@/registry/healing/lib/inline-text"
import { useLabels, useLocale } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"

const LABELS = {
  nav: "Progress",
  complete: "completed",
  incomplete: "not started",
  error: "error",
  step: (current: number, total: number) => `Step ${current} of ${total}`,
}

type StepsLayout = "horizontal" | "vertical" | "line" | "inline" | "minimal"
type StepsIndicator = "dot" | "number" | "icon"
type StepsSize = "sm" | "md"
type StepStatus = "incomplete" | "complete" | "current" | "error"

type StepsContextValue = {
  layout: StepsLayout
  indicator: StepsIndicator
  size: StepsSize
  connected: boolean
  statusText: Record<Exclude<StepStatus, "current">, string>
}

const StepsContext = React.createContext<StepsContextValue>({
  layout: "horizontal",
  indicator: "dot",
  size: "sm",
  connected: true,
  statusText: LABELS,
})

// Vị trí bước do Steps gắn vào (cloneElement); không phải prop công khai.
type StepPosition = { index: number; total: number; status: StepStatus }

type StepsProps = Omit<React.ComponentProps<"ol">, "children"> & {
  /**
   * horizontal (mặc định, icons-centered): icon trên, chữ canh giữa; dưới 768 px xếp dọc.
   * vertical (icons-with-text): icon trái, đường nối dọc; có thể đặt nội dung form trong bước.
   * line (text-with-line): thanh 4 px trên chữ. inline (align-left): icon, tiêu đề, đường nối một hàng.
   * minimal (minimal-icons-connected): chỉ icon nối nhau, tiêu đề ẩn cho trình đọc màn hình.
   */
  layout?: StepsLayout
  /** dot (type check: chấm, dấu tích), number (số), icon (featured icon, truyền icon ở Step). line bỏ qua. */
  indicator?: StepsIndicator
  /** sm (mặc định): icon 24, chữ Text sm. md: icon 32, chữ Text md. */
  size?: StepsSize
  /** Chỉ số bước hiện tại (0 là bước đầu): bước trước là complete, bước này current, sau là incomplete. */
  current?: number
  /**
   * Chỉ layout minimal: true (mặc định, Figma minimal-icons-connected) nối các icon bằng đường kẻ, giãn hết chiều ngang;
   * false (Figma minimal-icons) bỏ đường nối, icon cách 12 (md 16), canh giữa, có dòng "Step n of tổng" phía trước.
   */
  connected?: boolean
  /** Dòng tiến độ của minimal không nối. Mặc định (n, total) => `Step ${n} of ${total}`. */
  progressLabel?: (current: number, total: number) => React.ReactNode
  /** Chữ ẩn cho trình đọc màn hình theo trạng thái. */
  statusText?: Partial<StepsContextValue["statusText"]>
  children: React.ReactNode
}

/**
 * Các bước của một quy trình (đăng ký, thanh toán, onboarding). Danh sách có thứ tự (ol); bước hiện tại aria-current="step";
 * bước khác có chữ ẩn "completed", "not started" hoặc "error". Đặt aria-label (mặc định "Progress").
 */
function Steps({
  layout = "horizontal",
  indicator = "dot",
  size = "sm",
  current,
  connected = true,
  progressLabel,
  statusText,
  className,
  style,
  children,
  "aria-label": ariaLabel,
  ...props
}: StepsProps) {
  const labels = useLabels("steps", LABELS)
  const items = React.Children.toArray(children).filter(
    React.isValidElement
  ) as React.ReactElement<StepProps & { __position?: StepPosition }>[]
  const total = items.length
  const value = React.useMemo<StepsContextValue>(
    () => ({
      layout,
      indicator,
      size,
      connected: layout !== "minimal" || connected,
      statusText: {
        complete: statusText?.complete ?? labels.complete,
        incomplete: statusText?.incomplete ?? labels.incomplete,
        error: statusText?.error ?? labels.error,
      },
    }),
    [layout, indicator, size, connected, statusText, labels]
  )
  const compact = layout === "minimal" && !connected
  const gap = size === "md" ? "gap-2xl" : "gap-xl"

  const list = (
    <ol
      data-slot="steps"
      data-layout={layout}
      data-size={size}
      aria-label={ariaLabel ?? labels.nav}
      className={cn(
        "flex w-full min-w-0",
        // Figma icons-centered: khung bước rộng 1008 canh giữa (4 bước 252); đổi bằng className (ví dụ bỏ giới hạn rộng).
        layout === "horizontal" && "flex-col tablet:mx-auto tablet:max-w-252 tablet:flex-row",
        layout === "vertical" && "flex-col",
        layout === "line" && "flex-col gap-3xl tablet:flex-row tablet:gap-2xl",
        // Figma align-left: hàng canh trái, đường nối 144. Khung hẹp hơn thì các đường nối cùng ngắn lại (tối thiểu 16),
        // tiêu đề giữ nguyên một dòng cho tới khi hết chỗ.
        layout === "inline" &&
          "flex-col gap-xl tablet:grid tablet:w-fit tablet:max-w-full tablet:grid-cols-[repeat(var(--steps-gaps),auto_minmax(1rem,1fr))_auto] tablet:gap-md",
        layout === "minimal" && "items-center justify-center",
        compact && ["w-auto", gap],
        !compact && className
      )}
      style={
        layout === "inline"
          ? ({ "--steps-gaps": total - 1, ...style } as React.CSSProperties)
          : style
      }
      {...props}
    >
      {items.map((child, index) => {
        const auto: StepStatus =
          current === undefined
            ? "incomplete"
            : index < current
              ? "complete"
              : index === current
                ? "current"
                : "incomplete"
        return React.cloneElement(child, {
          key: child.key ?? index,
          __position: { index, total, status: child.props.status ?? auto },
        })
      })}
    </ol>
  )

  return (
    <StepsContext.Provider value={value}>
      {compact ? (
        <div
          data-slot="steps-compact"
          className={cn(
            "flex w-full min-w-0 items-center justify-center",
            gap,
            className
          )}
        >
          <span
            data-slot="steps-progress"
            className="shrink-0 text-sm font-medium text-secondary"
          >
            {(progressLabel ?? labels.step)(Math.min((current ?? 0) + 1, total), total)}
          </span>
          {list}
        </div>
      ) : (
        list
      )}
    </StepsContext.Provider>
  )
}

const TITLE = { sm: "text-sm font-semibold", md: "text-md font-semibold" }
const DESCRIPTION = { sm: "text-sm", md: "text-md" }
const TITLE_COLOR: Record<StepStatus, string> = {
  incomplete: "text-secondary",
  complete: "text-secondary",
  current: "text-brand-secondary",
  error: "text-error-primary",
}
const DESCRIPTION_COLOR: Record<StepStatus, string> = {
  incomplete: "text-tertiary",
  complete: "text-tertiary",
  current: "text-brand-tertiary",
  error: "text-tertiary",
}

/** Ô tròn chỉ trạng thái: chấm, số, dấu tích, cảnh báo hoặc featured icon. */
function StepIndicator({
  status,
  index,
  icon,
}: {
  status: StepStatus
  index: number
  icon?: React.ReactNode
}) {
  const { indicator, size } = React.useContext(StepsContext)
  const locale = useLocale()
  const md = size === "md"

  if (indicator === "icon") {
    return (
      <span
        aria-hidden="true"
        data-slot="step-indicator"
        className={cn(
          "flex shrink-0 items-center justify-center rounded-full",
          md ? "size-12 [&_svg]:size-6" : "size-10 [&_svg]:size-5",
          status === "current"
            ? "bg-utility-brand-100 text-utility-brand-600 forced-highlight"
            : status === "error"
              ? "bg-utility-red-100 text-utility-red-600 forced-edge"
              : "bg-primary inset-ring inset-ring-(--color-border-primary)",
          status === "complete" && "text-fg-secondary",
          status === "incomplete" && "text-fg-quaternary"
        )}
      >
        {icon}
      </span>
    )
  }

  const glyph = md ? "size-4" : "size-3"
  return (
    <span
      aria-hidden="true"
      suppressHydrationWarning
      data-slot="step-indicator"
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full font-semibold",
        md ? "size-8 text-sm" : "size-6 text-xs",
        status === "incomplete" &&
          (indicator === "number"
            ? "bg-primary text-quaternary inset-ring inset-ring-(--color-border-secondary)"
            : cn(
                "bg-primary inset-ring-(--color-border-primary)",
                md ? "inset-ring-2" : "inset-ring-[1.5px]"
              )),
        status === "complete" && "bg-brand-solid text-fg-on-brand-solid forced-highlight",
        // relative: vòng quanh bước hiện tại nằm trên đường nối, không bị nửa sau của đường nối cắt ngang.
        status === "current" &&
          "relative bg-brand-solid text-fg-on-brand-solid shadow-focus-ring forced-highlight",
        status === "error" && "bg-error-solid text-fg-white"
      )}
    >
      {status === "complete" ? (
        <CheckIcon className={glyph} />
      ) : status === "error" ? (
        <AlertWarningIcon className={glyph} />
      ) : indicator === "number" ? (
        localeDigits(index + 1, locale)
      ) : (
        <span
          className={cn(
            "rounded-full",
            md ? "size-2.5" : "size-2",
            status === "current" ? "bg-fg-on-brand-solid" : "bg-fg-quaternary"
          )}
        />
      )}
    </span>
  )
}

/** Đường nối giữa hai bước: brand khi đã qua, border-secondary khi chưa tới. */
function Connector({ done, className }: { done: boolean; className?: string }) {
  return (
    <span
      aria-hidden="true"
      data-slot="step-connector"
      className={cn(
        "rounded-full",
        done ? "bg-fg-brand-primary" : "bg-(--color-border-secondary)",
        className
      )}
    />
  )
}

type StepProps = Omit<React.ComponentProps<"li">, "title"> & {
  /** Tiêu đề bước. */
  title: React.ReactNode
  /** Mô tả ngắn dưới tiêu đề. */
  description?: React.ReactNode
  /** Ghi đè trạng thái tính từ `current` của Steps. */
  status?: StepStatus
  /** Icon cho indicator="icon" (featured icon), ví dụ <UserIcon />. */
  icon?: React.ReactNode
  /** Nội dung dưới mô tả (layout vertical): ô nhập, nút Tiếp tục của bước hiện tại. */
  children?: React.ReactNode
}

/** Một bước. Trạng thái: incomplete, complete, current (aria-current="step"), error. */
function Step({
  title,
  description,
  status: _status,
  icon,
  children,
  className,
  ...props
}: StepProps) {
  const { __position: position, ...rest } = props as typeof props & {
    __position?: StepPosition
  }
  const { layout, indicator, size, connected, statusText } = React.useContext(StepsContext)
  const { index = 0, total = 1, status = "incomplete" } = position ?? {}
  void _status
  const first = index === 0
  const last = index === total - 1
  const reached = status === "complete" || status === "current"

  const hidden = status !== "current" && (
    <span className="sr-only">{`, ${statusText[status]}`}</span>
  )
  const text = (
    <div data-slot="step-text" className="flex min-w-0 flex-col">
      <span
        data-slot="step-title"
        className={cn(TITLE[size], TITLE_COLOR[status])}
      >
        {asWritten(title)}
        {hidden}
      </span>
      {description && (
        <span
          data-slot="step-description"
          className={cn(DESCRIPTION[size], DESCRIPTION_COLOR[status])}
        >
          {asWritten(description)}
        </span>
      )}
      {children && <div className="mt-xl">{children}</div>}
    </div>
  )

  const li = (cls: string, content: React.ReactNode) => (
    <li
      data-slot="step"
      data-status={status}
      aria-current={status === "current" ? "step" : undefined}
      // relative: chữ ẩn (sr-only, absolute) nằm trong bước, không kéo dài trang khi danh sách ở trong khung cuộn.
      className={cn("relative print:break-inside-avoid", cls, className)}
      {...rest}
    >
      {content}
    </li>
  )

  if (layout === "line") {
    return li(
      cn(
        "min-w-0 flex-1 border-t-4 max-tablet:print:basis-auto", size === "md" ? "pt-xl" : "pt-md",
        // Tương phản cao: vạch rỗng (hai nét mảnh) cho bước chưa tới, vạch đặc cho bước đã qua.
        status === "incomplete" && "border-t-(--color-bg-quaternary) forced-colors:border-double forced-colors:border-t-[CanvasText]",
        reached && "border-t-(--color-fg-brand-primary-alt)",
        status === "error" && "border-t-(--color-border-error)"
      ),
      text
    )
  }

  if (layout === "inline") {
    return li(
      cn(
        "flex min-w-0 items-center tablet:grid tablet:grid-cols-subgrid",
        !last && "tablet:col-span-2"
      ),
      <>
        <span className="flex min-w-0 items-center gap-md">
          <StepIndicator status={status} index={index} icon={icon} />
          <span className={cn("min-w-0", TITLE[size], TITLE_COLOR[status])}>
            {asWritten(title)}
            {hidden}
          </span>
        </span>
        {!last && (
          <Connector
            done={status === "complete"}
            // Khối 144 trong ::before chỉ để giữ chỗ (bề rộng mong muốn); đường nối thật rộng theo cột.
            className="hidden h-0.5 overflow-hidden before:block before:w-36 tablet:block"
          />
        )}
      </>
    )
  }

  if (layout === "minimal") {
    return li(
      cn("flex min-w-0 items-center"),
      <>
        <StepIndicator status={status} index={index} icon={icon} />
        <span className="sr-only">
          {title}
          {status === "current" ? "" : `, ${statusText[status]}`}
        </span>
        {connected && !last && (
          <Connector
            done={status === "complete"}
            // Figma minimal-icons-connected: đường nối sát icon, rộng 50 (md 52), cả cụm canh giữa; khung hẹp thì ngắn lại.
            className={cn("h-0.5 min-w-0 rounded-none", size === "md" ? "w-13" : "w-12.5")}
          />
        )}
      </>
    )
  }

  // vertical, và horizontal dưới 768 px: icon trái, đường nối dọc; horizontal từ 768 px: icon trên, chữ canh giữa.
  const horizontal = layout === "horizontal"
  return li(
    cn(
      size === "md" ? "flex gap-2xl" : "flex gap-xl",
      horizontal &&
        "tablet:min-w-0 tablet:flex-1 tablet:flex-col tablet:items-center tablet:text-center"
    ),
    <>
      <div
        data-slot="step-rail"
        className={cn(
          // Đường nối dọc dừng cách icon kế 4 (md 6) như Figma.
          "flex flex-col items-center",
          size === "md" && indicator !== "icon" ? "gap-sm pb-sm" : "gap-xs pb-xs",
          // Bước cuối không có đường nối: rãnh chỉ cao bằng icon (tablet horizontal vẫn giữ chỗ).
          last && "pb-0",
          horizontal && "tablet:flex-row tablet:gap-0 tablet:self-stretch tablet:pb-0"
        )}
      >
        {horizontal && (
          <Connector
            done={reached}
            className={cn(
              // Đầu phẳng: hai nửa của hai bước cạnh nhau liền thành một đường.
              "hidden h-0.5 flex-1 rounded-none tablet:block",
              first && "tablet:invisible"
            )}
          />
        )}
        <StepIndicator status={status} index={index} icon={icon} />
        <Connector
          done={status === "complete"}
          className={cn(
            "w-0.5 flex-1",
            last && (horizontal ? "hidden tablet:block tablet:invisible" : "hidden"),
            horizontal && "tablet:h-0.5 tablet:w-auto tablet:rounded-none",
            horizontal && last && "tablet:invisible"
          )}
        />
      </div>
      <div
        className={cn(
          "min-w-0",
          // Figma icons-with-text: chữ cách đỉnh 2 (md 4), featured icon 0; đáy 24 (md, featured icon 32).
          indicator === "icon" ? "pt-0" : size === "md" ? "pt-xs" : "pt-xxs",
          !last && (size === "md" || indicator === "icon" ? "pb-5xl" : "pb-4xl"),
          horizontal && "tablet:w-full tablet:px-xs tablet:pt-0 tablet:pb-0",
          horizontal && size === "md" && "tablet:[&_[data-slot=step-text]]:gap-xxs"
        )}
      >
        {text}
      </div>
    </>
  )
}

export { Step, Steps }
export type {
  StepProps,
  StepsIndicator,
  StepsLayout,
  StepsProps,
  StepsSize,
  StepStatus,
}
