import {
  LogInPrompt,
  SignUpForm,
  SignUpHeader,
} from "@/registry/healing/blocks/sign-up-02/components/signup-form"

// Trang đăng ký, form trong card tách khỏi đầu trang (Figma Sign up page type card-separated).
// Desktop: nền bg-secondary, cột 440, card bg-primary radius 16 đệm 32 40 shadow-sm; đệm trang trên 96, dưới 48.
// Mobile: card tràn hai mép, đệm 32 16, không bo, không bóng; đệm trên 48.
export default function Page() {
  return (
    <main className="flex min-h-svh flex-col items-center bg-secondary pt-7xl pb-7xl tablet:px-3xl tablet:pt-10xl print:min-h-0">
      <div className="flex w-full flex-col gap-5xl tablet:max-w-[440px]">
        <SignUpHeader
          description="Start your 30-day free trial."
          className="px-2xl tablet:px-0"
        />
        <div className="bg-primary px-2xl py-5xl tablet:rounded-2xl tablet:px-6xl tablet:shadow-sm tablet:forced-edge">
          <SignUpForm />
        </div>
        <LogInPrompt className="px-2xl tablet:px-0" />
      </div>
    </main>
  )
}
