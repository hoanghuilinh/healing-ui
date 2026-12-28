/** Một chỗ trong nội dung: chữ thứ `at` của một nút chữ, hoặc cả một phần tử (ảnh, biểu đồ, khối mã tự cuộn). */
export type Spot = { node: Node; at?: number }

// Phần tử có nhiều con hơn chừng này (khối mã, bảng dài) thì không dò từng con.
const MANY = 50

const isElement = (node: Node): node is Element => node.nodeType === 1

const textLength = (node: Node) => node.nodeValue?.length ?? 0

/** Khung trên màn hình của phần tử, hay của các chữ từ `from` tới trước `to`. Không hiện ra thì cao 0. */
function boxOf(node: Node, from = 0, to = textLength(node)) {
  if (isElement(node)) return node.getBoundingClientRect()
  const range = document.createRange()
  range.setStart(node, from)
  range.setEnd(node, to)
  return range.getBoundingClientRect()
}

/** Mép trên của chỗ đó trên màn hình. Đã bị gỡ hoặc không còn hiện ra thì không có. */
export function topOfSpot({ node, at }: Spot) {
  if (at !== undefined && at >= textLength(node)) return undefined
  const box = at === undefined ? boxOf(node) : boxOf(node, at, at + 1)
  return box.height ? box.top : undefined
}

/** Tìm nhị phân số đầu tiên từ 0 làm `test` đúng, biết rằng từ số đó trở đi đều đúng. Không có thì là `count`. */
function firstTrue(count: number, test: (index: number) => boolean) {
  let low = 0
  let high = count
  while (low < high) {
    const mid = (low + high) >> 1
    if (test(mid)) high = mid
    else low = mid + 1
  }
  return low
}

/** Trôi theo chữ. Phần dính ở mép khung (đầu bảng), phần nằm đè (nút hiện khi rê chuột) thì đứng theo thứ khác. */
const isInFlow = (node: Node) =>
  !isElement(node) || /static|relative/.test(getComputedStyle(node).position)

/** Lấy cả phần tử làm mốc: khối tự cuộn dọc thì chữ bên trong dời chỗ riêng, biểu đồ thì vẽ lại nét khi đổi cỡ. */
const isWhole = (node: Node) =>
  isElement(node) &&
  (node.nodeName === "svg" ||
    (node.scrollHeight > node.clientHeight + 1 &&
      /auto|scroll/.test(getComputedStyle(node).overflowY)))

/** Con bị đường ngang `y` cắt qua, không có thì con đầu tiên nằm dưới. */
function childAt(node: Node, y: number) {
  const nodes = node.childNodes
  /** Đáy của con thứ `index`. Con đó không hiện ra (ghi chú, khoảng trắng) thì tính con kế tiếp. */
  const bottomFrom = (index: number) => {
    for (let i = index; i < nodes.length; i++) {
      const box = boxOf(nodes[i]!)
      if (box.height) return box.bottom
    }
    return Infinity
  }
  const start =
    nodes.length > MANY
      ? firstTrue(nodes.length, (index) => bottomFrom(index) > y)
      : 0
  let below: Node | undefined
  for (let i = start; i < Math.min(start + MANY, nodes.length); i++) {
    const child = nodes[i]!
    const { height, top, bottom } = boxOf(child)
    if (!height || bottom <= y || (below && top >= y) || !isInFlow(child))
      continue
    // Mấy phần xếp cạnh nhau (ảnh đại diện, câu trả lời) thì chọn phần đang bị cắt, không phải phần đứng trước.
    if (top < y) return child
    below = child
  }
  return below
}

/**
 * Chữ (hoặc hình) đầu tiên còn thấy dưới đường ngang `y`, trong một phần tử bị đường đó cắt qua. Nhớ chữ này, nội dung giãn ra
 * hay co lại xong thì so chỗ của nó là biết dòng đang đọc đã trôi bao xa, dù phần tử dài mấy màn hình.
 */
export function spotAt(el: Element, y: number): Spot | undefined {
  let node: Node = el
  while (!isWhole(node)) {
    const child = childAt(node, y)
    if (!child) break
    node = child
  }
  if (node === el) return undefined
  if (isElement(node)) return { node }
  // Đo từ chữ đầu tới từng chữ nên đáy chỉ có xuống dần, kể cả khi giữa chừng có khoảng trắng bị gộp.
  const at = firstTrue(
    textLength(node),
    (index) => boxOf(node, 0, index + 1).bottom > y
  )
  return { node, at }
}
