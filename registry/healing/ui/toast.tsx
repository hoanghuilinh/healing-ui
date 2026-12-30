"use client"

import * as React from "react"
import CircleCheckFillIcon from "@healing-icons/react/fill/circle-check"
import CircleInfoFillIcon from "@healing-icons/react/fill/circle-info"
import CircleWarningFillIcon from "@healing-icons/react/fill/circle-warning"
import Sparkle2FillIcon from "@healing-icons/react/fill/sparkle-2"
import TriangleWarningFillIcon from "@healing-icons/react/fill/triangle-warning"
import CircleCheckIcon from "@healing-icons/react/outline/circle-check"
import CircleInfoIcon from "@healing-icons/react/outline/circle-info"
import CircleWarningIcon from "@healing-icons/react/outline/circle-warning"
import CloudUploadIcon from "@healing-icons/react/outline/cloud-upload"
import CubeIcon from "@healing-icons/react/outline/cube"
import XmarkIcon from "@healing-icons/react/outline/xmark"
import { Toaster as Sonner, toast as sonnerToast, type ExternalToast, type ToasterProps as SonnerProps } from "sonner"

import { localePercent } from "@/registry/healing/lib/digits"
import { useLabels, useLocale } from "@/registry/healing/lib/labels"
import { asWritten, SHARE_ROW } from "@/registry/healing/lib/inline-text"
import { usePortalDir } from "@/registry/healing/lib/rtl"
import { cn } from "@/registry/healing/lib/utils"
import { ButtonRoot } from "@/registry/healing/ui/button-root"
import { CloseButton } from "@/registry/healing/ui/close-button"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { Link } from "@/registry/healing/ui/link"
import { Progress } from "@/registry/healing/ui/progress"
import { SpinnerGraphic } from "@/registry/healing/ui/spinner"

// Figma: Toast (13766:2045), 5 intent × 4 style × 3 size. Bảng ánh xạ: docs/mapping/toast.md.
// Hàng đợi, vị trí, vuốt, dừng khi rê chuột hoặc focus, phím Alt+T: sonner. Giao diện: ToastView dựng theo Figma.

type ToastIntent = "neutral" | "information" | "error" | "warning" | "success"
type ToastVariant = "filled" | "dark" | "light" | "stroke"
type ToastSize = "sm" | "md" | "lg"

type ToastAction = { label: React.ReactNode; onClick?: (event: React.MouseEvent<HTMLElement>) => void; href?: string }

const ICON: Record<ToastIntent, React.ReactNode> = {
  neutral: <Sparkle2FillIcon />,
  information: <CircleInfoFillIcon />,
  error: <CircleWarningFillIcon />,
  warning: <TriangleWarningFillIcon />,
  success: <CircleCheckFillIcon />,
}

const SOLID: Record<ToastIntent, string> = {
  neutral: "bg-(--color-bg-secondary-solid)",
  information: "bg-(--color-bg-info-solid)",
  error: "bg-(--color-bg-error-solid)",
  warning: "bg-(--color-bg-warning-solid)",
  success: "bg-(--color-bg-success-solid)",
}
const SOFT_BG: Record<ToastIntent, string> = {
  neutral: "bg-(--color-bg-quaternary)",
  information: "bg-(--color-bg-info-secondary)",
  error: "bg-(--color-bg-error-secondary)",
  warning: "bg-(--color-bg-warning-secondary)",
  success: "bg-(--color-bg-success-secondary)",
}
// Icon trên nền tối (dark) và nền nhạt (light): *-secondary; trên nền trắng (stroke): *-primary.
const ICON_SECONDARY: Record<ToastIntent, string> = {
  neutral: "text-fg-secondary",
  information: "text-(--color-fg-info-secondary)",
  error: "text-(--color-fg-error-secondary)",
  warning: "text-(--color-fg-warning-secondary)",
  success: "text-(--color-fg-success-secondary)",
}
const ICON_PRIMARY: Record<ToastIntent, string> = {
  neutral: "text-fg-secondary",
  information: "text-(--color-fg-info-primary)",
  error: "text-(--color-fg-error-primary)",
  warning: "text-(--color-fg-warning-primary)",
  success: "text-(--color-fg-success-primary)",
}

function look(intent: ToastIntent, variant: ToastVariant) {
  switch (variant) {
    case "filled":
      return { box: SOLID[intent], text: "text-white", desc: "text-white", icon: "text-(--color-fg-white)", onDark: true }
    case "dark":
      return {
        box: "bg-(--color-bg-primary-solid)",
        text: "text-white",
        // Figma: mô tả text-white độ mờ 72% (dịu hơn tiêu đề trên nền tối).
        desc: "text-white opacity-72",
        icon: intent === "neutral" ? "text-fg-quaternary" : ICON_SECONDARY[intent],
        onDark: true,
      }
    case "light":
      return { box: SOFT_BG[intent], text: "text-primary", desc: "text-primary", icon: ICON_SECONDARY[intent], onDark: false }
    case "stroke":
      // Viền vẽ phía trong (inset-ring) như stroke inside của Figma: cao bằng các kiểu khác (32, 36).
      return { box: "bg-primary inset-ring inset-ring-(--color-border-secondary)", text: "text-primary", desc: "text-tertiary", icon: ICON_PRIMARY[intent], onDark: false }
  }
}

const SIZE: Record<ToastSize, { box: string; icon: string; title: string; link: "xs" | "sm" }> = {
  sm: { box: "min-h-8 items-center gap-md rounded-md px-md py-xs", icon: "[&>svg]:size-4", title: "text-xs", link: "xs" },
  md: { box: "min-h-9 items-center gap-md rounded-md px-md py-sm", icon: "[&>svg]:size-5", title: "text-sm", link: "sm" },
  lg: { box: "items-start gap-xl rounded-xl px-xl pt-xl pb-2xl", icon: "[&>svg]:size-5", title: "text-sm font-medium", link: "sm" },
}

// Thẻ nằm sau khi chồng toast đang thu gọn: cao bằng toast trên cùng, nội dung phủ bằng chính màu nền của thẻ, chỉ còn mép thẻ ló ra.
// Không có phần này thì thông báo cao nằm sau toast thấp sẽ lòi chữ ra dưới toast trên cùng (sonner chỉ ẩn nội dung của toast mặc định của nó).
const IN_STACK =
  "relative h-full overflow-clip transition-colors duration-(--duration-normal) motion-reduce:transition-none after:pointer-events-none after:absolute after:inset-px after:rounded-[inherit] after:bg-inherit after:opacity-0 after:transition-opacity after:duration-(--duration-slower) motion-reduce:after:transition-none in-[[data-front=false][data-expanded=false]]:min-h-0 in-[[data-front=false][data-expanded=false]]:after:opacity-100"

type ToastViewProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode
  /** Mô tả, chỉ hiện ở size lg. */
  description?: React.ReactNode
  /** neutral (mặc định) · information · error · warning · success. */
  intent?: ToastIntent
  /** filled (nền đặc theo intent, mặc định) · dark (nền tối) · light (nền nhạt) · stroke (nền trắng có viền). */
  variant?: ToastVariant
  /** sm (cao 32) · md (cao 36, thường dùng) · lg (có mô tả, hai hành động). Mặc định md. */
  size?: ToastSize
  /** Đổi icon (chỉ nên dùng với neutral); false để ẩn. */
  icon?: React.ReactNode | false
  /** Việc còn đang chạy: vòng quay thay icon (icon={false} thì vẫn không có gì), toast không tự ẩn. */
  loading?: boolean
  /** Hành động chính (Link): label, onClick hoặc href. */
  action?: ToastAction
  /** Hành động phụ, chỉ ở lg (thường "Bỏ qua"). */
  secondaryAction?: ToastAction
  /** Có hàm là hiện nút X. */
  onClose?: () => void
  /** Tên đọc nút X. Mặc định "Close notification". */
  closeLabel?: string
}

/** Nhãn dài thì xuống dòng trong phần của nút: cùng hàng với nội dung thì nhiều nhất nửa toast, hai nút một hàng thì chia nhau. */
function ActionLink({ action, size, onDark, soft, shared }: { action: ToastAction; size: "xs" | "sm"; onDark: boolean; soft: boolean; shared?: boolean }) {
  return (
    <Link
      size={size}
      hierarchy={onDark ? "white" : "gray"}
      href={action.href}
      onClick={action.onClick}
      // Nền nhạt (light): Link gray đổi sang text-secondary để đạt 4,5:1 ở chế độ tối (khác Figma có lý do).
      className={cn(shared ? SHARE_ROW : "max-w-1/2 shrink-0", soft && "text-secondary hover:text-primary")}
    >
      {action.label}
    </Link>
  )
}

const LABELS = { close: "Close notification", progress: "Progress", region: "Notifications" }

/** Hình một toast theo Figma. Gọi bằng toast(); dùng trực tiếp chỉ khi cần vẽ tĩnh (tài liệu, ảnh mẫu). */
function ToastView({
  title,
  description,
  intent = "neutral",
  variant = "filled",
  size = "md",
  icon,
  loading = false,
  action,
  secondaryAction,
  onClose,
  closeLabel,
  className,
  ...props
}: ToastViewProps) {
  const labels = useLabels("toast", LABELS)
  const l = look(intent, variant)
  const s = SIZE[size]
  const iconNode = icon === false ? null : loading ? <SpinnerGraphic size="inline" /> : (icon ?? ICON[intent])
  const close = onClose ? (
    <CloseButton
      size="3xs"
      variant={l.onDark ? "dark-background" : "base"}
      accessibleLabel={closeLabel ?? labels.close}
      onClick={onClose}
      // Nền nhạt (light): Figma đổi icon X sang fg-primary cho rõ trên nền màu.
      className={cn("shrink-0", variant === "light" && "text-fg-primary hover:text-fg-primary active:text-fg-primary")}
    />
  ) : null

  return (
    <div
      data-slot="toast"
      data-intent={intent}
      data-variant={variant}
      data-size={size}
      data-loading={loading ? "" : undefined}
      // Vùng của Toaster đã là aria-live polite; lỗi cần đọc ngay nên role alert.
      role={intent === "error" ? "alert" : undefined}
      className={cn("pointer-events-auto flex w-full shadow-xl forced-edge", l.box, s.box, className)}
      {...props}
    >
      {iconNode ? (
        <span aria-hidden className={cn("flex shrink-0", size === "lg" && "py-0", l.icon, s.icon)}>
          {iconNode}
        </span>
      ) : null}
      {size === "lg" ? (
        <div className="flex min-w-0 flex-1 flex-col gap-lg">
          <div className="flex flex-col gap-xs">
            <p data-slot="toast-title" className={cn(s.title, l.text)}>
              {asWritten(title)}
            </p>
            {description ? (
              <p data-slot="toast-description" className={cn("text-sm", l.desc)}>
                {asWritten(description)}
              </p>
            ) : null}
          </div>
          {action || secondaryAction ? (
            <div className="flex items-baseline gap-md">
              {action ? <ActionLink action={action} size="sm" onDark={l.onDark} soft={variant === "light"} shared /> : null}
              {action && secondaryAction ? (
                <span aria-hidden className={cn("text-sm font-medium", l.text)}>
                  ∙
                </span>
              ) : null}
              {secondaryAction ? <ActionLink action={secondaryAction} size="sm" onDark={l.onDark} soft={variant === "light"} shared /> : null}
            </div>
          ) : null}
        </div>
      ) : (
        <>
          <p data-slot="toast-title" className={cn("min-w-0 flex-1", s.title, l.text)}>
            {asWritten(title)}
          </p>
          {action ? <ActionLink action={action} size={s.link} onDark={l.onDark} soft={variant === "light"} /> : null}
        </>
      )}
      {close}
    </div>
  )
}

type ToastOptions = Omit<ToastViewProps, "title" | "onClose" | keyof React.HTMLAttributes<HTMLDivElement>> &
  Pick<ExternalToast, "id" | "duration" | "onDismiss" | "onAutoClose"> & {
    description?: React.ReactNode
    /** Hiện nút X (mặc định true). */
    closable?: boolean
  }

type ToastId = string | number
type ShowOptions = Pick<ExternalToast, "id" | "duration" | "onDismiss" | "onAutoClose"> & { className?: string }

// id của toast (nơi dùng đặt, hoặc tự sinh) → toast đang hiện của id đó. Đóng rồi thì lần gọi sau là một toast mới: sonner gỡ toast theo id
// 200 ms sau khi đóng, nên hiện lại đúng id ấy trong lúc chờ thì toast mới bị gỡ theo.
const shown = new Map<ToastId, ToastId>()
let count = 0

/** Đưa nội dung vào hàng đợi của sonner. close: cho nút X và các hành động trong toast. */
function show(
  render: (close: () => void) => React.ReactElement,
  { id = `toast-${++count}`, duration, onDismiss, onAutoClose, className }: ShowOptions,
): ToastId {
  const forget = (toastId: ToastId) => {
    if (shown.get(id) === toastId) shown.delete(id)
  }
  const closed = (callback: ShowOptions["onDismiss"]): ShowOptions["onDismiss"] => (item) => {
    forget(item.id)
    callback?.({ ...item, id })
  }
  const toastId = sonnerToast.custom(
    (toastId) =>
      render(() => {
        // Focus đang ở trong toast thì rời ra trước để sonner trả về chỗ cũ; toast khác còn hiện thì tự sonner không trả, focus rơi về body.
        const active = document.activeElement
        if (active instanceof HTMLElement && active.closest("[data-sonner-toaster]")) active.blur()
        forget(toastId)
        sonnerToast.dismiss(toastId)
      }),
    { id: shown.get(id), duration, className, onDismiss: closed(onDismiss), onAutoClose: closed(onAutoClose) },
  )
  shown.set(id, toastId)
  return id
}

/** Bấm hành động xong thì đóng toast. */
function thenClose(action: ToastAction | undefined, close: () => void): ToastAction | undefined {
  return (
    action && {
      ...action,
      onClick: (event) => {
        action.onClick?.(event)
        close()
      },
    }
  )
}

/**
 * Hiện một toast. Mặc định tự ẩn sau 5 giây (dừng khi rê chuột hoặc focus);
 * có hành động (WCAG 2.2.1) hay đang chạy (loading) thì không tự ẩn, trừ khi đặt duration.
 * Trả về id: gọi lại với id đó để thay nội dung, toast.dismiss(id) để đóng.
 */
function toast(title: React.ReactNode, options: ToastOptions = {}) {
  const { id, duration, onDismiss, onAutoClose, closable = true, action, secondaryAction, ...view } = options
  return show(
    (close) => (
      <ToastView
        title={title}
        className={IN_STACK}
        {...view}
        action={thenClose(action, close)}
        secondaryAction={thenClose(secondaryAction, close)}
        onClose={closable ? close : undefined}
      />
    ),
    { id, duration: duration ?? (action || secondaryAction || view.loading ? Infinity : 5000), onDismiss, onAutoClose },
  )
}

type IntentShortcut = (title: React.ReactNode, options?: Omit<ToastOptions, "intent">) => string | number
toast.info = ((title, options) => toast(title, { ...options, intent: "information" })) as IntentShortcut
toast.success = ((title, options) => toast(title, { ...options, intent: "success" })) as IntentShortcut
toast.warning = ((title, options) => toast(title, { ...options, intent: "warning" })) as IntentShortcut
toast.error = ((title, options) => toast(title, { ...options, intent: "error" })) as IntentShortcut
/** Việc đang chạy: vòng quay, không tự ẩn. Xong thì gọi toast.success, toast.error với cùng id; có sẵn promise thì dùng toast.promise. */
toast.loading = (title: React.ReactNode, options?: Omit<ToastOptions, "loading">) => toast(title, { ...options, loading: true })
/** Đóng toast có id này; không truyền id là đóng hết. */
toast.dismiss = (id?: ToastId) => {
  if (id == null) {
    shown.clear()
    return sonnerToast.dismiss()
  }
  const toastId = shown.get(id) ?? id
  shown.delete(id)
  return sonnerToast.dismiss(toastId)
}

/** Nội dung của một trạng thái: chỉ tiêu đề, hoặc tiêu đề kèm phần riêng của trạng thái đó (description, action, intent…). */
type ToastMessage = React.ReactNode | ToastDetails
type ToastDetails = Omit<ToastOptions, "id" | "loading"> & { title: React.ReactNode }

type ToastPromiseOptions<T> = Omit<ToastOptions, "loading" | "intent" | "icon" | "description" | "action" | "secondaryAction"> & {
  /** Lúc đang chạy. */
  loading: ToastMessage
  /** Lúc xong, đọc được giá trị trả về. Không có thì toast chỉ đóng lại. */
  success?: ToastMessage | ((value: T) => ToastMessage)
  /** Lúc hỏng, đọc được lỗi (hoặc Response khi máy chủ trả mã 4xx, 5xx). Bắt buộc: hỏng mà toast chỉ biến mất thì trông như đã xong. */
  error: ToastMessage | ((reason: unknown) => ToastMessage)
}

const hasDetails = (message: ToastMessage): message is ToastDetails =>
  typeof message === "object" && message !== null && "title" in message
/** fetch không báo lỗi khi máy chủ trả 4xx, 5xx. Response có thể chưa có trong môi trường test của nơi dùng. */
const isBadResponse = (value: unknown) => typeof Response !== "undefined" && value instanceof Response && !value.ok

/**
 * Một toast đi theo một việc: đang chạy, rồi xong hoặc hỏng. Người dùng đóng toast lúc đang chạy thì kết quả vẫn hiện, bằng toast mới.
 * Trả về promise của việc đó: await được giá trị, việc hỏng thì lỗi vẫn ném ra ở nơi await.
 */
toast.promise = <T,>(
  work: PromiseLike<T> | (() => PromiseLike<T>),
  { loading, success, error, ...options }: ToastPromiseOptions<T>,
): Promise<T> => {
  // Bọc lại: hàm ném lỗi trước khi kịp trả promise cũng là việc hỏng.
  const running = new Promise<T>((resolve) => resolve(typeof work === "function" ? work() : work))
  const say = (message: ToastMessage, state: ToastOptions) => {
    const { title, ...own } = hasDetails(message) ? message : { title: message }
    return toast(title, { ...options, ...state, ...own })
  }
  const id = say(loading, { loading: true, duration: Infinity })
  const fail = (reason: unknown) => say(typeof error === "function" ? error(reason) : error, { id, intent: "error" })
  running.then((value) => {
    if (isBadResponse(value)) return fail(value)
    const message = typeof success === "function" ? success(value) : success
    return message == null ? toast.dismiss(id) : say(message, { id, intent: "success" })
  }, fail)
  return running
}

// Notification (Figma 1135:618): thẻ thông báo nổi lớn hơn toast, có icon nổi bật, avatar hoặc tiến độ, hai hành động.
type NotificationIntent = "brand" | "gray" | "success" | "warning" | "error"

const NOTIFICATION_ICON: Record<NotificationIntent, React.ReactNode> = {
  brand: <CircleInfoIcon />,
  gray: <CubeIcon />,
  success: <CircleCheckIcon />,
  warning: <CircleWarningIcon />,
  error: <CircleWarningIcon />,
}

type NotificationViewProps = Omit<React.ComponentProps<"div">, "title"> & {
  /** Tiêu đề, nên gọn trong hai dòng: Text sm Semibold. */
  title: React.ReactNode
  /** Mô tả: Text sm text-secondary. */
  description?: React.ReactNode
  /** Icon nổi bật 40: brand, success, warning, error kiểu outline; gray kiểu modern. Không có (và không avatar) là type no-icon. */
  intent?: NotificationIntent
  /** Đổi glyph trong icon nổi bật (mặc định theo intent; progress dùng cloud-upload). */
  icon?: React.ReactNode
  /** Avatar 40 thay icon (type avatar); kèm time cạnh tiêu đề. */
  avatar?: React.ReactNode
  /**
   * Ảnh thay icon, avatar (type image): thẻ img hoặc Image. Thẻ rộng từ 448: ảnh 160 phủ hết chiều cao bên trái, cả thẻ rộng tới 496;
   * hẹp hơn (điện thoại): ảnh cao 160 nằm dưới chữ.
   */
  image?: React.ReactNode
  /** Thời gian cạnh tiêu đề (type avatar): Text sm text-quaternary. */
  time?: React.ReactNode
  /** 0 đến 100: thanh tiến độ md có nhãn dưới (type progress-indicator). */
  progress?: number
  /** Nhãn đọc của thanh tiến độ. Mặc định "Progress". */
  progressLabel?: string
  /** Chữ dưới thanh, canh phải (Figma "60% uploaded..."). Mặc định số phần trăm. */
  progressText?: React.ReactNode
  /** Hành động chính: Link màu brand. */
  action?: ToastAction
  /** Hành động phụ: Link gray, đứng trước hành động chính. */
  secondaryAction?: ToastAction
  /** Có hàm là hiện nút X ở góc trên phải. */
  onClose?: () => void
  closeLabel?: string
}

/**
 * Hình một notification theo Figma: rộng 400 (có ảnh 496), nền bg-primary_alt, viền trong border-secondary_alt, bo xl, shadow-lg, đệm 16.
 * Icon outline cách chữ 8 (chữ lùi 2), icon modern, avatar, tiến độ cách 16. Chữ chừa 32 bên phải cho nút X.
 * Gọi bằng toast.notification(); dùng trực tiếp khi cần vẽ tĩnh hoặc đặt trong trung tâm thông báo.
 */
function NotificationView({
  title,
  description,
  intent,
  icon,
  avatar,
  image,
  time,
  progress,
  progressLabel,
  progressText,
  action,
  secondaryAction,
  onClose,
  closeLabel,
  className,
  ...props
}: NotificationViewProps) {
  const labels = useLabels("toast", LABELS)
  const locale = useLocale()
  const hasProgress = progress != null
  const iconIntent: NotificationIntent | undefined = intent ?? (hasProgress && !avatar && image == null ? "gray" : undefined)
  const outline = iconIntent != null && iconIntent !== "gray" && !avatar
  const media = avatar ?? (iconIntent ? (
    <FeaturedIcon size="md" type={outline ? "outline" : "modern"} color={iconIntent}>
      {icon ?? (hasProgress ? <CloudUploadIcon /> : NOTIFICATION_ICON[iconIntent])}
    </FeaturedIcon>
  ) : null)
  const text = (
    <div className="flex flex-col gap-xs pe-5xl text-sm">
      <p data-slot="notification-title" className="flex flex-wrap items-baseline gap-x-md">
        {/* Tiêu đề chiếm hết phần còn lại nên giờ đứng cuối dòng (Figma); không đủ chỗ thì giờ xuống dòng. */}
        <span className="min-w-0 grow font-semibold text-primary">{asWritten(title)}</span>
        {time != null ? <span className="min-w-0 text-quaternary">{time}</span> : null}
      </p>
      {description != null ? (
        <p data-slot="notification-description" className="text-secondary">
          {asWritten(description)}
        </p>
      ) : null}
    </div>
  )
  const bar = hasProgress ? (
    <div data-slot="notification-progress" className="flex flex-col gap-md">
      <Progress value={progress} size="md" aria-label={progressLabel ?? labels.progress} />
      <span aria-hidden suppressHydrationWarning className="self-end text-sm font-medium text-secondary tabular-nums">
        {progressText ?? localePercent(progress, locale)}
      </span>
    </div>
  ) : null
  const actions =
    action || secondaryAction ? (
      <div className="flex items-baseline gap-xl">
        {secondaryAction ? (
          <Link size="sm" hierarchy="gray" href={secondaryAction.href} onClick={secondaryAction.onClick} className={SHARE_ROW}>
            {secondaryAction.label}
          </Link>
        ) : null}
        {action ? (
          <Link size="sm" hierarchy="color" href={action.href} onClick={action.onClick} className={SHARE_ROW}>
            {action.label}
          </Link>
        ) : null}
      </div>
    ) : null
  const hasRest = bar != null || actions != null
  return (
    <div
      data-slot="notification"
      data-intent={iconIntent}
      data-image={image != null ? "" : undefined}
      role={iconIntent === "error" ? "alert" : undefined}
      className={cn(
        "pointer-events-auto relative w-full rounded-xl bg-primary-alt shadow-lg inset-ring inset-ring-(--color-border-secondary-alt) print:break-inside-avoid",
        image != null ? "@container max-w-124" : ["flex max-w-100 p-2xl", outline ? "gap-md" : "gap-2xl"],
        className
      )}
      {...props}
    >
      {image != null ? (
        // Xếp theo bề rộng của chính thẻ: hẹp thì chữ, ảnh, hành động từ trên xuống; từ 448 thì ảnh thành cột trái cao hết thẻ.
        <div className="grid gap-2xl p-2xl @md:min-h-32 @md:grid-cols-[10rem_minmax(0,1fr)] @md:grid-rows-[1fr_auto] @md:gap-x-3xl @md:gap-y-0 @md:p-0 @md:pe-2xl">
          <div className={cn("@md:col-start-2 @md:pt-2xl", hasRest ? "@md:pb-xl" : "@md:pb-2xl")}>{text}</div>
          <div
            data-slot="notification-image"
            className="relative h-40 overflow-hidden rounded-sm bg-secondary after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:inset-ring after:inset-ring-(--color-border-image) @md:col-start-1 @md:row-span-2 @md:row-start-1 @md:h-auto @md:rounded-s-xl @md:rounded-e-none [&_img]:absolute [&_img]:size-full [&_img]:object-cover"
          >
            {image}
          </div>
          {hasRest ? (
            <div className="flex flex-col gap-xl @md:col-start-2 @md:pb-2xl">
              {bar}
              {actions}
            </div>
          ) : null}
        </div>
      ) : (
        <>
          {media ? <span className="flex shrink-0">{media}</span> : null}
          <div className={cn("flex min-w-0 flex-1 flex-col", hasProgress ? "gap-2xl" : "gap-xl", outline && "pt-xxs")}>
            {text}
            {bar}
            {actions}
          </div>
        </>
      )}
      {onClose ? (
        <CloseButton size="sm" accessibleLabel={closeLabel ?? labels.close} onClick={onClose} className="absolute top-md end-md" />
      ) : null}
    </div>
  )
}

// Thông báo có ảnh rộng 496, các toast khác rộng bằng danh sách (390); từ 600 trở xuống sonner cho mọi toast rộng bằng màn hình.
const WIDE = "min-[601px]:w-124 min-[601px]:data-[x-position=center]:ms-[calc((100%-31rem)/2)]"
// Nằm sau một toast hẹp hơn thì cắt phần thò ra. Chỉ cắt hình, không đổi bề rộng: đổi bề rộng làm chữ xếp lại và sonner đo sai chiều cao.
// Lớp phủ phải trùm cả mép (ảnh chạm mép thẻ) nên tự vẽ lại viền của thẻ.
const WIDE_IN_STACK =
  "after:inset-0 after:inset-ring after:inset-ring-(--color-border-secondary-alt) min-[601px]:transition-[clip-path] min-[601px]:duration-(--duration-slower) min-[601px]:[clip-path:inset(-3rem_round_var(--radius-xl))] motion-reduce:transition-none min-[601px]:in-[[data-front=false][data-expanded=false]]:[clip-path:inset(var(--toast-cut)_round_var(--radius-xl))]"

type NotificationOptions = Omit<NotificationViewProps, "title" | "onClose" | keyof React.HTMLAttributes<HTMLDivElement>> &
  Pick<ExternalToast, "id" | "duration" | "onDismiss" | "onAutoClose"> & {
    description?: React.ReactNode
    /** Hiện nút X (mặc định true). */
    closable?: boolean
  }

/**
 * Hiện một notification qua cùng Toaster. Có hành động hoặc tiến độ thì không tự ẩn (WCAG 2.2.1), trừ khi đặt duration.
 * Gọi lại với cùng id để cập nhật (ví dụ tiến độ tải lên).
 */
function notification(title: React.ReactNode, options: NotificationOptions = {}) {
  const { id, duration, onDismiss, onAutoClose, closable = true, action, secondaryAction, ...view } = options
  return show(
    (close) => (
      <NotificationView
        title={title}
        className={cn(IN_STACK, view.image != null && WIDE_IN_STACK)}
        {...view}
        action={thenClose(action, close)}
        secondaryAction={thenClose(secondaryAction, close)}
        onClose={closable ? close : undefined}
      />
    ),
    {
      id,
      duration: duration ?? (action || secondaryAction || view.progress != null ? Infinity : 5000),
      onDismiss,
      onAutoClose,
      className: view.image != null ? WIDE : undefined,
    },
  )
}
toast.notification = notification

type SnackbarViewProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Thông điệp: Text sm, nên gọn trong hai dòng (Figma lines=one, two tự theo độ dài). */
  message: React.ReactNode
  /** Một hành động chữ (Undo, Retry): Text sm Semibold. */
  action?: ToastAction
  /** Có hàm là hiện nút X 48 (Figma showClose: Snackbar không tự ẩn). */
  onClose?: () => void
  closeLabel?: string
}

// Nút chữ, nút X trên nền đảo: cao 48 (vùng chạm), hover nền inverse-solid_hover, focus vòng inverse.
const SNACKBAR_BUTTON =
  "inline-flex h-12 shrink-0 cursor-pointer items-center justify-center rounded-xs text-sm font-semibold text-primary-on-inverse outline-none hover:bg-inverse-solid-hover focus-visible:shadow-focus-ring-inverse"

/**
 * Hình Snackbar theo Figma (Material 3, bản mobile của Toast): rộng 361, cao tối thiểu 48 (hai dòng 68), nền bg-inverse-solid,
 * bo 4, shadow-lg, đệm trái 16, phải 4. Gọi bằng toast.snackbar(); dùng trực tiếp khi cần vẽ tĩnh.
 */
function SnackbarView({ message, action, onClose, closeLabel, className, ...props }: SnackbarViewProps) {
  const labels = useLabels("toast", LABELS)
  return (
    <div
      data-slot="snackbar"
      className={cn(
        "pointer-events-auto flex min-h-12 w-full max-w-[361px] items-center gap-xs rounded-xs bg-inverse-solid pe-xs ps-2xl shadow-lg",
        className
      )}
      {...props}
    >
      {/* Dài quá hai dòng thì khung cao thêm, không cắt: thông báo tự ẩn, chữ bị cắt là không đọc lại được ở đâu nữa. */}
      <p data-slot="snackbar-message" className="min-w-0 flex-1 py-[14px] text-sm text-primary-on-inverse">
        {asWritten(message)}
      </p>
      {action ? (
        action.href ? (
          <a href={action.href} onClick={action.onClick} className={cn(SNACKBAR_BUTTON, "px-xl")}>
            {asWritten(action.label)}
          </a>
        ) : (
          <ButtonRoot onClick={action.onClick} className={cn(SNACKBAR_BUTTON, "px-xl")}>
            {asWritten(action.label)}
          </ButtonRoot>
        )
      ) : null}
      {onClose ? (
        <ButtonRoot aria-label={closeLabel ?? labels.close} onClick={onClose} className={cn(SNACKBAR_BUTTON, "w-12")}>
          <XmarkIcon aria-hidden className="size-5" />
        </ButtonRoot>
      ) : null}
    </div>
  )
}

type SnackbarOptions = Pick<SnackbarViewProps, "action" | "closeLabel"> &
  Pick<ExternalToast, "id" | "duration" | "onDismiss" | "onAutoClose"> & {
    /** Hiện nút X (mặc định false như Figma; bật khi không tự ẩn). */
    closable?: boolean
  }

/** Hiện một Snackbar qua cùng Toaster. Có hành động thì giữ ít nhất 10 giây (WCAG 2.2.1), không thì 5 giây. */
function snackbar(message: React.ReactNode, options: SnackbarOptions = {}) {
  const { id, duration, onDismiss, onAutoClose, closable = false, action, closeLabel } = options
  return show(
    (close) => (
      <SnackbarView
        message={message}
        className={IN_STACK}
        closeLabel={closeLabel}
        action={thenClose(action, close)}
        onClose={closable ? close : undefined}
      />
    ),
    { id, duration: duration ?? (action ? 10000 : 5000), onDismiss, onAutoClose },
  )
}
toast.snackbar = snackbar

/**
 * Focus bằng phím vào một toast thì mở cả chồng và dừng đếm giờ như khi rê chuột. Sonner chỉ làm vậy với chuột và phím Alt+T, nên đi bằng Tab
 * thì nút của toast nằm sau bị toast trên cùng che, và toast tự ẩn ngay lúc đang đứng trong nó. Esc: thu chồng lại, trả focus về chỗ cũ.
 */
function openWhileFocused(region: HTMLElement | null) {
  if (!region) return
  const listOf = (event: Event) => (event.target as Element).closest("[data-sonner-toaster]")
  const onFocusIn = (event: FocusEvent) => {
    const list = listOf(event)
    if (list && list !== event.target && (event.target as Element).matches(":focus-visible")) {
      list.dispatchEvent(new MouseEvent("mousemove", { bubbles: true }))
    }
  }
  const onFocusOut = (event: FocusEvent) => {
    const list = listOf(event)
    const to = event.relatedTarget as Node | null
    if (list && !list.contains(to) && !list.matches(":hover")) {
      list.dispatchEvent(new MouseEvent("mouseout", { bubbles: true, relatedTarget: to ?? document.body }))
    }
  }
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape" && listOf(event)) (event.target as HTMLElement).blur()
  }
  region.addEventListener("focusin", onFocusIn)
  region.addEventListener("focusout", onFocusOut)
  region.addEventListener("keydown", onKeyDown)
  return () => {
    region.removeEventListener("focusin", onFocusIn)
    region.removeEventListener("focusout", onFocusOut)
    region.removeEventListener("keydown", onKeyDown)
  }
}

// Phần cắt của thông báo rộng khi nằm sau toast hẹp hơn (xem WIDE_IN_STACK), theo phía mà danh sách bám vào.
const CUT = {
  left: "0 calc(100% - var(--toast-front-width)) 0 0",
  center: "0 calc(50% - var(--toast-front-width) / 2)",
  right: "0 0 0 calc(100% - var(--toast-front-width))",
}

type ToasterProps = Omit<SonnerProps, "toastOptions" | "richColors" | "closeButton" | "icons" | "theme" | "invert"> & {
  /** Vùng thông báo (thẻ section). */
  ref?: React.Ref<HTMLElement>
}

// Cách đáy 24, màn hẹp 16 như sonner, tính từ mép trên của thứ đang chiếm đáy màn hình: vùng an toàn của iPhone, hoặc thanh cố định
// (Tab bar, thanh chọn hàng) khi trang đặt --toast-inset-bottom trên :root bằng chiều cao của thanh.
const INSET_BOTTOM = "max(env(safe-area-inset-bottom, 0px), var(--toast-inset-bottom, 0px))"
const OFFSET = { bottom: `calc(24px + ${INSET_BOTTOM})` }
const MOBILE_OFFSET = { bottom: `calc(16px + ${INSET_BOTTOM})` }

/** Đặt một lần ở layout gốc. Mặc định góc dưới phải (viết từ phải sang trái: góc dưới trái), rộng 390, cách nhau 8, tối đa 3 toast hiện cùng lúc. */
function Toaster({
  position: positionProp,
  gap = 8,
  visibleToasts = 3,
  offset = OFFSET,
  mobileOffset = MOBILE_OFFSET,
  className,
  style,
  ref,
  ...props
}: ToasterProps) {
  const labels = useLabels("toast", LABELS)
  const dir = usePortalDir()
  const position = positionProp ?? (dir === "rtl" ? "bottom-left" : "bottom-right")
  const region = React.useRef<HTMLElement>(null)
  React.useImperativeHandle(ref, () => region.current!, [])
  React.useEffect(() => openWhileFocused(region.current), [])
  return (
    // Vùng thông báo là một thẻ rỗng trong trang: tách khỏi bố cục, không thì nó ăn mất một khe (gap) của khung nơi đặt Toaster.
    // Không z-index ở đây: có là toast bị nhốt dưới các lớp nổi khác.
    <div data-slot="toaster" className="absolute print:hidden">
      <Sonner
        ref={region}
        dir={dir}
        position={position}
        gap={gap}
        visibleToasts={visibleToasts}
        offset={offset}
        mobileOffset={mobileOffset}
        // Thanh ở đáy hiện ra lúc toast đang mở thì toast trượt lên, không nhảy. CSS của sonner không nằm trong layer nên cần !important.
        className={cn(
          "transition-[bottom]! duration-(--duration-normal)! ease-standard! motion-reduce:transition-none!",
          "[--toast-front-width:var(--width)] has-[[data-front=true]_[data-image]]:[--toast-front-width:31rem]",
          // Điện thoại: danh sách cách đều hai mép, toast rộng bằng danh sách. sonner để danh sách rộng bằng cả màn hình rồi mới thu toast
          // lại, nên ở trang viết từ phải sang trái toast lệch 8 px hoặc tràn ra ngoài.
          "max-[601px]:inset-x-(--mobile-offset-left)! max-[601px]:w-auto!",
          className
        )}
        containerAriaLabel={labels.region}
        toastOptions={{ unstyled: true, className: "w-full max-[601px]:w-full!", classNames: { content: "h-full", title: "h-full" } }}
        style={{ "--width": "390px", "--toast-cut": CUT[position.split("-")[1] as keyof typeof CUT], ...style } as React.CSSProperties}
        {...props}
      />
    </div>
  )
}

export { NotificationView, SnackbarView, Toaster, toast, ToastView }
export type { NotificationIntent, NotificationOptions, NotificationViewProps, SnackbarOptions, SnackbarViewProps, ToasterProps, ToastMessage, ToastOptions, ToastPromiseOptions, ToastViewProps, ToastIntent, ToastVariant, ToastSize, ToastAction }
