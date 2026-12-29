import { useRender } from "@base-ui/react/use-render"
import { mergeProps } from "@base-ui/react/merge-props"

import { cn } from "@/registry/healing/lib/utils"

// Kiểu chữ cho HTML thường (Markdown, CMS, Rich text editor) theo Figma Rich text (Blog post, Content section).
// Khối chỉ nhận kiểu khi là con trực tiếp, chữ trong dòng chỉ khi nằm trong các khối đó: component đặt giữa bài không bị đổi.

type TypesetSize = "sm" | "md"

const BASE = [
  "w-full max-w-168 text-tertiary wrap-break-word",
  "[&>*:first-child]:mt-0 [&>:is(p,ul,ol)]:mt-2xl",
  "[&>:is(h1,h2,h3,h4)]:scroll-mt-20 [&>:is(h1,h2,h3,h4)]:font-semibold [&>:is(h1,h2,h3,h4)]:text-balance [&>:is(h1,h2,h3,h4)]:text-primary",
  "[&>:is(p,ul,ol,blockquote,table,div)_strong]:font-semibold [&>:is(p,ul,ol,blockquote,table,div)_strong]:text-primary",
  // Danh sách
  "[&>ul]:list-disc [&>ul]:ps-3xl [&>ol]:list-decimal [&>ol]:ps-3xl [&>:is(ul,ol)>li+li]:mt-md [&>:is(ul,ol)_li::marker]:text-tertiary",
  "[&>:is(ul,ol)_:is(ul,ol)]:mt-md [&>:is(ul,ol)_:is(ul,ol)]:ps-3xl [&>:is(ul,ol)_ul]:list-disc [&>:is(ul,ol)_ol]:list-decimal",
  // Liên kết như component Link
  "[&>:is(p,ul,ol,blockquote,table,figure)_a]:rounded-xs [&>:is(p,ul,ol,blockquote,table,figure)_a]:box-decoration-clone [&>:is(p,ul,ol,blockquote,table,figure)_a]:text-brand-secondary [&>:is(p,ul,ol,blockquote,table,figure)_a]:underline [&>:is(p,ul,ol,blockquote,table,figure)_a]:outline-none [&>:is(p,ul,ol,blockquote,table,figure)_a:hover]:text-brand-secondary-hover [&>:is(p,ul,ol,blockquote,table,figure)_a:focus-visible]:shadow-focus-ring",
  // Trích dẫn (Figma: vạch trái 2, chữ nghiêng Medium)
  "[&>blockquote]:border-s-2 [&>blockquote]:border-(--color-fg-brand-primary-alt) [&>blockquote]:ps-3xl [&>blockquote]:font-medium [&>blockquote]:text-primary [&>blockquote]:italic [&>blockquote>p+p]:mt-md",
  // Mã
  "[&>:is(p,ul,ol,blockquote,table)_code]:rounded-xs [&>:is(p,ul,ol,blockquote,table)_code]:bg-tertiary [&>:is(p,ul,ol,blockquote,table)_code]:px-xs [&>:is(p,ul,ol,blockquote,table)_code]:font-mono [&>:is(p,ul,ol,blockquote,table)_code]:text-[0.875em] [&>:is(p,ul,ol,blockquote,table)_code]:text-secondary",
  "[&>pre]:overflow-x-auto [&>pre]:rounded-xl [&>pre]:bg-secondary forced-colors:[&>pre]:border [&>pre]:p-2xl [&>pre]:font-mono [&>pre]:text-sm [&>pre]:text-secondary [&>pre]:outline-none [&>pre:focus-visible]:shadow-focus-ring",
  // Trên giấy: dòng mã dài xuống dòng, bảng rộng hiện đủ cột, hàng tổng chỉ in một lần, tiêu đề đi cùng đoạn sau nó, ảnh đi cùng chú thích
  "print:[&>pre]:overflow-visible print:[&>pre]:whitespace-pre-wrap print:[&>div:has(>table)]:overflow-visible print:[&_:is(th,td)]:min-w-0 print:[&_tfoot]:table-row-group",
  "[&>:is(h1,h2,h3,h4)]:break-after-avoid [&>figure]:break-inside-avoid [&_caption]:break-after-avoid [&_tr]:break-inside-avoid",
  // Ảnh, chú thích, đường kẻ
  "[&>img]:h-auto [&>img]:max-w-full [&>img]:rounded-xl [&>figure>img]:h-auto [&>figure>img]:w-full [&>figure>img]:rounded-xl [&>figure>figcaption]:mt-xl [&>figure>figcaption]:text-sm",
  "[&>hr]:border-t [&>hr]:border-secondary",
  // Bảng
  // (đặt trong div tabIndex={0} để cuộn ngang trên điện thoại)
  "[&>div:has(>table)]:overflow-x-auto [&>div:has(>table)]:rounded-xs [&>div:has(>table)]:outline-none [&>div:has(>table):focus-visible]:shadow-focus-ring",
  "[&>table]:w-full [&>div>table]:w-full [&_:is(th,td)]:min-w-28 [&_:is(th,td)]:border-b [&_:is(th,td)]:border-secondary [&_:is(th,td)]:py-lg [&_:is(th,td)]:pe-2xl [&_:is(th,td)]:text-start [&_:is(th,td)]:align-top [&_:is(th,td)]:text-sm [&_th]:font-semibold [&_th]:text-primary",
]

const SIZE: Record<TypesetSize, string[]> = {
  md: [
    "text-md tablet:text-lg",
    "[&>h1]:text-display-sm tablet:[&>h1]:text-display-md",
    "[&>h2]:mt-5xl [&>h2]:text-display-xs tablet:[&>h2]:mt-7xl tablet:[&>h2]:text-display-sm",
    "[&>h3]:mt-5xl [&>h3]:text-xl tablet:[&>h3]:text-display-xs",
    "[&>h4]:mt-4xl [&>h4]:text-lg tablet:[&>h4]:text-xl",
    "[&>blockquote]:text-xl tablet:[&>blockquote]:text-display-xs",
    "[&>:is(blockquote,figure,img,pre,table,div,hr)]:my-5xl",
  ],
  sm: [
    "text-md",
    "[&>h1]:text-display-xs tablet:[&>h1]:text-display-sm",
    "[&>h2]:mt-5xl [&>h2]:text-xl",
    "[&>h3]:mt-4xl [&>h3]:text-lg",
    "[&>h4]:mt-3xl [&>h4]:text-md",
    "[&>blockquote]:text-lg",
    "[&>:is(blockquote,figure,img,pre,table,div,hr)]:my-3xl",
  ],
}

type TypesetProps = useRender.ComponentProps<"div"> & {
  /** md (mặc định): bài viết, theo Figma Blog post · sm: tài liệu, điều khoản, trợ giúp. */
  size?: TypesetSize
}

/** Bọc HTML thường để có kiểu chữ, khoảng cách của Healing UI. render={<article />} khi là một bài viết. */
function Typeset({ size = "md", className, render, ...props }: TypesetProps) {
  return useRender({
    defaultTagName: "div",
    render,
    state: { slot: "typeset", size },
    props: mergeProps<"div">(
      { className: cn(BASE, SIZE[size], className) },
      props
    ),
  })
}

export { Typeset }
export type { TypesetProps, TypesetSize }
