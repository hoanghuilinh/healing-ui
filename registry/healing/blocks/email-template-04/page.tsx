import { EmailTemplate } from "@/registry/healing/blocks/email-template-01/components/email-template"

// Email mẫu (Figma Email template type simple-invite): lời mời vào nhóm.
export default function Page() {
  return (
    <div className="bg-secondary py-8xl">
      <EmailTemplate type="simple-invite" />
    </div>
  )
}
