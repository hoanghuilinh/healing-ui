import { FeaturesTabsMockup } from "@/registry/healing/blocks/features-30/components/features-tabs-mockup"

// Section tính năng (Figma Features section type tabs-mockup-04), theme default (Figma chỉ có default).
export default function Page() {
  return (
    <div className="flex flex-col">
      <FeaturesTabsMockup
        variant="notifications"
        aria-label="Cutting-edge features for advanced analytics"
      />
    </div>
  )
}
