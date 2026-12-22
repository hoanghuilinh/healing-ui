import { FeaturesTabsSide } from "@/registry/healing/blocks/features-33/components/features-tabs-side"

// Section tính năng (Figma Features section type tabs-mockup-07), theme default (Figma chỉ có default).
export default function Page() {
  return (
    <div className="flex flex-col">
      <FeaturesTabsSide
        variant="laptop"
        aria-label="Overflowing with useful features"
      />
    </div>
  )
}
