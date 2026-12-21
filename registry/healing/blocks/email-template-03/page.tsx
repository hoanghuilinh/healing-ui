import { EmailTemplate } from "@/registry/healing/blocks/email-template-01/components/email-template"

// Email mẫu (Figma Email template type simple-verification): mã xác minh 4 số và nút xác minh.
export default function Page() {
  return (
    <div className="bg-secondary py-8xl">
      <EmailTemplate type="simple-verification" />
    </div>
  )
}
