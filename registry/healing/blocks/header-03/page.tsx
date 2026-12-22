import { HeaderSection } from "@/registry/healing/blocks/header-03/components/header-section-header-03"

// Phần đầu trang con (Figma Header section actions=none): ba alignment center, left, space-between; hai theme default, brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <HeaderSection
        alignment="center"
        actions="none"
        aria-label="Page header, center"
      />
      <HeaderSection
        alignment="center"
        actions="none"
        theme="brand"
        aria-label="Page header, center, brand"
      />
      <HeaderSection
        alignment="left"
        actions="none"
        aria-label="Page header, left"
      />
      <HeaderSection
        alignment="left"
        actions="none"
        theme="brand"
        aria-label="Page header, left, brand"
      />
      <HeaderSection
        alignment="space-between"
        actions="none"
        aria-label="Page header, space between"
      />
      <HeaderSection
        alignment="space-between"
        actions="none"
        theme="brand"
        aria-label="Page header, space between, brand"
      />
    </div>
  )
}
