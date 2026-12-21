import { FeaturesTabsSide } from "@/registry/healing/blocks/features-34/components/features-tabs-side"

// Section tính năng (Figma Features section type tabs-mockup-08), theme default (Figma chỉ có default).
export default function Page() {
  return (
    <div className="flex flex-col">
      <FeaturesTabsSide
        variant="screen-bleed"
        aria-label="Overflowing with useful features"
      />
    </div>
  )
}
