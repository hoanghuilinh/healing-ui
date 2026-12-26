import { OnboardingCard } from "@/registry/healing/blocks/sidebar-card-07/components/onboarding-card"

// Thẻ các bước bắt đầu (Figma .Nav featured card, type onboarding-steps). Đặt trong SidebarFooter; ở đây rộng 248 như trong thanh bên 280.
export default function Page() {
  return (
    <div className="flex justify-center bg-primary px-2xl py-6xl">
      <div className="w-62">
        <OnboardingCard />
      </div>
    </div>
  )
}
