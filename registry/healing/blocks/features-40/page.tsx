import { FeaturesCenterMockup } from "@/registry/healing/blocks/features-40/components/features-center-mockup"

// Section tính năng (Figma Features section type center-mockup-02), theme default (Figma chỉ có default).
export default function Page() {
  return (
    <div className="flex flex-col">
      <FeaturesCenterMockup
        variant="devices"
        aria-label="Cutting-edge features for advanced analytics"
      />
    </div>
  )
}
