import { EmailTemplate } from "@/registry/healing/blocks/email-template-01/components/email-template"

// Email mẫu (Figma Email template type image-welcome): chào mừng có ảnh, tiêu đề và nút Log in.
export default function Page() {
  return (
    <div className="bg-secondary py-8xl">
      <EmailTemplate type="image-welcome" />
    </div>
  )
}
