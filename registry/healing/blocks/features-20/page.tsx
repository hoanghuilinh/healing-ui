import { FeaturesPhonesList } from "@/registry/healing/blocks/features-20/components/features-phones-list"

// Section tính năng (Figma Features section type icons-and-mockup-03), theme default (Figma chỉ có default).
export default function Page() {
  return (
    <div className="flex flex-col">
      <FeaturesPhonesList aria-label="Overflowing with useful features" />
    </div>
  )
}
