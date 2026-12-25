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
 * khác giữ nguyên. Mặc định chữ dài xuống dòng; className={ONE_LINE} thì có dấu ba chấm.
 */
function InlineText({
  className = "min-w-0",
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
    typeof part === "string" && part.trim() ? (
      <span key={`text-${i}`} className={cn(className)} {...props}>
        {part}
      </span>
    ) : (
      part
    )
  )
}

export { InlineText, ONE_LINE, SHARE_ROW, splitLeading }
