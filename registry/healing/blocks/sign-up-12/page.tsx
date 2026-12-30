import { SignUpSplit } from "@/registry/healing/blocks/sign-up-07/components/signup-split"
import { ReportsCarousel } from "@/registry/healing/blocks/sign-up-12/components/reports-carousel"

// Trang đăng ký chia đôi (Figma Sign up page type split-carousel); dưới 1024 chỉ còn cột form.
export default function Page() {
  return <SignUpSplit variant="carousel" carousel={<ReportsCarousel />} />
}
