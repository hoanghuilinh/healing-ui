import { AsteriskIcon } from "@healing-icons/react"

import { AuthForm } from "@/registry/healing/blocks/log-in-01/components/auth-form"
import { Link } from "@/registry/healing/ui/link"

// Trang đăng ký có thanh trên (Figma Sign up page type simple-header-navigation). Từ tablet: thanh cao 72, khung 1280 lề 20,
// logo trái, dòng Log in (md) phải; form cách thanh 96, Tabs track, cuối là link Continue with SAML SSO. Mobile: không có thanh,
// logomark trên tiêu đề, dòng Log in cuối như sign-up-01.
export default function Page() {
  return (
    <div className="flex min-h-svh flex-col items-center bg-primary pb-7xl">
      <header className="hidden h-[72px] w-full max-w-[1280px] items-center justify-between gap-4xl px-3xl tablet:flex">
        <a
          href="#home"
          className="flex items-center gap-md rounded-xs outline-none focus-visible:shadow-focus-ring"
        >
          <span
            aria-hidden
            className="flex size-8 items-center justify-center rounded-md bg-brand-solid text-fg-white"
          >
            <AsteriskIcon className="size-5" />
          </span>
          <span className="text-lg font-semibold text-primary">Healing UI</span>
        </a>
        <p className="flex gap-xs text-md text-tertiary">
          Already have an account?
          <Link href="#log-in" size="md">
            Log in
          </Link>
        </p>
      </header>
      <main className="flex w-full justify-center px-2xl pt-7xl tablet:px-3xl tablet:pt-10xl">
        <AuthForm
          defaultMode="signup"
          passwordRules="length"
          logoClassName="tablet:hidden"
          tabsType="track"
          switchClassName="tablet:hidden"
        >
          <Link
            href="#sso"
            size="sm"
            className="hidden self-center tablet:inline-flex"
          >
            Continue with SAML SSO
          </Link>
        </AuthForm>
      </main>
    </div>
  )
}
