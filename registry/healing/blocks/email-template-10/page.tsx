import { EmailTemplate } from "@/registry/healing/blocks/email-template-01/components/email-template"

// Email mẫu (Figma Email template type mockup-02): hai khung iPhone, chữ căn giữa, hai nút tải app, chân có vạch ngăn.
export default function Page() {
  return (
    <div className="bg-secondary py-8xl">
      <EmailTemplate type="mockup-02" />
    </div>
  )
}
