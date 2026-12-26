import { SupportCard } from "@/registry/healing/blocks/sidebar-card-09/components/support-card"

// Thẻ gặp bộ phận hỗ trợ (Figma .Nav featured card, type support-cta). Đặt trong SidebarFooter; ở đây rộng 248 như trong thanh bên 280.
export default function Page() {
  return (
    <div className="flex justify-center bg-primary px-2xl py-6xl">
      <div className="w-62">
        <SupportCard />
      </div>
    </div>
  )
}
