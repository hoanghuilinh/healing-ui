import { FeaturesSideCards } from "@/registry/healing/blocks/features-06/components/features-side-cards"

// Section tính năng (Figma Features section type icon-cards-02), theme default (Figma chỉ có default).
export default function Page() {
  return (
    <div className="flex flex-col">
      <FeaturesSideCards aria-label="Beautiful analytics to grow smarter" />
    </div>
  )
}
