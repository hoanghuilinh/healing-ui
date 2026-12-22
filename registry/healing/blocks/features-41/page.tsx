import { FeaturesLargeScreen } from "@/registry/healing/blocks/features-41/components/features-large-screen"

// Section tính năng (Figma Features section type large-screen-mockup-01), theme default (Figma chỉ có default).
export default function Page() {
  return (
    <div className="flex flex-col">
      <FeaturesLargeScreen
        variant="modern"
        aria-label="Cutting-edge features for advanced analytics"
      />
    </div>
  )
}
