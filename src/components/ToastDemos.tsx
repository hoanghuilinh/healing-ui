"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/registry/healing/ui/avatar"
import { Button } from "@/registry/healing/ui/button"
import {
  NotificationView,
  SnackbarView,
  toast,
  Toaster,
  ToastView,
  type NotificationViewProps,
  type ToastViewProps,
} from "@/registry/healing/ui/toast"

/** Nút gọi toast thật trên trang docs Toast; Toaster chỉ đặt ở trang này. */
function ToastTriggers() {
  return (
    <div className="flex flex-wrap gap-md">
      <Toaster />
      <Button hierarchy="secondary" onClick={() => toast("Đã lưu bản nháp")}>
        Toast mặc định
      </Button>
      <Button hierarchy="secondary" onClick={() => toast.success("Đã gửi lời mời", { variant: "stroke" })}>
        Thành công
      </Button>
      <Button
        hierarchy="secondary"
        onClick={() => toast.error("Không gửi được tệp", { action: { label: "Thử lại", onClick: () => toast("Đang gửi lại…") } })}
      >
        Lỗi có hành động
      </Button>
      <Button
        hierarchy="secondary"
        onClick={() =>
          toast.info("Có bản cập nhật mới", {
            size: "lg",
            variant: "stroke",
            description: "Bản 2.4 thêm chế độ tối cho trang báo cáo. Tải lại trang để dùng.",
            action: { label: "Tải lại" },
            secondaryAction: { label: "Để sau" },
          })
        }
      >
        Toast lớn
      </Button>
      <Button
        hierarchy="secondary"
        onClick={() =>
          toast.notification("Đã xuất báo cáo tháng 12", {
            intent: "success",
            description: "Tệp PDF đã sẵn trong thư mục Báo cáo.",
            secondaryAction: { label: "Bỏ qua" },
            action: { label: "Mở tệp" },
          })
        }
      >
        Notification
      </Button>
      <Button
        hierarchy="secondary"
        onClick={() =>
          toast.notification("Đã xong ảnh bìa mới", {
            // eslint-disable-next-line @next/next/no-img-element
            image: <img src="/examples/landscape.svg" alt="" />,
            description: "Ảnh dùng được cho trang chủ và thư mời.",
            secondaryAction: { label: "Bỏ qua" },
            action: { label: "Xem ảnh" },
          })
        }
      >
        Notification có ảnh
      </Button>
      <Button hierarchy="secondary" onClick={() => toast.snackbar("Đã xoá 1 thư", { action: { label: "Undo", onClick: () => toast.snackbar("Đã khôi phục") } })}>
        Snackbar
      </Button>
    </div>
  )
}

/** Giả lập một việc mất hai giây. Thay bằng lệnh gọi máy chủ của bạn. */
const exportReport = (online: boolean) =>
  new Promise<{ name: string }>((resolve, reject) => {
    setTimeout(() => (online ? resolve({ name: "bao-cao-thang-12.pdf" }) : reject(new Error("offline"))), 2000)
  })

const run = (online: boolean) => {
  void toast.promise(exportReport(online), {
    loading: "Đang xuất báo cáo…",
    success: (file) => ({ title: `Đã xuất ${file.name}`, action: { label: "Mở tệp" } }),
    error: { title: "Mất mạng, chưa xuất được", action: { label: "Thử lại", onClick: () => run(true) } },
  })
}

/** Một toast đi theo việc xuất báo cáo: đang chạy, xong thì mở tệp, hỏng thì thử lại. */
function ToastPromiseDemo() {
  return (
    <div className="flex flex-wrap gap-md">
      <Button hierarchy="secondary" onClick={() => run(true)}>
        Xuất báo cáo
      </Button>
      <Button hierarchy="secondary" onClick={() => run(false)}>
        Xuất khi mất mạng
      </Button>
    </div>
  )
}

/** Toast vẽ tĩnh cho phần ví dụ (trang server không truyền được hàm onClose). */
function StaticToast(props: Omit<ToastViewProps, "onClose">) {
  return <ToastView {...props} onClose={() => {}} />
}

/** Notification vẽ tĩnh cho phần ví dụ. */
function StaticNotification(props: Omit<NotificationViewProps, "onClose">) {
  return <NotificationView {...props} onClose={() => {}} />
}

/** Snackbar vẽ tĩnh cho phần ví dụ. */
function StaticSnackbar({ closable, actionLabel, message }: { closable?: boolean; actionLabel?: string; message: string }) {
  return <SnackbarView message={message} action={actionLabel ? { label: actionLabel } : undefined} onClose={closable ? () => {} : undefined} />
}

/** Avatar mẫu cho notification type avatar (trang server không tạo được element client). */
function DemoAvatar() {
  return (
    <Avatar size="lg">
      <AvatarImage src="/examples/avatar-2.svg" alt="" />
      <AvatarFallback>MT</AvatarFallback>
    </Avatar>
  )
}

export { DemoAvatar, StaticNotification, StaticSnackbar, StaticToast, ToastPromiseDemo, ToastTriggers }
