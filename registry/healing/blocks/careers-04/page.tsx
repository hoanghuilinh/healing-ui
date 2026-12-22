import { CareersSection } from "@/registry/healing/blocks/careers-01/components/careers-section"

// Section tuyển dụng (Figma Careers section type simple-04); hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <CareersSection type="simple-04" />
      <CareersSection
        type="simple-04"
        theme="brand"
        aria-label="Open positions, brand"
      />
    </div>
  )
}
