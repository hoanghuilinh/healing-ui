import {
  LogInPrompt,
  SignUpEmailSocial,
  SignUpHeader,
} from "@/registry/healing/blocks/sign-up-02/components/signup-form"

// Trang đăng ký bằng email hoặc mạng xã hội (Figma Sign up page type simple-social-logins): email và Get started; OR; Google,
// GitHub, Facebook, Apple; dòng Log in cuối. Cột 360, các khối cách 32; đệm trên 96 (mobile 48).
export default function Page() {
  return (
    <main className="flex min-h-svh flex-col items-center bg-primary px-2xl pt-7xl pb-7xl tablet:px-3xl tablet:pt-10xl print:min-h-0">
      <div className="flex w-full max-w-[360px] flex-col gap-5xl">
        <SignUpHeader description="Start your 30-day free trial." />
        <SignUpEmailSocial order="email-first" />
        <LogInPrompt />
      </div>
    </main>
  )
}
