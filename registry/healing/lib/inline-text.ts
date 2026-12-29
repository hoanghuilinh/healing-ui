import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"

/**
 * Chữ một dòng trong nút, tab, mục chọn, nhãn: khung đủ rộng thì như chữ thường, khung hẹp hơn thì có dấu ba chấm, còn icon
 * đứng cạnh vẫn đủ. Chỉ cắt theo chiều ngang (clip, không phải hidden) nên dấu tiếng Việt cao hơn dòng chữ không bị xén.
 */
const ONE_LINE = "min-w-0 overflow-x-clip text-ellipsis whitespace-nowrap"

/**
 * Mục có chữ một dòng xếp cạnh nhau trong một hàng flex: đủ chỗ thì mục nào rộng bằng chữ của mục đó, thiếu chỗ thì chỉ mục dài
 * hẹp lại, mục ngắn vẫn đọc đủ (co kiểu mặc định thì mục nào cũng mất vài chữ). Nơi dùng đặt flex-1 thì mục giãn hết hàng.
 */
const SHARE_ROW = "max-w-max min-w-0 flex-[1_1_0%] [&.flex-1]:max-w-[none]"

/**
 * Tên riêng có thể dài (tệp, người, email), dùng cùng dir="auto": tên đọc theo chiều của chính nó nên dài quá thì cắt ở cuối tên,
 * không mất phần đầu; chỗ đứng vẫn theo trang, trái ở trang viết từ trái sang phải, phải ở trang viết từ phải sang trái.
 */
const OWN_NAME = "truncate text-left rtl:text-right"

// Fragment ở ngoài cùng (hay gặp khi children là hàm trả về <>…</>) được mở ra để thấy chữ bên trong.
function toParts(children: React.ReactNode): React.ReactNode[] {
  return React.Children.toArray(children).flatMap((node) =>
    React.isValidElement<{ children?: React.ReactNode }>(node) &&
    node.type === React.Fragment
      ? toParts(node.props.children).map((child, i) =>
          React.isValidElement(child)
            ? React.cloneElement(child, {
                key: `${node.key}/${child.key ?? i}`,
              })
            : child
        )
      : [node]
  )
}

const isText = (node: React.ReactNode) =>
  typeof node === "string" || typeof node === "number"

// Số có dấu rồi tới đơn vị hay chữ viết cách (-50.000 đ, +3 more): chỉ giữ phần số, đơn vị đứng như ở số không dấu.
const SIGNED = /^([+±−-]\S*\d\S*)(\s[\s\S]*[\p{L}\p{Sc}][\s\S]*)$/u
// Nhiệt độ viết cách (24 °C): ký hiệu độ đi liền chữ C, để rời nhau thì thành "C°".
const DEGREES = /^\S*\d\S*\s°\p{L}$/u
// Có chữ cái: chỉ xét chữ liền một từ (@olivia, #general, /pricing), câu theo chiều của trang. Không có chữ cái: số điện thoại, số
// thẻ, tỉ lệ viết cách (16 / 9); số tiền và khoảng (10:30 – 11:30) theo thứ tự tự nhiên của ngôn ngữ.
const WORDS = /\p{L}[\s\S]*\s|\s[\s\S]*\p{L}/u
const SYMBOL_AT_EDGE = /^[^\p{L}\p{M}\p{N}\p{Sc}]|[^\p{L}\p{M}\p{N}\p{Sc}%]$/u
const SPACED_DIGITS = /^[^\p{L}\p{Sc}–]*\d\s[^\p{L}\p{Sc}–]*$/u

const bdi = (text: string, dir?: "ltr") =>
  React.createElement("bdi", { dir }, text)

/**
 * Số có dấu và chữ liền một từ có ký hiệu ở đầu hay cuối ("+12%", "99+", "+84 912 345 678", "@olivia") hiện đúng như đã viết: ở
 * trang viết từ phải sang trái trình duyệt đưa ký hiệu sang đầu kia và đảo các cụm số. Chữ khác và phần tử giữ nguyên.
 * dir="ltr": chữ nào cũng đọc từ trái sang phải (phím tắt như "⌘,").
 */
function asWritten(node: React.ReactNode, dir?: "ltr"): React.ReactNode {
  const parts = React.Children.toArray(node)
  if (!parts.length || !parts.every(isText)) return node
  const text = parts.join("")
  if (dir) return bdi(text, dir)
  if (DEGREES.test(text)) return bdi(text)
  const [, number, unit] = SIGNED.exec(text) ?? []
  if (number) return React.createElement("span", null, bdi(number), unit)
  const shuffled =
    /[\p{L}\p{N}]/u.test(text) &&
    !WORDS.test(text) &&
    (SYMBOL_AT_EDGE.test(text) || SPACED_DIGITS.test(text))
  return shuffled ? bdi(text) : node
}

/**
 * Tách phần đứng trước chữ (icon, ảnh, Dot) ra khỏi chữ: dòng phụ đặt dưới chữ thì thẳng hàng với chữ, không nằm dưới icon.
 * Không có chữ rời, hoặc chữ đứng đầu: phần trước là rỗng.
 */
function splitLeading(children: React.ReactNode) {
  const parts = toParts(children)
  const start = Math.max(parts.findIndex(isText), 0)
  return { leading: parts.slice(0, start), text: parts.slice(start) }
}

/**
 * Chữ đứng lẫn với icon, Dot, Badge trong một hàng flex: các mẩu chữ liền nhau của children thành một span co lại được, phần tử
 * khác giữ nguyên. Mặc định chữ dài xuống dòng; className={ONE_LINE} thì có dấu ba chấm. dir="auto" cho chữ người dùng gõ (tin nhắn):
 * đọc và canh theo ngôn ngữ của chính nó.
 */
function InlineText({
  className = "min-w-0",
  dir,
  children,
  ...props
}: React.ComponentProps<"span">) {
  const parts: React.ReactNode[] = []
  for (const node of toParts(children)) {
    const last = parts.length - 1
    if (!isText(node)) parts.push(node)
    else if (typeof parts[last] === "string") parts[last] += String(node)
    else parts.push(String(node))
  }
  return parts.map((part, i) =>
    typeof part === "string" && part.trim()
      ? React.createElement(
          "span",
          { key: `text-${i}`, dir, className: cn(className), ...props },
          dir ? part : asWritten(part)
        )
      : part
  )
}

/**
 * onPointerEnter của chữ một dòng (truncate, ONE_LINE, OWN_NAME): khung hẹp, chữ dài, hay người đọc tự giãn chữ thì rê chuột vào đọc
 * được đủ; còn thấy hết thì không hiện lại chữ đang có. Nơi dùng đã tự đặt title thì giữ nguyên. Chỉ gắn được ở component chạy
 * trong trình duyệt ("use client").
 */
function titleWhenCut({ currentTarget: el }: { currentTarget: HTMLElement }) {
  // Chữ nhiều dòng có giới hạn (line-clamp) thì phần bị cắt nằm ở dưới, ít nhất nửa dòng.
  const cut =
    el.scrollWidth > el.clientWidth || el.scrollHeight - el.clientHeight > 8
  if (!cut || el.closest("[title]")) return
  el.title = el.innerText
  // Chuột rời đi thì gỡ: chữ trong khung còn đổi, title cũ mà ở lại là nói sai.
  el.addEventListener("pointerleave", () => el.removeAttribute("title"), {
    once: true,
  })
}

export {
  asWritten,
  InlineText,
  ONE_LINE,
  OWN_NAME,
  SHARE_ROW,
  splitLeading,
  titleWhenCut,
}
