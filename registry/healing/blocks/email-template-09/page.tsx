import { EmailTemplate } from "@/registry/healing/blocks/email-template-01/components/email-template"

// Email mẫu (Figma Email template type video-welcome-03): video ở đầu, tiêu đề, hai nút, chân có vạch ngăn.
export default function Page() {
  return (
    <div className="bg-secondary py-8xl">
      <EmailTemplate type="video-welcome-03" />
    </div>
  )
}
