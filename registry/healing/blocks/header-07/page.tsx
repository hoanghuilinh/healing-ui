import { HeaderSection } from "@/registry/healing/blocks/header-07/components/header-section-header-07"

// Phần đầu trang con (Figma Header section actions=search-bar): ba alignment center, left, space-between; hai theme default, brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <HeaderSection
        alignment="center"
        actions="search-bar"
        aria-label="Page header, center"
      />
      <HeaderSection
        alignment="center"
        actions="search-bar"
        theme="brand"
        aria-label="Page header, center, brand"
      />
      <HeaderSection
        alignment="left"
        actions="search-bar"
        aria-label="Page header, left"
      />
      <HeaderSection
        alignment="left"
        actions="search-bar"
        theme="brand"
        aria-label="Page header, left, brand"
      />
      <HeaderSection
        alignment="space-between"
        actions="search-bar"
        aria-label="Page header, space between"
      />
      <HeaderSection
        alignment="space-between"
        actions="search-bar"
        theme="brand"
        aria-label="Page header, space between, brand"
      />
    </div>
  )
}
