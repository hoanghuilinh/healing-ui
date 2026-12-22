import { EmailTemplate } from "@/registry/healing/blocks/email-template-01/components/email-template"

// Email mẫu (Figma Email template type simple-welcome-01): chào mừng có hàng link ở đầu.
export default function Page() {
  return (
    <div className="bg-secondary py-8xl">
      <EmailTemplate type="simple-welcome-01" />
    </div>
  )
}
