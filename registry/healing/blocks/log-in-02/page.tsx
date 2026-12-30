import {
  LoginForm,
  LoginHeader,
  SignUpPrompt,
} from "@/registry/healing/blocks/log-in-02/components/login-form"

// Trang đăng nhập, form trong card tách khỏi đầu trang (Figma Log in page type card-separated).
// Desktop: nền bg-secondary, cột 440, card bg-primary radius 16 đệm 32 shadow-sm; đệm trang trên 96, dưới 48.
// Mobile: card tràn hai mép, không bo, không bóng; đệm trên 48; dòng Sign up nằm ngay dưới đầu trang.
export default function Page() {
  return (
    <main className="flex min-h-svh flex-col items-center bg-secondary pt-7xl pb-7xl tablet:px-3xl tablet:pt-10xl print:min-h-0">
      <div className="flex w-full flex-col gap-5xl tablet:max-w-[440px]">
        <LoginHeader
          title="Log in to your account"
          description="Welcome back! Please enter your details."
          className="px-2xl tablet:px-0"
        />
        <SignUpPrompt className="px-2xl tablet:hidden" />
        <div className="bg-primary px-2xl pt-5xl pb-6xl tablet:rounded-2xl tablet:p-5xl tablet:shadow-sm tablet:forced-edge">
          <LoginForm />
        </div>
        <SignUpPrompt className="max-tablet:hidden" />
      </div>
    </main>
  )
}
