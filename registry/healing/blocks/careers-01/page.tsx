import { CareersSection } from "@/registry/healing/blocks/careers-01/components/careers-section"

// Section tuyển dụng (Figma Careers section type simple-03): 6 vị trí xếp 2 cột; hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <CareersSection />
      <CareersSection theme="brand" aria-label="Open positions, brand" />
    </div>
  )
}
