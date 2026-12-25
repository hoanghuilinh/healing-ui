import * as React from "react"

/**
 * Phần tử do Server Component tạo ra (icon, control, render={<a href="…" />}) có lúc tới component client trong một vỏ "lazy".
 * React vẽ được vỏ đó, nhưng isValidElement trả về false, còn props và cloneElement thì đọc trượt. Có vỏ hay không tuỳ cỡ gói
 * dữ liệu của trang nên thay đổi theo từng lần build. Hàm này mở vỏ và trả về phần tử; chữ, mảng, hàm, rỗng thì trả về null.
 */
function toElement<P = unknown>(node: unknown): React.ReactElement<P> | null {
  if (Array.isArray(node)) return null
  let found: React.ReactNode = null
  // forEach mở vỏ mà giữ nguyên key; toArray đặt key mới, lần có vỏ lần không thì phần tử bị gắn lại từ đầu.
  React.Children.forEach(node as React.ReactNode, (child) => {
    found = child
  })
  return React.isValidElement<P>(found) ? found : null
}

/** Đặt prop mặc định cho phần tử người dùng đưa vào: prop đã khai thì giữ. Không phải phần tử (chữ, null) thì trả nguyên. */
function withDefaults(
  node: React.ReactNode,
  defaults: Record<string, unknown>
): React.ReactNode {
  const element = toElement<Record<string, unknown>>(node)
  if (!element) return node
  return React.cloneElement(
    element,
    Object.fromEntries(
      Object.entries(defaults).filter(
        ([name]) => element.props[name] === undefined
      )
    )
  )
}

/** render là thẻ có href (a, Link của Next): component thành link thật thay vì thẻ button. */
function isLinkElement(render: unknown) {
  const element = toElement<{ href?: unknown }>(render)
  return (
    element !== null &&
    (element.type === "a" || element.props.href !== undefined)
  )
}

export { isLinkElement, toElement, withDefaults }
