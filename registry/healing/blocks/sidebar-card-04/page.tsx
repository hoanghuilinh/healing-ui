import { CookieCard } from "@/registry/healing/blocks/sidebar-card-04/components/cookie-card"

// Thẻ hỏi về cookie (Figma .Nav featured card, type cookie-preferences). Đặt trong SidebarFooter; ở đây rộng 248 như trong thanh bên 280.
export default function Page() {
  return (
    <div className="flex justify-center bg-primary px-2xl py-6xl">
      <div className="w-62">
        <CookieCard />
      </div>
    </div>
  )
}
