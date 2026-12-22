import { ContactOfficesImage } from "@/registry/healing/blocks/contact-15/components/contact-offices-image"

// Section liên hệ (Figma Contact section type icons-and-image), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <ContactOfficesImage aria-label="Chat to our friendly team" />
      <ContactOfficesImage
        theme="brand"
        aria-label="Chat to our friendly team, brand"
      />
    </div>
  )
}
