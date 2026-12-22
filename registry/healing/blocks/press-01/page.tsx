import { PressMentionsSection } from "@/registry/healing/blocks/press-01/components/press-mentions-section"

// Dải logo báo chí (Figma Press mentions section), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <PressMentionsSection />
      <PressMentionsSection theme="brand" aria-label="Press mentions, brand" />
    </div>
  )
}
