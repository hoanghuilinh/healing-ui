import { TrialCard } from "@/registry/healing/blocks/sidebar-card-12/components/trial-card"

// Thẻ số ngày dùng thử còn lại (Figma .Nav featured card, type free-trial-cta). Đặt trong SidebarFooter; ở đây rộng 248 như trong thanh bên 280.
export default function Page() {
  return (
    <div className="flex justify-center bg-primary px-2xl py-6xl">
      <div className="w-62">
        <TrialCard />
      </div>
    </div>
  )
}
