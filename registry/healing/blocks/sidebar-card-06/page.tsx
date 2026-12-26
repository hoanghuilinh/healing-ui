import { ReferralCard } from "@/registry/healing/blocks/sidebar-card-06/components/referral-card"

// Thẻ mời bạn bằng liên kết (Figma .Nav featured card, type referral-link). Đặt trong SidebarFooter; ở đây rộng 248 như trong thanh bên 280.
export default function Page() {
  return (
    <div className="flex justify-center bg-primary px-2xl py-6xl">
      <div className="w-62">
        <ReferralCard />
      </div>
    </div>
  )
}
