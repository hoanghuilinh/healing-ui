import { ContactSplit } from "@/registry/healing/blocks/contact-04/components/contact-split"

// Section liên hệ căn trái (Figma Contact section type simple-icons-03), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <ContactSplit aria-label="Get in touch" />
      <ContactSplit theme="brand" aria-label="Get in touch, brand" />
    </div>
  )
}
