import * as React from "react"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"
import AsteriskIcon from "@healing-icons/react/outline/asterisk"
import CirclePlayIcon from "@healing-icons/react/outline/circle-play"

import { cn } from "@/registry/healing/lib/utils"
import { LaptopMockup } from "@/registry/healing/blocks/features-11/components/laptop-mockup"
import { IphoneMockup } from "@/registry/healing/blocks/features-40/components/iphone-mockup"
import { MockupDashboard } from "@/registry/healing/blocks/features-40/components/mockup-dashboard"
import { Button } from "@/registry/healing/ui/button"
import { SocialLogo } from "@/registry/healing/ui/social-button"
import { VideoPlayer } from "@/registry/healing/ui/video-player"

// Block email-template-01, 03, 04, 05 (Figma Email template 1387:210037, type simple-welcome-01, simple-verification, simple-invite,
// simple-welcome-02): email mẫu rộng 640, đệm 32, nền bg-primary. Đây là bản xem trước trên web (bố cục, chữ, token); gửi email thật
// thì dựng lại bằng bảng HTML và style inline theo cùng số đo.
// Đầu (.Email template header left-aligned): đệm 24, logo md (logomark 32, chữ Text xl Bold), hàng link Text md Semibold cách 16
// (chỉ simple-welcome-01), cách logo 32. Thân: đệm 32 trên dưới, 24 hai bên, các khối cách 32 (simple-welcome-01), 24 hoặc 48;
// chữ Text md text-tertiary, các đoạn cách nhau một cỡ chữ, nút md primary.
// Chân (.Email template footer left-aligned): đệm 32 24, chữ Text sm text-tertiary có link gạch chân text-brand-secondary, cách 48
// hàng logo (logomark 24) và ba logo mạng xã hội 20 xám cách 16.
// Block email-template-02, 06, 07, 09 (image-welcome, video-welcome-01, 02, 03): ảnh 528x320 là ô nền, video là Video player md
// (bản xem trước; email thật thay bằng ảnh có nút phát dẫn tới trang video). Tiêu đề Display xs (24) Semibold, chữ Text lg cách 16.
// Đầu center-aligned: logo giữa; left-aligned có link: "Log in" Text md Semibold và ba logo mạng xã hội fg-primary cách 24, cùng hàng logo.
// Chân center-aligned có actions: "Download the app" Text md Semibold, mô tả Text sm, hai nút tải app (như footer-07) cách 24, ba logo
// mạng xã hội, chữ cam kết và bản quyền; center-aligned-divider: vạch trên, chữ, bốn link Text sm cách 16, bản quyền. Chữ giữa.
// Block email-template-08, 10 (mockup-01, mockup-02): mockup-01 là khung laptop (features-11) 528 thu nhỏ 0.6875, cao 304 như Figma;
// chân left-aligned có actions ("Download the app" và hai nút tải app bên trái, trên chữ cam kết). mockup-02 là ô bg-tertiary
// 528x400 cắt mép có hai khung iPhone 244 (features-40, dựng 314 thu nhỏ) ở (60, 64) và (224, 32), chữ Text lg căn giữa.
// Mobile: laptop và ô điện thoại thu nhỏ theo bề rộng 263 (màn 375 trừ đệm 32 và 24 hai bên).
// Figma có dấu gạch ngang dài trong chữ mẫu (giữa "fun" và "welcome", trước "The team", giữa "email" và "we’ll"): code dùng dấu
// phẩy và bỏ dấu.

export type EmailTemplateType =
  | "simple-welcome-01"
  | "image-welcome"
  | "simple-verification"
  | "simple-invite"
  | "simple-welcome-02"
  | "video-welcome-01"
  | "video-welcome-02"
  | "video-welcome-03"
  | "mockup-01"
  | "mockup-02"

// Logo Instagram chưa có trong social-logos.tsx nên vẽ tại đây (Figma Social icon instagram grayscale).
const INSTAGRAM = [
  "M10 1.80078C12.6719 1.80078 12.9883 1.8125 14.0391 1.85937C15.0156 1.90234 15.543 2.06641 15.8945 2.20313C16.3594 2.38281 16.6953 2.60156 17.043 2.94922C17.3945 3.30078 17.6094 3.63281 17.7891 4.09766C17.9258 4.44922 18.0898 4.98047 18.1328 5.95312C18.1797 7.00781 18.1914 7.32422 18.1914 9.99219C18.1914 12.6641 18.1797 12.9805 18.1328 14.0313C18.0898 15.0078 17.9258 15.5352 17.7891 15.8867C17.6094 16.3516 17.3906 16.6875 17.043 17.0352C16.6914 17.3867 16.3594 17.6016 15.8945 17.7813C15.543 17.918 15.0117 18.082 14.0391 18.125C12.9844 18.1719 12.668 18.1836 10 18.1836C7.32813 18.1836 7.01172 18.1719 5.96094 18.125C4.98438 18.082 4.45703 17.918 4.10547 17.7813C3.64063 17.6016 3.30469 17.3828 2.95703 17.0352C2.60547 16.6836 2.39063 16.3516 2.21094 15.8867C2.07422 15.5352 1.91016 15.0039 1.86719 14.0313C1.82031 12.9766 1.80859 12.6602 1.80859 9.99219C1.80859 7.32031 1.82031 7.00391 1.86719 5.95312C1.91016 4.97656 2.07422 4.44922 2.21094 4.09766C2.39063 3.63281 2.60938 3.29688 2.95703 2.94922C3.30859 2.59766 3.64063 2.38281 4.10547 2.20313C4.45703 2.06641 4.98828 1.90234 5.96094 1.85937C7.01172 1.8125 7.32813 1.80078 10 1.80078ZM10 0C7.28516 0 6.94531 0.0117187 5.87891 0.0585938C4.81641 0.105469 4.08594 0.277344 3.45313 0.523438C2.79297 0.78125 2.23438 1.12109 1.67969 1.67969C1.12109 2.23438 0.78125 2.79297 0.523438 3.44922C0.277344 4.08594 0.105469 4.8125 0.0585938 5.875C0.0117188 6.94531 0 7.28516 0 10C0 12.7148 0.0117188 13.0547 0.0585938 14.1211C0.105469 15.1836 0.277344 15.9141 0.523438 16.5469C0.78125 17.207 1.12109 17.7656 1.67969 18.3203C2.23438 18.875 2.79297 19.2188 3.44922 19.4727C4.08594 19.7188 4.8125 19.8906 5.875 19.9375C6.94141 19.9844 7.28125 19.9961 9.99609 19.9961C12.7109 19.9961 13.0508 19.9844 14.1172 19.9375C15.1797 19.8906 15.9102 19.7188 16.543 19.4727C17.1992 19.2188 17.7578 18.875 18.3125 18.3203C18.8672 17.7656 19.2109 17.207 19.4648 16.5508C19.7109 15.9141 19.8828 15.1875 19.9297 14.125C19.9766 13.0586 19.9883 12.7188 19.9883 10.0039C19.9883 7.28906 19.9766 6.94922 19.9297 5.88281C19.8828 4.82031 19.7109 4.08984 19.4648 3.45703C19.2188 2.79297 18.8789 2.23438 18.3203 1.67969C17.7656 1.125 17.207 0.78125 16.5508 0.527344C15.9141 0.28125 15.1875 0.109375 14.125 0.0625C13.0547 0.0117188 12.7148 0 10 0Z",
  "M10 4.86328C7.16406 4.86328 4.86328 7.16406 4.86328 10C4.86328 12.8359 7.16406 15.1367 10 15.1367C12.8359 15.1367 15.1367 12.8359 15.1367 10C15.1367 7.16406 12.8359 4.86328 10 4.86328ZM10 13.332C8.16016 13.332 6.66797 11.8398 6.66797 10C6.66797 8.16016 8.16016 6.66797 10 6.66797C11.8398 6.66797 13.332 8.16016 13.332 10C13.332 11.8398 11.8398 13.332 10 13.332Z",
  "M16.5391 4.66012C16.5391 5.32418 16 5.85934 15.3398 5.85934C14.6758 5.85934 14.1406 5.32027 14.1406 4.66012C14.1406 3.99605 14.6797 3.4609 15.3398 3.4609C16 3.4609 16.5391 3.99996 16.5391 4.66012Z",
]

const LINK =
  "rounded-xs box-decoration-clone underline underline-offset-2 outline-none focus-visible:shadow-focus-ring"

/** Logo tạm (logomark brand có AsteriskIcon và chữ) như navbar-01: thay bằng logo thật của sản phẩm. */
function EmailLogo({ small = false }: { small?: boolean }) {
  return (
    <a
      href="#home"
      className={cn(
        "flex w-fit items-center rounded-xs outline-none focus-visible:shadow-focus-ring",
        small ? "gap-sm" : "gap-md"
      )}
    >
      <span
        aria-hidden
        className={cn(
          "flex items-center justify-center bg-brand-solid text-fg-white",
          small ? "size-6 rounded-sm" : "size-8 rounded-md"
        )}
      >
        <AsteriskIcon className={small ? "size-4" : "size-5"} />
      </span>
      <span
        className={cn("font-bold text-primary", small ? "text-md" : "text-xl")}
      >
        Healing UI
      </span>
    </a>
  )
}

function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex gap-2xl text-fg-quaternary", className)}>
      {(["x", "facebook"] as const).map((social) => (
        <li key={social} className="flex">
          <a
            href={`#${social}`}
            aria-label={social === "x" ? "X" : "Facebook"}
            className="flex size-5 rounded-xs outline-none focus-visible:shadow-focus-ring"
          >
            <SocialLogo social={social} variant="mono" />
          </a>
        </li>
      ))}
      <li className="flex">
        <a
          href="#instagram"
          aria-label="Instagram"
          className="flex size-5 rounded-xs outline-none focus-visible:shadow-focus-ring"
        >
          <svg
            viewBox="0 0 20 20"
            aria-hidden="true"
            focusable="false"
            className="size-5"
          >
            {INSTAGRAM.map((d) => (
              <path key={d.slice(0, 12)} d={d} fill="currentColor" />
            ))}
          </svg>
        </a>
      </li>
    </ul>
  )
}

type HeaderVariant = "left" | "left-links" | "left-social" | "center"

function EmailHeader({ variant }: { variant: HeaderVariant }) {
  if (variant === "center") {
    return (
      <header className="flex justify-center p-4xl">
        <EmailLogo />
      </header>
    )
  }
  if (variant === "left-social") {
    return (
      <header className="flex flex-wrap items-center justify-between gap-x-4xl gap-y-xl p-4xl">
        <EmailLogo />
        <div className="flex items-center gap-4xl">
          <a
            href="#login"
            className="rounded-xs text-md font-semibold text-primary outline-none focus-visible:shadow-focus-ring"
          >
            Log in
          </a>
          <SocialLinks className="text-fg-primary" />
        </div>
      </header>
    )
  }
  const links = variant === "left-links"
  return (
    <header className="flex flex-col gap-5xl p-4xl">
      <EmailLogo />
      {links && (
        <nav aria-label="Email">
          <ul className="flex flex-wrap gap-x-2xl gap-y-md text-md font-semibold text-primary">
            {["Home", "Blog", "Tutorials", "Support"].map((label) => (
              <li key={label} className="flex">
                <a
                  href={`#${label.toLowerCase()}`}
                  className="rounded-xs outline-none focus-visible:shadow-focus-ring"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}

type FooterVariant = "left" | "left-app" | "center-app" | "center-divider"

const UNSUBSCRIBE = (
  <>
    If you’d prefer to not receive these emails, please{" "}
    <a href="#unsubscribe" className={cn(LINK, "text-brand-secondary")}>
      unsubscribe
    </a>
    .
  </>
)

function AppButtons({ center }: { center?: boolean }) {
  return (
    <div className={cn("flex flex-wrap gap-xl", center && "justify-center")}>
      <Button size="sm" hierarchy="secondary" render={<a href="#ios-app" />}>
        iOS app
      </Button>
      <Button
        size="sm"
        hierarchy="secondary"
        render={<a href="#android-app" />}
      >
        Android app
      </Button>
    </div>
  )
}

function DownloadApp({ center = false }: { center?: boolean }) {
  return (
    <div className={cn("flex flex-col gap-4xl", center && "items-center")}>
      <div className="flex flex-col gap-md">
        <p className="text-md font-semibold text-primary">Download the app</p>
        <p className="text-sm text-tertiary">
          Get the most of Healing UI by installing our new mobile app.
        </p>
      </div>
      <AppButtons center={center} />
    </div>
  )
}

function EmailFooter({ variant }: { variant: FooterVariant }) {
  if (variant === "center-app") {
    return (
      <footer className="flex flex-col items-center gap-5xl px-4xl py-5xl text-center">
        <DownloadApp center />
        <SocialLinks />
        <p className="text-sm text-tertiary">
          Healing UI is committed to sustainable building. This email was sent
          with 200% carbon offset. {UNSUBSCRIBE}
          <br />© 2026 Healing UI
          <br />
          100 Smith Street, Melbourne VIC 3000
        </p>
      </footer>
    )
  }
  if (variant === "center-divider") {
    return (
      <footer className="flex flex-col items-center gap-5xl px-4xl py-5xl text-center text-sm text-tertiary">
        <hr className="-mb-px w-full border-t border-secondary" />
        <p>
          You’re receiving this email because you subscribed to receive
          marketing emails. {UNSUBSCRIBE}
        </p>
        <ul className="flex gap-2xl">
          {["Terms", "Privacy", "Cookies", "Contact us"].map((label) => (
            <li key={label} className="flex">
              <a
                href={`#${label.toLowerCase().replace(/\s+/g, "-")}`}
                className={LINK}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <p>
          © 2026 Healing UI
          <br />
          100 Smith Street, Melbourne VIC 3000
        </p>
      </footer>
    )
  }
  return (
    <footer className="flex flex-col gap-7xl px-4xl py-5xl">
      {variant === "left-app" && <DownloadApp />}
      <p className="text-sm text-tertiary">
        This email was sent to{" "}
        <a
          href="mailto:username@example.com"
          className={cn(LINK, "text-brand-secondary")}
        >
          username@example.com
        </a>
        . If you&apos;d rather not receive this kind of email, you can{" "}
        <a href="#unsubscribe" className={cn(LINK, "text-brand-secondary")}>
          unsubscribe
        </a>{" "}
        or{" "}
        <a href="#preferences" className={cn(LINK, "text-brand-secondary")}>
          manage your email preferences
        </a>
        .
        <br />© 2099 Healing, 100 Smith Street, Melbourne VIC 3000
      </p>
      <div className="flex items-center justify-between gap-7xl">
        <EmailLogo small />
        <SocialLinks />
      </div>
    </footer>
  )
}

const SIGN_OFF = (
  <p>
    Thanks,
    <br />
    The team
  </p>
)

function Code({ value }: { value: string }) {
  return (
    <div
      role="group"
      aria-label={`Verification code ${value}`}
      // Mã số đọc từ trái sang phải ở mọi ngôn ngữ, chỉ chỗ đứng của cả hàng theo chiều của trang.
      className="flex gap-md rtl:flex-row-reverse rtl:justify-end"
    >
      {value.split("").map((digit, i) => (
        <span
          key={i}
          aria-hidden
          className="flex size-11.5 items-center justify-center rounded-lg bg-primary text-display-sm font-medium text-primary shadow-xs inset-ring-2 inset-ring-(--color-border-control) print:break-inside-avoid"
        >
          {digit}
        </span>
      ))}
    </div>
  )
}

const UPDATES = [
  {
    link: "Healing UI changelog",
    text: "Weekly new updates and improvements to Healing UI.",
  },
  {
    link: "Follow us on (X) Twitter",
    text: "Stay up-to-date with the latest announcements and jobs.",
  },
  {
    link: "Why we’re building Healing UI",
    text: "Healing UI is a new standard of design system and UI kit.",
  },
]

// Video mẫu chỉ có trên website Healing UI: thay src, poster bằng video của bạn.
function Video() {
  return (
    <VideoPlayer
      size="md"
      label="Healing UI intro, video"
      src="/examples/sample-video.webm"
      poster="/examples/sample-video-poster.jpg"
      preload="metadata"
      className="w-full max-w-[none]"
    />
  )
}

function Divider() {
  return <hr className="-mb-px w-20 border-t border-secondary" />
}

function Body({ type }: { type: EmailTemplateType }) {
  if (type === "mockup-01") {
    return (
      <div className="flex flex-col items-start gap-7xl px-4xl py-5xl">
        <div className="flex h-[152px] w-full items-start justify-center tablet:h-[304px] print:contain-size">
          <LaptopMockup className="w-[263px] [--mockup-scale:0.3424] tablet:w-[528px] tablet:[--mockup-scale:0.6875]" />
        </div>
        <div className="flex flex-col items-start gap-5xl">
          <div className="flex flex-col gap-2xl">
            <h1 className="text-display-xs font-semibold text-primary">
              Introducing Healing UI
            </h1>
            <div className="space-y-[1em] text-md text-tertiary">
              <p>
                We’re glad to have you onboard! You’re already on your way to
                creating beautiful visual products.
              </p>
              <p>
                Whether you’re here for your brand, for a cause, or just for
                fun, welcome! If there’s anything you need, we’ll be here every
                step of the way.
              </p>
              {SIGN_OFF}
            </div>
          </div>
          <Button
            size="md"
            iconTrailing={<ArrowRightIcon className="rtl:-scale-x-100" />}
            render={<a href="#download" />}
          >
            Download now
          </Button>
        </div>
      </div>
    )
  }
  if (type === "mockup-02") {
    return (
      <div className="flex flex-col items-center gap-5xl px-4xl py-5xl text-center">
        <div className="relative h-[199px] w-full overflow-hidden bg-tertiary tablet:h-[400px] print:contain-size">
          <div className="absolute top-0 left-1/2 h-[400px] w-[528px] origin-top -translate-x-1/2 scale-[0.498] tablet:scale-100">
            {[
              { start: 60, top: 64 },
              { start: 224, top: 32 },
            ].map((pos) => (
              <div
                key={pos.start}
                className="absolute h-[497px] w-[244px]"
                style={{ insetInlineStart: pos.start, top: pos.top }}
              >
                <IphoneMockup className="w-[314px] origin-[0_0] scale-[0.7771] desktop:w-[314px] rtl:origin-top-right">
                  <MockupDashboard />
                </IphoneMockup>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-2xl">
          <h1 className="text-display-xs font-semibold text-primary">
            Welcome to Healing UI!
          </h1>
          <p className="text-lg text-tertiary">
            Hi Olivia, thanks for checking out Healing UI. Get the most of
            Healing UI by installing our new mobile app.
          </p>
        </div>
        <AppButtons />
        <p className="text-lg text-tertiary">
          If you have any questions, just reply to this email, we’ll be happy to
          hear from you!
        </p>
      </div>
    )
  }
  if (type === "simple-welcome-01") {
    return (
      <div className="flex flex-col items-start gap-5xl px-4xl py-5xl text-md text-tertiary">
        <div className="space-y-[1em]">
          <p>Hi Olivia,</p>
          <p>
            We’re glad to have you onboard! You’re already on your way to
            creating beautiful visual products.
          </p>
          <p>
            Whether you’re here for your brand, for a cause, or just for fun,
            welcome! If there’s anything you need, we’ll be here every step of
            the way.
          </p>
          {SIGN_OFF}
        </div>
        <Button size="md" render={<a href="#login" />}>
          Log in
        </Button>
      </div>
    )
  }
  if (type === "image-welcome") {
    return (
      <div className="flex flex-col items-start gap-7xl px-4xl py-5xl">
        <div aria-hidden className="h-80 w-full bg-tertiary" />
        <div className="flex flex-col gap-2xl">
          <h1 className="text-display-xs font-semibold text-primary">
            Hi Olivia,
          </h1>
          <div className="space-y-[1em] text-lg text-tertiary">
            <p>
              We’re glad to have you onboard! You’re already on your way to
              creating beautiful visual products.
            </p>
            <p>
              Whether you’re here for your brand, for a cause, or just for fun,
              welcome! If there’s anything you need, we’ll be here every step of
              the way.
            </p>
            {SIGN_OFF}
          </div>
        </div>
        <Button size="md" render={<a href="#login" />}>
          Log in
        </Button>
      </div>
    )
  }
  if (type === "video-welcome-01") {
    return (
      <div className="flex flex-col gap-5xl px-4xl py-5xl text-md text-tertiary">
        <div className="space-y-[1em]">
          <p>Hi Olivia,</p>
          <p>
            Welcome to Healing UI! You’re already on your way to creating
            beautiful visual products.
          </p>
          <p>
            We’ve created a quick intro video to get you up and running as soon
            as possible. If you have any questions,{" "}
            <a href="#contact" className={LINK}>
              please get in touch
            </a>
            .
          </p>
        </div>
        <Video />
        {SIGN_OFF}
      </div>
    )
  }
  if (type === "video-welcome-02") {
    return (
      <div className="flex flex-col items-center gap-5xl px-4xl py-5xl">
        <div className="flex flex-col gap-2xl self-stretch text-center">
          <h1 className="text-display-xs font-semibold text-primary">
            How to get up and running
          </h1>
          <p className="text-lg text-tertiary">
            We’ve created a quick intro video to get you up and running as soon
            as possible. Don’t hesitate to{" "}
            <a href="#contact" className={LINK}>
              get in touch
            </a>
            .
          </p>
        </div>
        <Video />
        <Button
          size="md"
          iconLeading={<CirclePlayIcon />}
          render={<a href="#watch" />}
        >
          Watch video
        </Button>
      </div>
    )
  }
  if (type === "video-welcome-03") {
    return (
      <div className="flex flex-col items-center gap-7xl px-4xl py-5xl">
        <Video />
        <div className="flex flex-col gap-2xl self-stretch text-center">
          <h1 className="text-display-xs font-semibold text-primary">
            Welcome to Healing UI!
          </h1>
          <p className="text-lg text-tertiary">
            Hi Olivia, thanks for checking out Healing UI. Here are a few tips
            to help you get up and running as soon as possible. If you have any
            questions, just reply to this email, we’ll be happy to hear from
            you!
          </p>
        </div>
        <div className="flex gap-xl">
          <Button
            size="md"
            hierarchy="secondary"
            iconLeading={<CirclePlayIcon />}
            render={<a href="#watch" />}
          >
            Watch intro
          </Button>
          <Button size="md" render={<a href="#login" />}>
            Log in
          </Button>
        </div>
      </div>
    )
  }
  if (type === "simple-verification") {
    return (
      <div className="flex flex-col items-start gap-4xl px-4xl py-5xl text-md text-tertiary">
        <div className="space-y-[1em]">
          <p>Hi Olivia,</p>
          <p>This is your verification code:</p>
        </div>
        <Code value="3066" />
        <p>
          This code will only be valid for the next 5 minutes. If the code does
          not work, you can use this login verification link:
        </p>
        <Button size="md" render={<a href="#verify" />}>
          Verify email
        </Button>
        {SIGN_OFF}
      </div>
    )
  }
  if (type === "simple-invite") {
    return (
      <div className="flex flex-col items-start gap-4xl px-4xl py-5xl text-md text-tertiary">
        <div className="space-y-[1em]">
          <p>Hi Olivia,</p>
          <p>
            Alicia has invited you to join the team on{" "}
            <span className="font-semibold">Healing UI.</span>
          </p>
        </div>
        <Button size="md" render={<a href="#accept" />}>
          Accept the invite
        </Button>
        {SIGN_OFF}
      </div>
    )
  }
  return (
    <div className="flex flex-col items-start gap-7xl px-4xl py-5xl text-md text-tertiary">
      <div aria-hidden className="h-80 w-full bg-tertiary" />
      <div className="flex w-full flex-col gap-4xl">
        <div className="flex flex-col gap-2xl">
          <h1 className="text-display-xs font-semibold text-primary">
            Welcome to Healing UI
          </h1>
          <div className="space-y-[1em]">
            <p>
              We’re excited to welcome you to Healing UI and we’re even more
              excited about what we’ve got planned. You’re already on your way
              to creating beautiful visual products.
            </p>
            <p>
              Whether you’re here for your brand, for a cause, or just for fun,
              welcome! If there’s anything you need, we’ll be here every step of
              the way.
            </p>
          </div>
        </div>
        {UPDATES.map((item) => (
          <React.Fragment key={item.link}>
            <Divider />
            <div className="flex flex-col gap-md">
              <a
                href="#updates"
                className={cn(LINK, "w-fit font-semibold text-brand-secondary")}
              >
                {item.link} →
              </a>
              <p>{item.text}</p>
            </div>
          </React.Fragment>
        ))}
        <Divider />
        <div className="space-y-[1em]">
          <p>
            Thanks for signing up. If you have any questions, send us a message
            at{" "}
            <a
              href="mailto:hi@example.com"
              className={cn(LINK, "font-semibold text-brand-secondary")}
            >
              hi@example.com
            </a>{" "}
            or on{" "}
            <a
              href="#x"
              className={cn(LINK, "font-semibold text-brand-secondary")}
            >
              X (Twitter)
            </a>
            . We’d love to hear from you.
          </p>
          <p>The team</p>
        </div>
      </div>
      <Button size="md" render={<a href="#get-started" />}>
        Get started
      </Button>
    </div>
  )
}

const HEADER: Record<EmailTemplateType, HeaderVariant> = {
  "simple-welcome-01": "left-links",
  "image-welcome": "left",
  "simple-verification": "left",
  "simple-invite": "left",
  "simple-welcome-02": "left",
  "video-welcome-01": "center",
  "video-welcome-02": "left-social",
  "video-welcome-03": "left",
  "mockup-01": "left-social",
  "mockup-02": "center",
}

const FOOTER: Record<EmailTemplateType, FooterVariant> = {
  "simple-welcome-01": "left",
  "image-welcome": "left",
  "simple-verification": "left",
  "simple-invite": "left",
  "simple-welcome-02": "left",
  "video-welcome-01": "center-app",
  "video-welcome-02": "left",
  "video-welcome-03": "center-divider",
  "mockup-01": "left-app",
  "mockup-02": "center-divider",
}

type EmailTemplateProps = React.ComponentProps<"article"> & {
  type?: EmailTemplateType
}

export function EmailTemplate({
  type = "simple-welcome-01",
  className,
  ...props
}: EmailTemplateProps) {
  return (
    <article
      data-slot="email-template"
      data-type={type}
      className={cn("mx-auto w-full max-w-[640px] bg-primary p-5xl", className)}
      {...props}
    >
      <EmailHeader variant={HEADER[type]} />
      <Body type={type} />
      <EmailFooter variant={FOOTER[type]} />
    </article>
  )
}
