import { HeaderSection } from "@/registry/healing/blocks/header-01/components/header-section-header-01"

// Phần đầu trang con (Figma Header section alignment=center, actions=buttons), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <HeaderSection aria-label="Page header" />
      <HeaderSection theme="brand" aria-label="Page header, brand" />
    </div>
  )
}
