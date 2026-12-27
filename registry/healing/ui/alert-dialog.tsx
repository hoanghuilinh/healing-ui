"use client"

import * as React from "react"
import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog"
import CircleCheckIcon from "@healing-icons/react/fill/circle-check"
import CircleInfoIcon from "@healing-icons/react/fill/circle-info"
import CircleWarningIcon from "@healing-icons/react/fill/circle-warning"
import TriangleWarningIcon from "@healing-icons/react/fill/triangle-warning"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { DialogContent, DialogDescription, DialogFooter, DialogTitle, type DialogContentProps } from "@/registry/healing/ui/dialog"
import { FeaturedIcon, type FeaturedIconColor } from "@/registry/healing/ui/featured-icon"

// Alert dialog theo Figma Alert dialog 13966:13808 (docs/mapping/alert-dialog.md).
// Base UI AlertDialog: role="alertdialog", bấm ngoài không đóng. Khung, tiêu đề, mô tả, chân dùng chung Dialog.
// Figma: nội dung padding 20, icon Featured icon md soft cách chữ 16; horizontal icon bên trái, nút canh phải;
// vertical căn giữa, nút xếp dọc rộng hết. Không có nút X.

type AlertDialogAlignment = "horizontal" | "vertical" | "mobile-stacked" | "mobile-inline"
type AlertDialogType = "information" | "error" | "warning" | "success" | "icon-neutral"

const AlignmentContext = React.createContext<AlertDialogAlignment>("horizontal")

function AlertDialog(props: AlertDialogPrimitive.Root.Props) {
  return <AlertDialogPrimitive.Root data-slot="alert-dialog" {...props} />
}

function AlertDialogTrigger(props: AlertDialogPrimitive.Trigger.Props) {
  return <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />
}

type AlertDialogContentProps = Omit<DialogContentProps, "showCloseButton" | "closeLabel"> & {
  /**
   * horizontal: icon bên trái chữ, nút canh phải (mặc định) · vertical: căn giữa, nút xếp dọc rộng hết ·
   * mobile-stacked, mobile-inline (Figma Mobile dialog): rộng 361, bo 26, không khung kính; chữ căn trái, icon trên tiêu đề;
   * nút xếp dọc (nút chính trên) hoặc hai nút chia đôi (Cancel trái).
   */
  alignment?: AlertDialogAlignment
}

/** Khung như DialogContent (mặc định md 448), không có nút X. */
function AlertDialogContent({ alignment = "horizontal", size = "md", className, ...props }: AlertDialogContentProps) {
  return (
    <AlignmentContext.Provider value={alignment}>
      <DialogContent
        data-slot="alert-dialog-content"
        data-alignment={alignment}
        size={size}
        showCloseButton={false}
        className={cn(
          alignment.startsWith("mobile") &&
            "w-[min(361px,calc(100vw-2rem))] rounded-(--mobile-dialog-radius) bg-transparent p-0 backdrop-blur-none [&>[data-slot=dialog-container]]:rounded-(--mobile-dialog-radius)",
          className
        )}
        {...props}
      />
    </AlignmentContext.Provider>
  )
}

// Figma type: màu và icon đặc (fill) mặc định của Featured icon; icon-neutral là modern gray (truyền icon).
const TYPE: Record<Exclude<AlertDialogType, "icon-neutral">, { color: FeaturedIconColor; icon: React.ReactNode }> = {
  information: { color: "brand", icon: <CircleInfoIcon /> },
  error: { color: "error", icon: <CircleWarningIcon /> },
  warning: { color: "warning", icon: <TriangleWarningIcon /> },
  success: { color: "success", icon: <CircleCheckIcon /> },
}

type AlertDialogHeaderProps = React.ComponentProps<"div"> & {
  /** Icon trạng thái (Featured icon md). information (mặc định) · error · warning · success · icon-neutral (cần icon). */
  type?: AlertDialogType
  /** Đổi icon trong Featured icon (bắt buộc với icon-neutral). Truyền null để bỏ icon. */
  icon?: React.ReactNode
}

/** Icon trạng thái, AlertDialogTitle, AlertDialogDescription. */
function AlertDialogHeader({ type = "information", icon, className, children, ...props }: AlertDialogHeaderProps) {
  const alignment = React.useContext(AlignmentContext)
  const vertical = alignment === "vertical"
  const mobile = alignment.startsWith("mobile")
  const showIcon = icon !== null && (type !== "icon-neutral" || icon != null)
  return (
    <div
      data-slot="alert-dialog-header"
      data-type={type}
      className={cn(
        "flex gap-2xl p-3xl",
        vertical ? "flex-col items-center text-center" : "flex-row items-start",
        // Figma Mobile dialog: lề 16, icon trên tiêu đề cách 12, tiêu đề và mô tả cách 4.
        mobile && "flex-col items-start gap-xl p-2xl",
        className
      )}
      {...props}
    >
      {showIcon ? (
        type === "icon-neutral" ? (
          <FeaturedIcon type="modern" color="gray">
            {icon}
          </FeaturedIcon>
        ) : (
          <FeaturedIcon color={TYPE[type].color}>{icon ?? TYPE[type].icon}</FeaturedIcon>
        )
      ) : null}
      <div className={cn("flex min-w-0 flex-1 flex-col gap-xxs", (vertical || mobile) && "w-full", mobile && "gap-xs")}>{children}</div>
    </div>
  )
}

function AlertDialogTitle({ className, ...props }: React.ComponentProps<typeof DialogTitle>) {
  return <DialogTitle data-slot="alert-dialog-title" className={className} {...props} />
}

function AlertDialogDescription({ className, ...props }: React.ComponentProps<typeof DialogDescription>) {
  return <DialogDescription data-slot="alert-dialog-description" className={className} {...props} />
}

/** Chân: AlertDialogCancel rồi AlertDialogAction. horizontal: canh phải; vertical: xếp dọc, nút chính trên. Không có đường kẻ. */
function AlertDialogFooter({ className, ...props }: Omit<React.ComponentProps<"div">, "children"> & { children?: React.ReactNode }) {
  const alignment = React.useContext(AlignmentContext)
  return (
    <DialogFooter
      data-slot="alert-dialog-footer"
      divider={false}
      orientation={alignment === "vertical" || alignment === "mobile-stacked" ? "vertical" : "horizontal"}
      className={cn(
        // Figma Mobile dialog: lề 16, trên 4, nút md cách 12; inline hai nút chia đôi ở mọi bề ngang (chữ dài không vừa một nửa thì xếp dọc).
        alignment === "mobile-stacked" && "px-2xl pt-xs pb-2xl",
        alignment === "mobile-inline" && "flex-row flex-wrap-reverse px-2xl pt-xs pb-2xl *:w-auto *:flex-1 tablet:*:w-auto",
        className
      )}
      {...props}
    />
  )
}

type AlertDialogActionProps = React.ComponentProps<typeof Button>

/** Nút chính, bấm thì đóng. Hành động phá huỷ: tone="danger" (Figma type error). Cần chờ xử lý: dùng Button thường và tự đóng bằng open. */
function AlertDialogAction(props: AlertDialogActionProps) {
  return <AlertDialogPrimitive.Close data-slot="alert-dialog-action" render={<Button {...props} />} />
}

/** Nút an toàn (Cancel), Button secondary; đặt trước AlertDialogAction để nhận focus khi mở. */
function AlertDialogCancel(props: AlertDialogActionProps) {
  return <AlertDialogPrimitive.Close data-slot="alert-dialog-cancel" render={<Button hierarchy="secondary" {...props} />} />
}

export {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
  AlertDialogCancel,
}
export type { AlertDialogAlignment, AlertDialogContentProps, AlertDialogHeaderProps, AlertDialogType }
