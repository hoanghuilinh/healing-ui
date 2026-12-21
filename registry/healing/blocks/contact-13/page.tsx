import { ContactChannelsForm } from "@/registry/healing/blocks/contact-13/components/contact-channels-form"

// Section liên hệ (Figma Contact section type icons-and-form), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <ContactChannelsForm aria-label="Chat to our friendly team" />
      <ContactChannelsForm
        theme="brand"
        aria-label="Chat to our friendly team, brand"
      />
    </div>
  )
}
