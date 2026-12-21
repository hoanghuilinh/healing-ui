import { NavbarFullWidth } from "@/registry/healing/blocks/navbar-11/components/full-width-panels"

// Header website (Figma Full-width header navigation type floating-4-col-slim-with-footer): mục Resources mở panel rộng bằng màn hình.
// Khung cao 640 để panel và khung menu mobile có chỗ hiện trong trang xem.
export default function Page() {
  return (
    <div className="min-h-[640px] bg-secondary">
      <NavbarFullWidth type="floating-4-col-slim-with-footer" />
    </div>
  )
}
