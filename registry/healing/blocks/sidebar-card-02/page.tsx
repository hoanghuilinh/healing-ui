import { ReleaseCard } from "@/registry/healing/blocks/sidebar-card-02/components/release-card"

// Thẻ giới thiệu tính năng mới có video (Figma .Nav featured card, type image). Đặt trong SidebarFooter; ở đây rộng 248 như trong thanh bên 280.
export default function Page() {
  return (
    <div className="flex justify-center bg-primary px-2xl py-6xl">
      <div className="w-62">
        <ReleaseCard />
      </div>
    </div>
  )
}
