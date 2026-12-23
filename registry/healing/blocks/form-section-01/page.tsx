import { EventForm } from "@/registry/healing/blocks/form-section-01/components/event-form"

// Biểu mẫu dài chia nhóm (Figma Section label 5013:376534 và Section footer type section 3275:372571): nhãn nhóm bên trái, trường bên
// phải, hàng nút cuối có vạch trên.
export default function Page() {
  return (
    <div className="mx-auto w-full max-w-320 px-2xl py-5xl tablet:px-5xl tablet:py-7xl">
      <EventForm />
    </div>
  )
}
