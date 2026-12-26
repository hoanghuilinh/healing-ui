import { EventCard } from "@/registry/healing/blocks/sidebar-card-10/components/event-card"

// Thẻ sự kiện đang diễn ra (Figma .Nav featured card, type event-cta). Đặt trong SidebarFooter; ở đây rộng 248 như trong thanh bên 280.
export default function Page() {
  return (
    <div className="flex justify-center bg-primary px-2xl py-6xl">
      <div className="w-62">
        <EventCard />
      </div>
    </div>
  )
}
