import { AuthForm } from "@/registry/healing/blocks/log-in-01/components/auth-form"

// Trang đăng ký (Figma Sign up page type simple): cùng form với log-in-01, mở sẵn tab Sign up.
// Desktop đệm trên 96, dưới 48; mobile đệm 48 trên, lề 16.
export default function Page() {
  return (
    <main className="flex min-h-svh flex-col items-center bg-primary px-2xl pt-7xl pb-7xl tablet:px-3xl tablet:pt-10xl print:min-h-0">
      <AuthForm defaultMode="signup" />
    </main>
  )
}
