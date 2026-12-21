import { ContactOfficesMap } from "@/registry/healing/blocks/contact-16/components/contact-offices-map"

// Section liên hệ (Figma Contact section type icons-and-map-02), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <ContactOfficesMap aria-label="Our locations" />
      <ContactOfficesMap theme="brand" aria-label="Our locations, brand" />
    </div>
  )
}
