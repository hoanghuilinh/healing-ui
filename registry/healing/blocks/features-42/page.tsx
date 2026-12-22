import { FeaturesLargeScreen } from "@/registry/healing/blocks/features-42/components/features-large-screen"

// Section tính năng (Figma Features section type large-screen-mockup-02), theme default (Figma chỉ có default).
export default function Page() {
  return (
    <div className="flex flex-col">
      <FeaturesLargeScreen
        variant="plain"
        aria-label="Cutting-edge features for advanced analytics"
      />
    </div>
  )
}
