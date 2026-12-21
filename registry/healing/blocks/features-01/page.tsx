import { FeaturesSection } from "@/registry/healing/blocks/features-01/components/features-section"

// Section tính năng (Figma Features section type simple-icons-02), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <FeaturesSection aria-label="Beautiful analytics to grow smarter" />
      <FeaturesSection theme="brand" aria-label="Beautiful analytics to grow smarter, brand" />
    </div>
  )
}
