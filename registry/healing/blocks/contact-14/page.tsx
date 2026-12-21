import { ContactChannelsMap } from "@/registry/healing/blocks/contact-14/components/contact-channels-map"

// Section liên hệ (Figma Contact section type icons-and-map-01), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <ContactChannelsMap aria-label="Get in touch" />
      <ContactChannelsMap theme="brand" aria-label="Get in touch, brand" />
    </div>
  )
}
