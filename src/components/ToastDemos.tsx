"use client"

import { Button } from "@/registry/healing/ui/button"
import { toast, Toaster, ToastView, type ToastViewProps } from "@/registry/healing/ui/toast"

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
    </div>
  )
}

/** Toast vẽ tĩnh cho phần ví dụ (trang server không truyền được hàm onClose). */
function StaticToast(props: Omit<ToastViewProps, "onClose">) {
  return <ToastView {...props} onClose={() => {}} />
}

export { StaticToast, ToastTriggers }
