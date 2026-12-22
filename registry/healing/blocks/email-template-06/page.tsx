import { EmailTemplate } from "@/registry/healing/blocks/email-template-01/components/email-template"

// Email mẫu (Figma Email template type video-welcome-01): chào mừng có video, đầu logo giữa, chân có nút tải app.
export default function Page() {
  return (
    <div className="bg-secondary py-8xl">
      <EmailTemplate type="video-welcome-01" />
    </div>
  )
}
