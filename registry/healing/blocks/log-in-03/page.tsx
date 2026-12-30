import {
  LoginForm,
  LoginHeader,
  SignUpPrompt,
} from "@/registry/healing/blocks/log-in-02/components/login-form"

// Trang đăng nhập, đầu trang và form chung một card (Figma Log in page type card-combined).
// Desktop: nền bg-secondary, card 440 bg-primary radius 16 đệm 32 40 shadow-sm, các khối cách 24; đệm trang trên 96, dưới 48.
// Mobile: không có card (nền bg-primary), lề 16, đệm trên 48. Nhãn Email có dấu bắt buộc.
export default function Page() {
  return (
    <main className="flex min-h-svh flex-col items-center bg-primary px-2xl pt-7xl pb-7xl tablet:bg-secondary tablet:px-3xl tablet:pt-10xl print:min-h-0">
      <div className="flex w-full flex-col gap-4xl tablet:max-w-[440px] tablet:rounded-2xl tablet:bg-primary tablet:px-6xl tablet:py-5xl tablet:shadow-sm tablet:forced-edge">
        <LoginHeader
          title="Welcome back"
          description="Please enter your details."
        />
        <LoginForm required />
        <SignUpPrompt />
      </div>
    </main>
  )
}
