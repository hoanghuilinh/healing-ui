import { FeaturesTabsSide } from "@/registry/healing/blocks/features-32/components/features-tabs-side"

// Section tính năng (Figma Features section type tabs-mockup-06), theme default (Figma chỉ có default).
export default function Page() {
  return (
    <div className="flex flex-col">
      <FeaturesTabsSide
        variant="screen-phone"
        aria-label="Overflowing with useful features"
      />
    </div>
  )
}
