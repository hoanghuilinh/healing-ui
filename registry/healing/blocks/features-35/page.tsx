import { FeaturesTabsSide } from "@/registry/healing/blocks/features-35/components/features-tabs-side"
import { PhonesStage } from "@/registry/healing/blocks/features-35/components/phones-stage"

// Section tính năng (Figma Features section type tabs-mockup-09), theme default (Figma chỉ có default). Mobile không có đệm dưới: hai iPhone chạm đáy section như Figma.
export default function Page() {
  return (
    <div className="flex flex-col">
      <FeaturesTabsSide
        media={<PhonesStage />}
        className="pb-0"
        aria-label="Overflowing with useful features"
      />
    </div>
  )
}
