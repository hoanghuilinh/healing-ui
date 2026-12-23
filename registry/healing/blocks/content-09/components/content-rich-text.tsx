import * as React from "react"

import {
  ArticleDivider,
  ArticleFeature,
  ArticleHeading,
  ArticleImage,
  ArticleLead,
  ArticleQuote,
  ArticleText,
  AuthorLabel,
  ShareLinks,
} from "@/registry/healing/blocks/blog-post-07/components/blog-post-story"
import { cn } from "@/registry/healing/lib/utils"

// Block content-09, content-10 (Figma Content section 1431:222569, type rich-text-01, rich-text-02): bài viết dài một cột 672
// giữa khung, đệm trên dưới 96 (mobile 64). Dùng lại các phần thân bài của blog-post-07 (cùng Content item của Figma).
// rich-text-01: đoạn mở đầu, vạch ngăn, tiêu đề mục, ảnh ngang và dọc có chú thích, trích dẫn, khung nổi bật, cuối bài là tác giả
// và nút chia sẻ (Figma Author and social links: đệm trên 24, mobile xếp dọc cách 32).
// rich-text-02: trang chính sách, chỉ đoạn văn và tiêu đề lg, md. Ảnh là ô nền bg-tertiary.

const INTRO = (
  <ArticleText>
    <p>
      Mi tincidunt elit, id quisque ligula ac diam, amet. Vel etiam suspendisse
      morbi eleifend faucibus eget vestibulum felis. Dictum quis montes, sit
      sit. Tellus aliquam enim urna, etiam. Mauris posuere vulputate arcu amet,
      vitae nisi, tellus tincidunt. At feugiat sapien varius id.
    </p>
    <p>
      Eget quis mi enim, leo lacinia pharetra, semper. Eget in volutpat mollis
      at volutpat lectus velit, sed auctor. Porttitor fames arcu quis fusce
      augue enim. Quis at habitant diam at. Suscipit tristique risus, at donec.
      In turpis vel et quam imperdiet. Ipsum molestie aliquet sodales id est ac
      volutpat.
    </p>
  </ArticleText>
)

const IPSUM =
  "Ipsum sit mattis nulla quam nulla. Gravida id gravida ac enim mauris id. Non pellentesque congue eget consectetur turpis. Sapien, dictum molestie sem tempor. Diam elit, orci, tincidunt aenean tempus. Quis velit eget ut tortor tellus. Sed vel, congue felis elit erat nam nibh orci."

const DOLOR = (
  <ArticleText>
    <p>
      Dolor enim eu tortor urna sed duis nulla. Aliquam vestibulum, nulla odio
      nisl vitae. In aliquet pellentesque aenean hac vestibulum turpis mi
      bibendum diam. Tempor integer aliquam in vitae malesuada fringilla.
    </p>
    <p>
      Elit nisi in eleifend sed nisi. Pulvinar at orci, proin imperdiet commodo
      consectetur convallis risus. Sed condimentum enim dignissim adipiscing
      faucibus consequat, urna. Viverra purus et erat auctor aliquam. Risus,
      volutpat vulputate posuere purus sit congue convallis aliquet. Arcu id
      augue ut feugiat donec porttitor neque. Mauris, neque ultricies eu
      vestibulum, bibendum quam lorem id. Dolor lacus, eget nunc lectus in
      tellus, pharetra, porttitor.
    </p>
    <p>{IPSUM}</p>
  </ArticleText>
)

const SAGITTIS = (
  <ArticleText>
    <p>
      Sagittis et eu at elementum, quis in. Proin praesent volutpat egestas
      sociis sit lorem nunc nunc sit. Eget diam curabitur mi ac. Auctor rutrum
      lacus malesuada massa ornare et. Vulputate consectetur ac ultrices at diam
      dui eget fringilla tincidunt. Arcu sit dignissim massa erat cursus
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
)

const PHARETRA = (
  <ArticleText>
    <p>
      Pharetra morbi libero id aliquam elit massa integer tellus. Quis felis
      aliquam ullamcorper porttitor. Pulvinar ullamcorper sit dictumst ut eget
      a, elementum eu. Maecenas est morbi mattis id in ac pellentesque ac.
    </p>
  </ArticleText>
)

function Source({ by }: { by: string }) {
  return (
    <>
      Image courtesy of {by} via{" "}
      <a
        href="#image-source"
        className="rounded-xs box-decoration-clone underline outline-none focus-visible:shadow-focus-ring"
      >
        Pexels
      </a>
    </>
  )
}

const RICH_TEXT_01 = (
  <>
    <ArticleLead>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec ullamcorper
      mattis lorem non. Ultrices praesent amet ipsum justo massa. Eu dolor
      aliquet risus gravida nunc at feugiat consequat purus. Non massa enim
      vitae duis mattis. Vel in ultricies vel fringilla.
    </ArticleLead>
    <ArticleDivider />
    <ArticleHeading size="lg" spaced>
      Introduction
    </ArticleHeading>
    {INTRO}
    <ArticleImage ratio="landscape" caption={<Source by="Fauxels" />} />
    <ArticleText>
      <p>{IPSUM}</p>
    </ArticleText>
    <ArticleQuote cite="Olivia Rhye, Product Designer" bar={false}>
      <p>
        “In a world older and more complete than ours they move finished and
        complete, gifted with extensions of the senses we have lost or never
        attained, living by voices we shall never hear.”
      </p>
    </ArticleQuote>
    {DOLOR}
    <ArticleHeading>Software and tools</ArticleHeading>
    {INTRO}
    <ArticleHeading>Other resources</ArticleHeading>
    {SAGITTIS}
    <ArticleImage ratio="portrait" caption={<Source by="Michael Burrows" />} />
    <ArticleText>
      <p>
        Lectus leo massa amet posuere. Malesuada mattis non convallis quisque.
        Libero sit et imperdiet bibendum quisque dictum vestibulum in non.
        Pretium ultricies tempor non est diam. Enim ut enim amet amet integer
        cursus. Sit ac commodo pretium sed etiam turpis suspendisse at.
      </p>
      <p>
        Tristique odio senectus nam posuere ornare leo metus, ultricies. Blandit
        duis ultricies vulputate morbi feugiat cras placerat elit. Aliquam
        tellus lorem sed ac. Montes, sed mattis pellentesque suscipit accumsan.
        Cursus viverra aenean magna risus elementum faucibus molestie
        pellentesque. Arcu ultricies sed mauris vestibulum.
      </p>
    </ArticleText>
    <ArticleFeature title="What’s next?">
      <p>
        Morbi sed imperdiet in ipsum, adipiscing elit dui lectus. Tellus id
        scelerisque est ultricies ultricies. Duis est sit sed leo nisl, blandit
        elit sagittis. Quisque tristique consequat quam sed. Nisl at scelerisque
        amet nulla purus habitasse.
      </p>
      <p>
        Nunc sed faucibus bibendum feugiat sed interdum. Ipsum egestas
        condimentum mi massa. In tincidunt pharetra consectetur sed duis
        facilisis metus. Etiam egestas in nec sed et. Quis lobortis at sit
        dictum eget nibh tortor commodo cursus.
      </p>
      <p>
        Odio felis sagittis, morbi feugiat tortor vitae feugiat fusce aliquet.
        Nam elementum urna nisi aliquet erat dolor enim. Ornare id morbi eget
        ipsum. Aliquam senectus neque ut id eget consectetur dictum. Donec
        posuere pharetra odio consequat scelerisque et, nunc tortor.
      </p>
    </ArticleFeature>
    <div className="relative flex flex-col gap-5xl pt-4xl before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-(--color-border-secondary) tablet:flex-row tablet:flex-wrap tablet:items-center tablet:justify-between">
      <AuthorLabel
        name="Olivia Rhye"
        detail="Product Designer, Layers"
        initials="OR"
      />
      <ShareLinks />
    </div>
  </>
)

const RICH_TEXT_02 = (
  <>
    {INTRO}
    <ArticleHeading size="lg" spaced>
      What information do we collect?
    </ArticleHeading>
    {DOLOR}
    <ArticleHeading size="lg" spaced>
      How do we use your information?
    </ArticleHeading>
    {DOLOR}
    <ArticleHeading>
      Do we use cookies and other tracking technologies?
    </ArticleHeading>
    {PHARETRA}
    <ArticleHeading>How long do we keep your information?</ArticleHeading>
    {PHARETRA}
    <ArticleHeading>How do we keep your information safe?</ArticleHeading>
    {PHARETRA}
    <ArticleHeading size="lg" spaced>
      What are your privacy rights?
    </ArticleHeading>
    {PHARETRA}
    <ArticleHeading>How can you contact us about this policy?</ArticleHeading>
    {SAGITTIS}
  </>
)

type ContentRichTextProps = React.ComponentProps<"section"> & {
  type?: "rich-text-01" | "rich-text-02"
}

export function ContentRichText({
  type = "rich-text-01",
  className,
  ...props
}: ContentRichTextProps) {
  return (
    <section
      data-slot="content-rich-text"
      className={cn("bg-primary py-8xl tablet:py-10xl", className)}
      {...props}
    >
      <div className="mx-auto w-full max-w-[1280px] px-2xl tablet:px-3xl">
        <div className="mx-auto flex max-w-[672px] flex-col">
          {type === "rich-text-01" ? RICH_TEXT_01 : RICH_TEXT_02}
        </div>
      </div>
    </section>
  )
}
