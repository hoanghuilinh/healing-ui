import { FeaturesSideText } from "@/registry/healing/blocks/features-04/components/features-side-text"

// Section tính năng (Figma Features section type simple-icons-04), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <FeaturesSideText aria-label="Beautiful analytics to grow smarter" />
      <FeaturesSideText
        theme="brand"
        aria-label="Beautiful analytics to grow smarter, brand"
      />
    </div>
  )
}
