import {
  SignUpEmailSocial,
  SignUpHeader,
} from "@/registry/healing/blocks/sign-up-02/components/signup-form"
import { Link } from "@/registry/healing/ui/link"

// Trang đăng ký ưu tiên mạng xã hội (Figma Sign up page type simple-social-login-leading): logomark và tiêu đề; Google, GitHub;
// Divider; email và Get started; link Continue with SAML SSO. Cột 360, các khối cách 32; đệm trên 96 (mobile 48).
export default function Page() {
  return (
    <main className="flex min-h-svh flex-col items-center bg-primary px-2xl pt-7xl pb-7xl tablet:px-3xl tablet:pt-10xl print:min-h-0">
      <div className="flex w-full max-w-[360px] flex-col gap-5xl">
        <SignUpHeader compact />
        <SignUpEmailSocial order="social-first" />
        <Link href="#sso" size="sm" className="self-center">
          Continue with SAML SSO
        </Link>
      </div>
    </main>
  )
}
