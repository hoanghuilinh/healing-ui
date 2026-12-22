import { FeaturesCenterMockup } from "@/registry/healing/blocks/features-39/components/features-center-mockup"

// Section tính năng (Figma Features section type center-mockup-01), theme default (Figma chỉ có default).
export default function Page() {
  return (
    <div className="flex flex-col">
      <FeaturesCenterMockup
        variant="screen"
        aria-label="Cutting-edge features for advanced analytics"
      />
    </div>
  )
}
