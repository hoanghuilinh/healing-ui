import { ContactSection } from "@/registry/healing/blocks/contact-01/components/contact-section"

// Section liên hệ (Figma Contact section type simple-icons-02: ba kênh liên hệ), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <ContactSection aria-label="Get in touch" />
      <ContactSection theme="brand" aria-label="Get in touch, brand" />
    </div>
  )
}
