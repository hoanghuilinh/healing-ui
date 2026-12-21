import { HeaderSection } from "@/registry/healing/blocks/header-02/components/header-section-header-02"

// Phần đầu trang con (Figma Header section alignment=left, actions=search-bar), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <HeaderSection aria-label="Page header" />
      <HeaderSection theme="brand" aria-label="Page header, brand" />
    </div>
  )
}
