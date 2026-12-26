import { SeatsCard } from "@/registry/healing/blocks/sidebar-card-03/components/seats-card"

// Thẻ báo số ghế có vòng tiến độ (Figma .Nav featured card, type progress-circle). Đặt trong SidebarFooter; ở đây rộng 248 như trong thanh bên 280.
export default function Page() {
  return (
    <div className="flex justify-center bg-primary px-2xl py-6xl">
      <div className="w-62">
        <SeatsCard />
      </div>
    </div>
  )
}
