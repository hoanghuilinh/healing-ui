import { FeaturesLinks } from "@/registry/healing/blocks/features-03/components/features-links"

// Section tính năng (Figma Features section type simple-icons-03), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <FeaturesLinks aria-label="Beautiful analytics to grow smarter" />
      <FeaturesLinks
        theme="brand"
        aria-label="Beautiful analytics to grow smarter, brand"
      />
    </div>
  )
}
