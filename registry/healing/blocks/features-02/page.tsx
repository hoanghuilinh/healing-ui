import { FeaturesTrio } from "@/registry/healing/blocks/features-02/components/features-trio"

// Section tính năng (Figma Features section type simple-icons-01), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <FeaturesTrio aria-label="Beautiful analytics to grow smarter" />
      <FeaturesTrio
        theme="brand"
        aria-label="Beautiful analytics to grow smarter, brand"
      />
    </div>
  )
}
