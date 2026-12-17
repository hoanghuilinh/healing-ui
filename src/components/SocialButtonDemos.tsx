"use client"

import { SocialButton, SocialButtonGroup, type SocialNetwork } from "@/registry/healing/ui/social-button"

const ALL: SocialNetwork[] = ["google", "facebook", "github", "apple", "figma", "dribbble", "x"]

/** Ba theme cho đủ 7 hãng. */
export function ThemesDemo() {
  return (
    <div className="grid w-full gap-3xl desktop:grid-cols-3">
      {(["brand", "color", "gray"] as const).map((theme) => (
        <SocialButtonGroup key={theme} aria-label={`Theme ${theme}`}>
          {ALL.map((s) => (
            <SocialButton key={s} social={s} theme={theme} />
          ))}
        </SocialButtonGroup>
      ))}
    </div>
  )
}

/** Form đăng nhập: nhóm kiểu buttons và kiểu icons. */
export function SignInDemo() {
  return (
    <div className="flex w-full flex-col gap-4xl desktop:flex-row">
      <SocialButtonGroup className="max-w-80">
        <SocialButton social="google" theme="color" />
        <SocialButton social="apple" theme="color" />
        <SocialButton social="github" theme="color" />
      </SocialButtonGroup>
      <SocialButtonGroup layout="icons" className="max-w-80" aria-label="Đăng nhập bằng">
        <SocialButton social="google" theme="color" iconOnly />
        <SocialButton social="apple" theme="color" iconOnly />
        <SocialButton social="figma" theme="color" iconOnly />
        <SocialButton social="x" theme="color" iconOnly />
      </SocialButtonGroup>
    </div>
  )
}

/** Size md, lg; có chữ và chỉ logo. */
export function SizesDemo() {
  return (
    <div className="flex flex-wrap items-center gap-xl">
      <SocialButton social="google" theme="color" size="md" />
      <SocialButton social="google" theme="color" size="lg" />
      <SocialButton social="facebook" size="md" iconOnly />
      <SocialButton social="facebook" size="lg" iconOnly />
      <SocialButton social="apple" disabled />
    </div>
  )
}
