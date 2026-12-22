import { HeaderSection } from "@/registry/healing/blocks/header-04/components/header-section-header-04"

// Phần đầu trang con (Figma Header section actions=buttons): ba alignment center, left, space-between; hai theme default, brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <HeaderSection
        alignment="center"
        actions="buttons"
        aria-label="Page header, center"
      />
      <HeaderSection
        alignment="center"
        actions="buttons"
        theme="brand"
        aria-label="Page header, center, brand"
      />
      <HeaderSection
        alignment="left"
        actions="buttons"
        aria-label="Page header, left"
      />
      <HeaderSection
        alignment="left"
        actions="buttons"
        theme="brand"
        aria-label="Page header, left, brand"
      />
      <HeaderSection
        alignment="space-between"
        actions="buttons"
        aria-label="Page header, space between"
      />
      <HeaderSection
        alignment="space-between"
        actions="buttons"
        theme="brand"
        aria-label="Page header, space between, brand"
      />
    </div>
  )
}
