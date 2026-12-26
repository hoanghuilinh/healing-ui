import { ProjectsCard } from "@/registry/healing/blocks/sidebar-card-05/components/projects-card"

// Thẻ dự án gần đây (Figma .Nav featured card, type current-projects). Đặt trong SidebarFooter; ở đây rộng 248 như trong thanh bên 280.
export default function Page() {
  return (
    <div className="flex justify-center bg-primary px-2xl py-6xl">
      <div className="w-62">
        <ProjectsCard />
      </div>
    </div>
  )
}
