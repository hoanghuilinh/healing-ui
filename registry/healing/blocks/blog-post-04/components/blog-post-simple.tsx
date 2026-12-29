import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/healing/ui/tabs"

// Block blog-post-04 (Figma Blog post page header 1429:223090, type simple): trang văn bản dài (chính sách, điều khoản), không ảnh.
// Đầu trang (đệm trên dưới 96, mobile 64; khung 1280 lề 20, mobile 16) căn giữa tối đa 768: "Current as of <ngày>" Text md Semibold
// brand (mobile sm) cách tiêu đề 12, h1 Display lg Semibold, mô tả Text xl (mobile lg) cách 24 (mobile 16); cách 48 (mobile 32)
// là Tabs track lg (mobile tràn rộng) đổi giữa toàn văn và bản tóm tắt.
// Thân bài (Figma Rich text, cột 672 giữa khung, đệm dưới 96, mobile 64): đoạn mở đầu, tiêu đề mục lg và md, danh sách số. Không có
// phần cuối bài.
// Lệch Figma có lý do: Figma ghi hai tab "Monthly billing / Annual billing" (chép từ mẫu bảng giá), không hợp trang chính sách;
// code đổi thành "Full policy / Summary" và cho tab đổi nội dung thật.
// Figma mobile đệm dưới thân bài 96, code giữ 64 như các type khác.

// Thân bài theo Figma Rich text (các Content item). Tablet trở lên dùng số đo desktop.
function ArticleHeading({
  size = "md",
  spaced = false,
  children,
}: {
  size?: "lg" | "md" | "sm"
  /** Đệm trên (Figma showPaddingTop) cho tiêu đề lg: 40, mobile 32. Tiêu đề md luôn có đệm trên 32. */
  spaced?: boolean
  children: React.ReactNode
}) {
  return (
    <h2
      className={cn(
        "break-after-avoid font-semibold text-primary",
        size === "lg" && "pb-2xl text-display-sm tablet:pb-3xl",
        size === "lg" && spaced && "pt-5xl tablet:pt-6xl",
        size === "md" && "pt-5xl pb-xl text-display-xs tablet:pb-2xl",
        size === "sm" && "pb-md text-lg tablet:pb-xl tablet:text-xl"
      )}
    >
      {children}
    </h2>
  )
}

/** Đoạn văn Text lg (mobile md), các đoạn cách nhau một cỡ chữ; trong khung nổi bật luôn Text lg. */
function ArticleText({
  large,
  children,
}: {
  large?: boolean
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "space-y-[1em] text-tertiary",
        large ? "text-lg" : "text-md tablet:text-lg"
      )}
    >
      {children}
    </div>
  )
}

const ARTICLE = (
  <>
    <ArticleText>
      <p>
        Mi tincidunt elit, id quisque ligula ac diam, amet. Vel etiam
        suspendisse morbi eleifend faucibus eget vestibulum felis. Dictum quis
        montes, sit sit. Tellus aliquam enim urna, etiam. Mauris posuere
        vulputate arcu amet, vitae nisi, tellus tincidunt. At feugiat sapien
        varius id.
      </p>
      <p>
        Eget quis mi enim, leo lacinia pharetra, semper. Eget in volutpat mollis
        at volutpat lectus velit, sed auctor. Porttitor fames arcu quis fusce
        augue enim. Quis at habitant diam at. Suscipit tristique risus, at
        donec. In turpis vel et quam imperdiet. Ipsum molestie aliquet sodales
        id est ac volutpat.
      </p>
    </ArticleText>
    <ArticleHeading size="lg" spaced>
      What information do we collect?
    </ArticleHeading>
    <ArticleText>
      <p>
        Dolor enim eu tortor urna sed duis nulla. Aliquam vestibulum, nulla odio
        nisl vitae. In aliquet pellentesque aenean hac vestibulum turpis mi
        bibendum diam. Tempor integer aliquam in vitae malesuada fringilla.
      </p>
      <p>
        Elit nisi in eleifend sed nisi. Pulvinar at orci, proin imperdiet
        commodo consectetur convallis risus. Sed condimentum enim dignissim
        adipiscing faucibus consequat, urna. Viverra purus et erat auctor
        aliquam. Risus, volutpat vulputate posuere purus sit congue convallis
        aliquet. Arcu id augue ut feugiat donec porttitor neque. Mauris, neque
        ultricies eu vestibulum, bibendum quam lorem id. Dolor lacus, eget nunc
        lectus in tellus, pharetra, porttitor.
      </p>
      <p>
        Ipsum sit mattis nulla quam nulla. Gravida id gravida ac enim mauris id.
        Non pellentesque congue eget consectetur turpis. Sapien, dictum molestie
        sem tempor. Diam elit, orci, tincidunt aenean tempus. Quis velit eget ut
        tortor tellus. Sed vel, congue felis elit erat nam nibh orci.
      </p>
    </ArticleText>
    <ArticleHeading size="lg" spaced>
      How do we use your information?
    </ArticleHeading>
    <ArticleText>
      <p>
        Dolor enim eu tortor urna sed duis nulla. Aliquam vestibulum, nulla odio
        nisl vitae. In aliquet pellentesque aenean hac vestibulum turpis mi
        bibendum diam. Tempor integer aliquam in vitae malesuada fringilla.
      </p>
      <p>
        Elit nisi in eleifend sed nisi. Pulvinar at orci, proin imperdiet
        commodo consectetur convallis risus. Sed condimentum enim dignissim
        adipiscing faucibus consequat, urna. Viverra purus et erat auctor
        aliquam. Risus, volutpat vulputate posuere purus sit congue convallis
        aliquet. Arcu id augue ut feugiat donec porttitor neque. Mauris, neque
        ultricies eu vestibulum, bibendum quam lorem id. Dolor lacus, eget nunc
        lectus in tellus, pharetra, porttitor.
      </p>
      <p>
        Ipsum sit mattis nulla quam nulla. Gravida id gravida ac enim mauris id.
        Non pellentesque congue eget consectetur turpis. Sapien, dictum molestie
        sem tempor. Diam elit, orci, tincidunt aenean tempus. Quis velit eget ut
        tortor tellus. Sed vel, congue felis elit erat nam nibh orci.
      </p>
    </ArticleText>
    <ArticleHeading>
      Do we use cookies and other tracking technologies?
    </ArticleHeading>
    <ArticleText>
      <p>
        Pharetra morbi libero id aliquam elit massa integer tellus. Quis felis
        aliquam ullamcorper porttitor. Pulvinar ullamcorper sit dictumst ut eget
        a, elementum eu. Maecenas est morbi mattis id in ac pellentesque ac.
      </p>
    </ArticleText>
    <ArticleHeading>How long do we keep your information?</ArticleHeading>
    <ArticleText>
      <p>
        Pharetra morbi libero id aliquam elit massa integer tellus. Quis felis
        aliquam ullamcorper porttitor. Pulvinar ullamcorper sit dictumst ut eget
        a, elementum eu. Maecenas est morbi mattis id in ac pellentesque ac.
      </p>
    </ArticleText>
    <ArticleHeading>How do we keep your information safe?</ArticleHeading>
    <ArticleText>
      <p>
        Pharetra morbi libero id aliquam elit massa integer tellus. Quis felis
        aliquam ullamcorper porttitor. Pulvinar ullamcorper sit dictumst ut eget
        a, elementum eu. Maecenas est morbi mattis id in ac pellentesque ac.
      </p>
    </ArticleText>
    <ArticleHeading size="lg" spaced>
      What are your privacy rights?
    </ArticleHeading>
    <ArticleText>
      <p>
        Pharetra morbi libero id aliquam elit massa integer tellus. Quis felis
        aliquam ullamcorper porttitor. Pulvinar ullamcorper sit dictumst ut eget
        a, elementum eu. Maecenas est morbi mattis id in ac pellentesque ac.
      </p>
    </ArticleText>
    <ArticleHeading>How can you contact us about this policy?</ArticleHeading>
    <ArticleText>
      <p>
        Sagittis et eu at elementum, quis in. Proin praesent volutpat egestas
        sociis sit lorem nunc nunc sit. Eget diam curabitur mi ac. Auctor rutrum
        lacus malesuada massa ornare et. Vulputate consectetur ac ultrices at
        diam dui eget fringilla tincidunt. Arcu sit dignissim massa erat cursus
        vulputate gravida id. Sed quis auctor vulputate hac elementum gravida
        cursus dis.
      </p>
      <ol className="list-decimal ps-[1.5em]">
        <li>Lectus id duis vitae porttitor enim gravida morbi.</li>
        <li>
          Eu turpis posuere semper feugiat volutpat elit, ultrices suspendisse.
          Auctor vel in vitae placerat.
        </li>
        <li>
          Suspendisse maecenas ac donec scelerisque diam sed est duis purus.
        </li>
      </ol>
    </ArticleText>
  </>
)

const SUMMARY = [
  "We only collect the information we need to run the service and support your account.",
  "We never sell your personal data, and we share it only with providers that help us run the service.",
  "You can ask us to export or delete your data at any time from your account settings.",
]

type BlogPostProps = React.ComponentProps<"article"> & {
  date?: string
  dateTime?: string
  title?: React.ReactNode
  description?: React.ReactNode
  summary?: string[]
}

export function BlogPostSimple({
  date = "20 Jan 2027",
  dateTime = "2027-01-20",
  title = "Privacy Policy",
  description = "Your privacy is important to us at Healing UI. We respect your privacy regarding any information we may collect from you across our website.",
  summary = SUMMARY,
  children = ARTICLE,
  className,
  ...props
}: BlogPostProps) {
  return (
    <article
      data-slot="blog-post-simple"
      className={cn("bg-primary", className)}
      {...props}
    >
      <Tabs defaultValue="full" className="gap-0">
        <header className="mx-auto flex w-full max-w-[1280px] flex-col items-center gap-5xl px-2xl py-8xl text-center tablet:gap-7xl tablet:px-3xl tablet:py-10xl">
          <div className="flex max-w-[768px] flex-col gap-2xl tablet:gap-4xl">
            <div className="flex flex-col gap-xl">
              <p className="text-sm font-semibold text-brand-secondary tablet:text-md">
                Current as of <time dateTime={dateTime}>{date}</time>
              </p>
              <h1 className="text-display-lg font-semibold text-primary">
                {title}
              </h1>
            </div>
            <p className="text-lg text-tertiary tablet:text-xl">
              {description}
            </p>
          </div>
          <TabsList
            type="track"
            size="lg"
            aria-label="Policy view"
            className="w-full *:data-[slot=tabs-trigger]:flex-1 tablet:w-fit tablet:*:data-[slot=tabs-trigger]:flex-none"
          >
            <TabsTrigger value="full">Full policy</TabsTrigger>
            <TabsTrigger value="summary">Summary</TabsTrigger>
          </TabsList>
        </header>
        <div className="mx-auto w-full max-w-[1280px] px-2xl pb-8xl tablet:px-3xl tablet:pb-10xl">
          <TabsContent
            value="full"
            className="mx-auto flex max-w-[672px] flex-col"
          >
            {children}
          </TabsContent>
          <TabsContent
            value="summary"
            className="mx-auto flex max-w-[672px] flex-col"
          >
            <ul className="flex list-disc flex-col gap-md ps-4xl text-md text-tertiary tablet:text-lg">
              {summary.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </TabsContent>
        </div>
      </Tabs>
    </article>
  )
}
