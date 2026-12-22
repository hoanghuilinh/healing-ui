import { FeaturesIntegrationsList } from "@/registry/healing/blocks/features-09/components/features-integrations-list"

// Section tính năng (Figma Features section type integrations-icons-03), theme default (Figma chỉ có default).
export default function Page() {
  return (
    <div className="flex flex-col">
      <FeaturesIntegrationsList aria-label="Get more value from your tools" />
    </div>
  )
}
