import { FeaturesTabsMockup } from "@/registry/healing/blocks/features-27/components/features-tabs-mockup"

// Section tính năng (Figma Features section type tabs-mockup-01), theme default (Figma chỉ có default).
export default function Page() {
  return (
    <div className="flex flex-col">
      <FeaturesTabsMockup
        variant="screen"
        aria-label="Cutting-edge features for advanced analytics"
      />
    </div>
  )
}
