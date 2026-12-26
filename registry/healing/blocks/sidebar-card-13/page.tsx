import { QrCodeCard } from "@/registry/healing/blocks/sidebar-card-13/components/qr-code-card"

// Thẻ mã QR tải ứng dụng (Figma .Nav featured card, type qr-code). Đặt trong SidebarFooter; ở đây rộng 248 như trong thanh bên 280.
export default function Page() {
  return (
    <div className="flex justify-center bg-primary px-2xl py-6xl">
      <div className="w-62">
        <QrCodeCard />
      </div>
    </div>
  )
}
