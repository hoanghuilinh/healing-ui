import { FeaturesTabsSide } from "@/registry/healing/blocks/features-31/components/features-tabs-side"

// Section tính năng (Figma Features section type tabs-mockup-05), theme default (Figma chỉ có default).
export default function Page() {
  return (
    <div className="flex flex-col">
      <FeaturesTabsSide
        variant="screen"
        aria-label="Overflowing with useful features"
      />
    </div>
  )
}
