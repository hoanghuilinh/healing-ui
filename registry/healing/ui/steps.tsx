"use client"

import * as React from "react"
import { AlertWarningIcon, CheckIcon } from "@healing-icons/react"

import { cn } from "@/registry/healing/lib/utils"

type StepsLayout = "horizontal" | "vertical" | "line" | "inline" | "minimal"
type StepsIndicator = "dot" | "number" | "icon"
type StepsSize = "sm" | "md"
type StepStatus = "incomplete" | "complete" | "current" | "error"

type StepsContextValue = {
  layout: StepsLayout
  indicator: StepsIndicator
  size: StepsSize
  statusText: Record<Exclude<StepStatus, "current">, string>
}

const StepsContext = React.createContext<StepsContextValue>({
  layout: "horizontal",
  indicator: "dot",
  size: "sm",
  statusText: { complete: "Đã xong", incomplete: "Chưa bắt đầu", error: "Có lỗi" },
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
  /** Chữ ẩn cho trình đọc màn hình theo trạng thái. */
  statusText?: Partial<StepsContextValue["statusText"]>
  children: React.ReactNode
}

/**
 * Các bước của một quy trình (đăng ký, thanh toán, onboarding). Danh sách có thứ tự (ol); bước hiện tại aria-current="step";
 * bước khác có chữ ẩn "Đã xong", "Chưa bắt đầu" hoặc "Có lỗi". Đặt aria-label (mặc định "Tiến trình").
 */
function Steps({
  layout = "horizontal",
  indicator = "dot",
  size = "sm",
  current,
  statusText,
  className,
  children,
  "aria-label": ariaLabel = "Tiến trình",
  ...props
}: StepsProps) {
  const items = React.Children.toArray(children).filter(React.isValidElement) as React.ReactElement<
    StepProps & { __position?: StepPosition }
  >[]
  const total = items.length
  const value = React.useMemo<StepsContextValue>(
    () => ({
      layout,
      indicator,
      size,
      statusText: { complete: "Đã xong", incomplete: "Chưa bắt đầu", error: "Có lỗi", ...statusText },
    }),
    [layout, indicator, size, statusText]
  )

  return (
    <StepsContext.Provider value={value}>
      <ol
        data-slot="steps"
        data-layout={layout}
        data-size={size}
        aria-label={ariaLabel}
        className={cn(
          "flex w-full min-w-0",
          layout === "horizontal" && "flex-col tablet:flex-row",
          layout === "vertical" && "flex-col",
          layout === "line" && "flex-col gap-2xl tablet:flex-row",
          layout === "inline" && "flex-col gap-xl tablet:flex-row tablet:items-center tablet:gap-md",
          layout === "minimal" && "items-center",
          className
        )}
        {...props}
      >
        {items.map((child, index) => {
          const auto: StepStatus =
            current === undefined ? "incomplete" : index < current ? "complete" : index === current ? "current" : "incomplete"
          return React.cloneElement(child, {
            key: child.key ?? index,
            __position: { index, total, status: child.props.status ?? auto },
          })
        })}
      </ol>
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
function StepIndicator({ status, index, icon }: { status: StepStatus; index: number; icon?: React.ReactNode }) {
  const { indicator, size } = React.useContext(StepsContext)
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
            ? "bg-utility-brand-100 text-utility-brand-600"
            : status === "error"
              ? "bg-utility-red-100 text-utility-red-600"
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
      data-slot="step-indicator"
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full font-semibold",
        md ? "size-8 text-sm" : "size-6 text-xs",
        status === "incomplete" &&
          (indicator === "number"
            ? "bg-primary text-quaternary inset-ring inset-ring-(--color-border-secondary)"
            : cn("bg-primary inset-ring-(--color-border-primary)", md ? "inset-ring-2" : "inset-ring-[1.5px]")),
        status === "complete" && "bg-brand-solid text-fg-on-brand-solid",
        status === "current" && "bg-brand-solid text-fg-on-brand-solid shadow-focus-ring",
        status === "error" && "bg-error-solid text-fg-white"
      )}
    >
      {status === "complete" ? (
        <CheckIcon className={glyph} />
      ) : status === "error" ? (
        <AlertWarningIcon className={glyph} />
      ) : indicator === "number" ? (
        index + 1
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
      className={cn("rounded-full", done ? "bg-fg-brand-primary" : "bg-(--color-border-secondary)", className)}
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
function Step({ title, description, status: _status, icon, children, className, ...props }: StepProps) {
  const { __position: position, ...rest } = props as typeof props & { __position?: StepPosition }
  const { layout, size, statusText } = React.useContext(StepsContext)
  const { index = 0, total = 1, status = "incomplete" } = position ?? {}
  void _status
  const first = index === 0
  const last = index === total - 1
  const reached = status === "complete" || status === "current"

  const hidden = status !== "current" && <span className="sr-only">{`, ${statusText[status]}`}</span>
  const text = (
    <div data-slot="step-text" className="flex min-w-0 flex-col">
      <span data-slot="step-title" className={cn(TITLE[size], TITLE_COLOR[status])}>
        {title}
        {hidden}
      </span>
      {description && (
        <span data-slot="step-description" className={cn(DESCRIPTION[size], DESCRIPTION_COLOR[status])}>
          {description}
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
      className={cn(cls, className)}
      {...rest}
    >
      {content}
    </li>
  )

  if (layout === "line") {
    return li(
      cn(
        "flex-1 border-t-4 pt-xl",
        status === "incomplete" && "border-t-(--color-bg-quaternary)",
        reached && "border-t-(--color-fg-brand-primary-alt)",
        status === "error" && "border-t-(--color-border-error)"
      ),
      text
    )
  }

  if (layout === "inline") {
    return li(
      cn("flex items-center gap-md", !last && "tablet:flex-1"),
      <>
        <StepIndicator status={status} index={index} icon={icon} />
        <span className={cn("shrink-0", TITLE[size], TITLE_COLOR[status])}>
          {title}
          {hidden}
        </span>
        {!last && <Connector done={status === "complete"} className="hidden h-0.5 min-w-4 flex-1 tablet:block" />}
      </>
    )
  }

  if (layout === "minimal") {
    return li(
      cn("flex items-center", !last && "flex-1"),
      <>
        <StepIndicator status={status} index={index} icon={icon} />
        <span className="sr-only">
          {title}
          {status === "current" ? "" : `, ${statusText[status]}`}
        </span>
        {!last && <Connector done={status === "complete"} className="mx-xs h-0.5 flex-1" />}
      </>
    )
  }

  // vertical, và horizontal dưới 768 px: icon trái, đường nối dọc; horizontal từ 768 px: icon trên, chữ canh giữa.
  const horizontal = layout === "horizontal"
  return li(
    cn("flex gap-xl", horizontal && "tablet:flex-1 tablet:flex-col tablet:items-center tablet:text-center"),
    <>
      <div
        data-slot="step-rail"
        className={cn("flex flex-col items-center gap-xs", horizontal && "tablet:flex-row tablet:gap-0 tablet:self-stretch")}
      >
        {horizontal && (
          <Connector done={reached} className={cn("hidden h-0.5 flex-1 tablet:block", first && "tablet:invisible")} />
        )}
        <StepIndicator status={status} index={index} icon={icon} />
        <Connector
          done={status === "complete"}
          className={cn(
            "w-0.5 flex-1",
            last && "invisible",
            horizontal && "tablet:h-0.5 tablet:w-auto",
            horizontal && last && "tablet:invisible"
          )}
        />
      </div>
      <div className={cn("pt-xxs", !last && "pb-4xl", horizontal && "tablet:px-md tablet:pt-0 tablet:pb-0")}>{text}</div>
    </>
  )
}

export { Step, Steps }
export type { StepProps, StepsIndicator, StepsLayout, StepsProps, StepsSize, StepStatus }
