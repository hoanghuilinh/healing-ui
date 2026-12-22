import { ContactChannels } from "@/registry/healing/blocks/contact-03/components/contact-channels"

// Section liên hệ chỉ gồm ba kênh (Figma Contact section type simple-icons-01), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <ContactChannels aria-label="Contact channels" />
      <ContactChannels theme="brand" aria-label="Contact channels, brand" />
    </div>
  )
}
