import { ContactLocations } from "@/registry/healing/blocks/contact-05/components/contact-locations"

// Section danh sách địa điểm (Figma Contact section type simple-icons-04), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <ContactLocations aria-label="Visit our stores" />
      <ContactLocations theme="brand" aria-label="Visit our stores, brand" />
    </div>
  )
}
