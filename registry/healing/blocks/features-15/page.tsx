import { FeaturesAlternatingChecks } from "@/registry/healing/blocks/features-15/components/features-alternating-checks"

// Section tính năng (Figma Features section type alternating-layout-01), theme default (Figma chỉ có default).
export default function Page() {
  return (
    <div className="flex flex-col">
      <FeaturesAlternatingChecks aria-label="Beautiful analytics to grow smarter" />
    </div>
  )
}
