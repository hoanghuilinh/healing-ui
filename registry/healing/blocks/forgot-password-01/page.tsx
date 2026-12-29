import { ForgotPasswordFlow } from "@/registry/healing/blocks/forgot-password-01/components/forgot-password-flow"

// Luồng quên mật khẩu (Figma Forgot password page): desktop đệm trên 96, mobile 48, lề 16.
export default function Page() {
  return (
    <main className="flex min-h-svh flex-col items-center bg-primary px-2xl pt-7xl pb-7xl tablet:px-3xl tablet:pt-10xl print:min-h-0">
      <ForgotPasswordFlow />
    </main>
  )
}
