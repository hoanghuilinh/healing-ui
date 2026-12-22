import { HeaderSection } from "@/registry/healing/blocks/header-05/components/header-section-header-05"

// Phần đầu trang con (Figma Header section actions=tabs): ba alignment center, left, space-between; hai theme default, brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <HeaderSection
        alignment="center"
        actions="tabs"
        aria-label="Page header, center"
      />
      <HeaderSection
        alignment="center"
        actions="tabs"
        theme="brand"
        aria-label="Page header, center, brand"
      />
      <HeaderSection
        alignment="left"
        actions="tabs"
        aria-label="Page header, left"
      />
      <HeaderSection
        alignment="left"
        actions="tabs"
        theme="brand"
        aria-label="Page header, left, brand"
      />
      <HeaderSection
        alignment="space-between"
        actions="tabs"
        aria-label="Page header, space between"
      />
      <HeaderSection
        alignment="space-between"
        actions="tabs"
        theme="brand"
        aria-label="Page header, space between, brand"
      />
    </div>
  )
}
