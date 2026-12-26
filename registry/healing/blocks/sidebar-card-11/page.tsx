import { MessageCard } from "@/registry/healing/blocks/sidebar-card-11/components/message-card"

// Thẻ tin nhắn mới (Figma .Nav featured card, type message). Đặt trong SidebarFooter; ở đây rộng 248 như trong thanh bên 280.
export default function Page() {
  return (
    <div className="flex justify-center bg-primary px-2xl py-6xl">
      <div className="w-62">
        <MessageCard />
      </div>
    </div>
  )
}
