import { EmailTemplate } from "@/registry/healing/blocks/email-template-01/components/email-template"

// Email mẫu (Figma Email template type mockup-01): khung laptop, tiêu đề, nút có mũi tên, chân có nút tải app.
export default function Page() {
  return (
    <div className="bg-secondary py-8xl">
      <EmailTemplate type="mockup-01" />
    </div>
  )
}
