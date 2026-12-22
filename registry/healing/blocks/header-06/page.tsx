import { HeaderSection } from "@/registry/healing/blocks/header-06/components/header-section-header-06"

// Phần đầu trang con (Figma Header section actions=email-capture): ba alignment center, left, space-between; hai theme default, brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <HeaderSection
        alignment="center"
        actions="email-capture"
        aria-label="Page header, center"
      />
      <HeaderSection
        alignment="center"
        actions="email-capture"
        theme="brand"
        aria-label="Page header, center, brand"
      />
      <HeaderSection
        alignment="left"
        actions="email-capture"
        aria-label="Page header, left"
      />
      <HeaderSection
        alignment="left"
        actions="email-capture"
        theme="brand"
        aria-label="Page header, left, brand"
      />
      <HeaderSection
        alignment="space-between"
        actions="email-capture"
        aria-label="Page header, space between"
      />
      <HeaderSection
        alignment="space-between"
        actions="email-capture"
        theme="brand"
        aria-label="Page header, space between, brand"
      />
    </div>
  )
}
