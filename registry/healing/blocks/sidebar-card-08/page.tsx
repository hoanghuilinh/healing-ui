import { UpgradeCard } from "@/registry/healing/blocks/sidebar-card-08/components/upgrade-card"

// Thẻ mời nâng cấp gói (Figma .Nav featured card, type upgrade-cta). Đặt trong SidebarFooter; ở đây rộng 248 như trong thanh bên 280.
export default function Page() {
  return (
    <div className="flex justify-center bg-primary px-2xl py-6xl">
      <div className="w-62">
        <UpgradeCard />
      </div>
    </div>
  )
}
