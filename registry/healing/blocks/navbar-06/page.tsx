import { NavbarMega } from "@/registry/healing/blocks/navbar-02/components/nav-panels"

// Thanh điều hướng website (Figma Dropdown header navigation type floating-2-col-with-links-and-footer); mục Resources mở panel riêng.
// Khung cao 640 để panel và khung menu mobile có chỗ hiện trong trang xem.
export default function Page() {
  return (
    <div className="min-h-[640px] bg-secondary">
      <NavbarMega type="floating-2-col-with-links-and-footer" />
    </div>
  )
}
