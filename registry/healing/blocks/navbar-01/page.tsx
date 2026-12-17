import { SiteHeader } from "@/registry/healing/blocks/navbar-01/components/site-header"

// Thanh điều hướng website (Figma Dropdown header navigation type simple): menu thả xuống desktop, khung menu mobile.
// Khung cao 640 để panel và khung menu mobile có chỗ hiện trong trang xem.
export default function Page() {
  return (
    <div className="min-h-[640px] bg-secondary">
      <SiteHeader />
    </div>
  )
}
