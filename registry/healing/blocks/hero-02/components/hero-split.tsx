"use client"

import * as React from "react"
import CirclePlayIcon from "@healing-icons/react/outline/circle-play"
import MediaPlayIcon from "@healing-icons/react/fill/media-play"

import { LinePattern } from "@/registry/healing/blocks/hero-19/components/line-pattern"
import { cn } from "@/registry/healing/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { AvatarGroup } from "@/registry/healing/ui/avatar-group"
import { BadgeGroup } from "@/registry/healing/ui/badge-group"
import { Button } from "@/registry/healing/ui/button"
import { buttonVariants } from "@/registry/healing/ui/button-variants"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/registry/healing/ui/field"
import {
  FileUploadItem,
  FileUploadList,
} from "@/registry/healing/ui/file-upload"
import { FileTypeIcon } from "@/registry/healing/ui/file-type-icon"
import { Input } from "@/registry/healing/ui/input"
import { Rating } from "@/registry/healing/ui/rating"

// Block hero-02 đến 06 (Figma Hero header section 1316:3622, type split-image-02 đến 06, phần Section; thanh điều hướng là
// block navbar riêng). split-image-02: như hero-01 (hai nửa, chữ trong khung 576 sát mép giữa) có Badge group, hai nút, ảnh
// nửa phải cắt chéo mép trái (lấn sang 40). split-image-03 đến 06: khung 1280 lề 20, đệm trên 64 dưới 96, chữ trái căn giữa dọc,
// ảnh phải cao 640 cách 32: 03 ảnh 604 bo góc trên trái 160 có hàng đợi tệp (FileUploadItem kính mờ, icon loại tệp) đè mép trái và
// họa tiết đường kẻ ở góc trên phải; 04 ô email và đánh giá;
// 05 nền lưới 96 mờ dần, tiêu đề rộng 768 đè lên ảnh 560 bo góc trên phải và dưới trái 64; 06 nền chấm, ô email, ảnh 560 có nút
// phát video và mũi tên vẽ tay chỉ về ô email. Dưới 1024 xếp dọc: đệm 64, lề 16, chữ rồi ảnh cách 64 (cao 280, 05 và 06 cao 240).
// Ảnh là ô nền bg-tertiary; thay bằng <img> khi có ảnh thật. Họa tiết đường kẻ góc ảnh của split-image-03 không vẽ.

export type HeroSplitType =
  | "split-image-02"
  | "split-image-03"
  | "split-image-04"
  | "split-image-05"
  | "split-image-06"

const GROWTH = {
  title: "People who care about your growth",
  description:
    "Powerful, self-serve product and growth analytics to help you convert, engage, and retain more.",
}
const SERVICE = {
  title: "Customer service software for customer-first teams",
  description:
    "The best customer service software for customer-first teams. Industry-leading email and live chat support.",
}

/** Hai nút xl cách 12; dưới tablet xếp dọc rộng đầy, Sign up lên trên. */
function Actions() {
  return (
    <div className="flex flex-col-reverse gap-xl tablet:flex-row tablet:flex-wrap">
      <Button
        size="xl"
        hierarchy="secondary"
        iconLeading={<CirclePlayIcon />}
        render={<a href="#demo" />}
      >
        Demo
      </Button>
      <Button size="xl" render={<a href="#signup" />}>
        Sign up
      </Button>
    </div>
  )
}

/** Ô email lg và nút xl Get started cách 16 (dưới tablet xếp dọc), rộng 448, gợi ý chính sách bên dưới ô. */
function EmailCapture({ arrow = false }: { arrow?: boolean }) {
  const id = React.useId()
  const [done, setDone] = React.useState(false)
  return (
    <div className="flex flex-col gap-md">
      <form
        className="relative flex w-full flex-col gap-2xl tablet:max-w-[448px] tablet:flex-row tablet:items-start print:break-inside-avoid"
        onSubmit={(event) => {
          event.preventDefault()
          setDone(true)
        }}
      >
        <Field className="flex-1">
          <FieldLabel htmlFor={`${id}-email`} className="sr-only">
            Email
          </FieldLabel>
          <Input
            id={`${id}-email`}
            name="email"
            type="email"
            size="lg"
            className="py-xl"
            placeholder="Enter your email"
            autoComplete="email"
            required
          />
          <FieldDescription>
            We care about your data in our{" "}
            <a
              href="#privacy"
              className="rounded-xs box-decoration-clone underline underline-offset-2 outline-none focus-visible:shadow-focus-ring"
            >
              privacy policy
            </a>
            .
          </FieldDescription>
        </Field>
        <Button type="submit" size="xl">
          Get started
        </Button>
        {/* Đi theo form chứ không theo ảnh: màn hẹp thì đầu mũi tên vẫn cách nút như Figma. */}
        {arrow ? (
          <HandDrawnArrow className="absolute start-[calc(100%+101px)] -top-[82px] hidden w-[305px] desktop:block rtl:-scale-x-100" />
        ) : null}
      </form>
      <p role="status" className="text-sm text-secondary empty:hidden">
        {done ? "Thanks! We’ll be in touch shortly." : ""}
      </p>
    </div>
  )
}

const PEOPLE = ["O", "P", "L", "D", "M"]

/** Năm ảnh đại diện 40 chồng nhau, 5 sao, 5.0, from 200+ reviews (cách 16; màn hẹp hơn 340 px thì điểm xuống dưới). */
function Reviews() {
  return (
    <div className="flex flex-wrap items-center gap-x-2xl gap-y-lg">
      <AvatarGroup size="lg" aria-hidden>
        {PEOPLE.map((p) => (
          <Avatar key={p}>
            <AvatarFallback>{p}</AvatarFallback>
          </Avatar>
        ))}
      </AvatarGroup>
      <div className="flex flex-col gap-xxs">
        <div className="flex items-center gap-md">
          <Rating
            value={5}
            size="md"
            showValue={false}
            label="Rated 5 out of 5"
          />
          <span className="text-md font-semibold text-secondary">5.0</span>
        </div>
        <p className="text-md font-medium text-tertiary">from 200+ reviews</p>
      </div>
    </div>
  )
}

/** Mũi tên vẽ tay của Figma (Hand-drawn arrow 26), màu brand. */
function HandDrawnArrow({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 305 297"
      fill="none"
      className={cn("pointer-events-none text-fg-brand-primary", className)}
    >
      <path
        d="M14.6288 137.054C14.6288 137.054 117.392 224.4 301.539 145.457M31.2273 176.429C31.2273 176.429 10.3532 138.549 12.2617 135.938C14.1766 133.319 44.3665 125.618 48.2798 125.169"
        stroke="currentColor"
        strokeWidth="6"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

// Thẻ tệp đứng trên ảnh: nền kính trắng 90% (nền trang ở dark mode), viền mảnh, không bóng.
const GLASS =
  "bg-(--color-alpha-white-90) backdrop-blur-md after:inset-ring-(--color-border-secondary-alt)"

/** Hàng đợi tệp đè mép trái ảnh (split-image-03): hai FileUploadItem rộng 368 cách 12, icon loại tệp 40. */
function FileQueue() {
  const [files, setFiles] = React.useState(["one", "two"])
  const remove = (key: string) =>
    setFiles((list) => list.filter((f) => f !== key))
  return (
    <FileUploadList className="absolute -start-[72px] top-[396px] hidden w-[368px] gap-xl desktop:flex">
      {files.includes("one") ? (
        <FileUploadItem
          className={GLASS}
          icon={<FileTypeIcon format="mp3" />}
          name="My Podcast - Episode 1.mp3"
          size="20 MB of 20 MB"
          status="complete"
          onRemove={() => remove("one")}
        />
      ) : null}
      {files.includes("two") ? (
        <FileUploadItem
          className={GLASS}
          icon={<FileTypeIcon format="mp3" />}
          name="My Podcast - Episode 2.mp3"
          size="16 MB of 20 MB"
          status="uploading"
          progress={80}
          onRemove={() => remove("two")}
        />
      ) : null}
    </FileUploadList>
  )
}

/** Nền lưới 96 (05) hoặc chấm 3 cách 23 (06), mờ dần từ trên xuống theo hình elip; cùng số đo với hero-07/components/hero-pattern.tsx. */
function BackgroundPattern({ kind }: { kind: "grid" | "dots" }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-x-0 top-0 h-[1440px] [mask-image:radial-gradient(ellipse_52%_100%_at_50%_0%,black,transparent_95%)] print:max-h-full",
        kind === "grid"
          ? "bg-[linear-gradient(to_right,var(--color-border-secondary)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border-secondary)_1px,transparent_1px)] bg-size-[96px_96px] bg-position-[calc(50%+48px)_0]"
          : "bg-[radial-gradient(var(--color-utility-neutral-300)_1.25px,transparent_1.75px)] bg-size-[23px_23px] bg-top"
      )}
    />
  )
}

export function HeroSplit({
  type,
  className,
  ...props
}: React.ComponentProps<"section"> & { type: HeroSplitType }) {
  const id = React.useId()
  const headingId = `${id}-title`
  const service = type === "split-image-05" || type === "split-image-06"
  const copy = service ? SERVICE : GROWTH

  if (type === "split-image-02") {
    return (
      <section
        aria-labelledby={headingId}
        className={cn("overflow-hidden bg-primary", className)}
        {...props}
      >
        <div className="mx-auto flex max-w-[1440px] flex-col gap-8xl py-8xl desktop:grid desktop:grid-cols-2 desktop:gap-0 desktop:py-0">
          <div className="relative z-10 flex desktop:items-center desktop:justify-end desktop:py-10xl">
            <div className="w-full px-2xl tablet:px-3xl desktop:max-w-[576px] print:break-inside-avoid">
              <div className="flex flex-col gap-5xl desktop:gap-7xl desktop:pe-5xl">
                <div className="flex flex-col gap-2xl desktop:gap-4xl">
                  <div className="flex flex-col items-start gap-2xl">
                    <BadgeGroup
                      href="#careers"
                      type="pill-color"
                      color="brand"
                      size="md"
                      label="We’re hiring!"
                      className="desktop:hidden"
                    >
                      Join our remote team
                    </BadgeGroup>
                    <BadgeGroup
                      href="#careers"
                      type="pill-color"
                      color="brand"
                      size="lg"
                      label="We’re hiring!"
                      className="hidden desktop:inline-flex"
                    >
                      Join our remote team
                    </BadgeGroup>
                    <h1
                      id={headingId}
                      className="max-w-[504px] text-display-lg font-semibold text-primary desktop:text-display-xl"
                    >
                      {copy.title}
                    </h1>
                  </div>
                  <p className="max-w-[448px] text-lg text-tertiary tablet:text-xl">
                    {copy.description}
                  </p>
                </div>
                <Actions />
              </div>
            </div>
          </div>
          <div className="relative px-2xl tablet:px-3xl desktop:px-0">
            {/* Ảnh lấn 40 về phía chữ, mép đó cắt chéo từ 80 (trên) về 0 (dưới) như Figma. */}
            <div
              aria-hidden="true"
              className="h-[281px] w-full bg-tertiary desktop:absolute desktop:inset-y-0 desktop:-start-[40px] desktop:end-0 desktop:h-auto desktop:w-auto desktop:[clip-path:polygon(80px_0,100%_0,100%_100%,0_100%)] desktop:rtl:[clip-path:polygon(calc(100%-80px)_0,0_0,0_100%,100%_100%)]"
            />
            <div className="hidden desktop:block desktop:min-h-[720px] desktop:print:min-h-[560px]" />
          </div>
        </div>
      </section>
    )
  }

  const wideImage = type === "split-image-03" || type === "split-image-04"
  return (
    <section
      aria-labelledby={headingId}
      className={cn("relative isolate overflow-hidden bg-primary", className)}
      {...props}
    >
      {type === "split-image-05" ? <BackgroundPattern kind="grid" /> : null}
      {type === "split-image-06" ? <BackgroundPattern kind="dots" /> : null}
      <div className="mx-auto flex max-w-[1280px] flex-col gap-8xl px-2xl py-8xl tablet:px-3xl desktop:flex-row desktop:items-center desktop:gap-5xl desktop:pt-8xl desktop:pb-10xl">
        <div
          className={cn(
            "relative z-10 flex min-w-0 flex-1 flex-col gap-5xl desktop:gap-7xl",
            wideImage
              ? "desktop:basis-[604px] desktop:pe-5xl"
              : "desktop:basis-[648px]"
          )}
        >
          <div className="flex flex-col gap-2xl desktop:gap-4xl">
            <h1
              id={headingId}
              className={cn(
                "text-display-lg font-semibold text-primary desktop:text-display-xl",
                // Figma: tiêu đề lấn sang ảnh 120 px
                service && "desktop:-me-[120px]"
              )}
            >
              {copy.title}
            </h1>
            <p
              className={cn(
                "text-lg text-tertiary tablet:text-xl",
                service ? "max-w-[512px]" : "max-w-[448px]"
              )}
            >
              {copy.description}
            </p>
          </div>
          {type === "split-image-03" || type === "split-image-05" ? (
            <Actions />
          ) : null}
          {type === "split-image-04" || type === "split-image-06" ? (
            <EmailCapture arrow={type === "split-image-06"} />
          ) : null}
          {type === "split-image-04" ? <Reviews /> : null}
        </div>
        <div
          className={cn(
            "relative desktop:min-w-0",
            wideImage ? "desktop:w-[604px]" : "desktop:w-[560px]"
          )}
        >
          <div
            aria-hidden="true"
            className={cn(
              "w-full bg-tertiary desktop:h-[640px] desktop:print:h-[560px]",
              wideImage ? "h-[280px]" : "h-[240px]",
              type === "split-image-03" &&
                "rounded-ss-[64px] desktop:rounded-ss-[160px]",
              type === "split-image-05" &&
                "rounded-se-[32px] rounded-es-[32px] desktop:rounded-se-[64px] desktop:rounded-es-[64px]"
            )}
          />
          {type === "split-image-06" ? (
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-overlay-veil"
            />
          ) : null}
          {type === "split-image-03" ? (
            <>
              <LinePattern className="absolute start-[434px] -top-6xl hidden text-utility-neutral-500 opacity-30 desktop:block rtl:-scale-x-100" />
              <FileQueue />
            </>
          ) : null}
          {type === "split-image-06" ? (
            <a
              href="#video"
              aria-label="Play video"
              className={cn(
                buttonVariants({ hierarchy: "overlay", size: null }),
                "absolute top-1/2 left-1/2 size-16 -translate-x-1/2 -translate-y-1/2 rounded-full [&>svg]:size-5"
              )}
            >
              <MediaPlayIcon aria-hidden />
            </a>
          ) : null}
        </div>
      </div>
    </section>
  )
}
