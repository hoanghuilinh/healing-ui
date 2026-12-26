import { StorageCard } from "@/registry/healing/blocks/sidebar-card-01/components/storage-card"

// Thẻ báo dung lượng ở chân thanh bên (Figma .Nav featured card, type progress-bar). Đặt trong SidebarFooter; ở đây rộng 248 như trong thanh bên 280.
export default function Page() {
  return (
    <div className="flex justify-center bg-primary px-2xl py-6xl">
      <div className="w-62">
        <StorageCard />
      </div>
    </div>
  )
}
