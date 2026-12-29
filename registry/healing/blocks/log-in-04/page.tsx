import { EmailSocialLogin } from "@/registry/healing/blocks/log-in-04/components/email-social-login"

// Trang đăng nhập bằng email hoặc mạng xã hội (Figma Log in page type simple-social-logins): desktop đệm trên 96, dưới 48;
// mobile đệm 48 trên, lề 16.
export default function Page() {
  return (
    <main className="flex min-h-svh flex-col items-center bg-primary px-2xl pt-7xl pb-7xl tablet:px-3xl tablet:pt-10xl print:min-h-0">
      <EmailSocialLogin />
    </main>
  )
}
