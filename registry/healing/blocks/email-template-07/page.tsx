import { EmailTemplate } from "@/registry/healing/blocks/email-template-01/components/email-template"

// Email mẫu (Figma Email template type video-welcome-02): video hướng dẫn, đầu có Log in và mạng xã hội, nút Watch video.
export default function Page() {
  return (
    <div className="bg-secondary py-8xl">
      <EmailTemplate type="video-welcome-02" />
    </div>
  )
}
