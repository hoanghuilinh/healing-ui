// Dữ liệu dạng cây cho Tree view: chuyển chỗ một mục, và ô chọn của nhánh theo các mục bên trong.
// Chỉ là hàm thuần (không React, không DOM), dùng được cả ở máy chủ khi lưu thứ tự mới.

/** Chỗ mới của một mục: ngay trước, ngay sau target (cùng cấp với target), hoặc inside: thành mục con cuối cùng của target. */
export type TreeMove = {
  value: string
  target: string
  position: "before" | "after" | "inside"
}

/** Dữ liệu một mục: value duy nhất trong cả cây, children là các mục con. Các trường khác (label, icon…) tuỳ ý. */
type TreeData<T> = { value: string; children?: readonly T[] }

function find<T extends TreeData<T>>(
  items: readonly T[],
  value: string
): T | undefined {
  for (const item of items) {
    const found = item.value === value ? item : find(item.children ?? [], value)
    if (found) return found
  }
  return undefined
}

/**
 * Cây mới sau khi chuyển chỗ một mục (cùng mọi mục con của nó); không sửa cây cũ, nhánh không đổi giữ nguyên tham chiếu.
 * Chuyển vào chính nó, vào mục con của nó, hoặc tới mục không có trong cây thì trả lại cây cũ.
 */
export function moveTreeItem<T extends TreeData<T>>(
  items: readonly T[],
  { value, target, position }: TreeMove
): readonly T[] {
  const held = find(items, value)
  if (!held || find([held], target) || !find(items, target)) return items

  const place = (list: readonly T[]): readonly T[] => {
    const next = list.flatMap((item) => {
      if (item.value === value) return []
      const children = item.children && place(item.children)
      const same = children === item.children ? item : { ...item, children }
      if (item.value !== target) return [same]
      if (position === "before") return [held, same]
      if (position === "after") return [same, held]
      return [{ ...same, children: [...(children ?? []), held] }]
    })
    const changed =
      next.length !== list.length || next.some((item, i) => item !== list[i])
    return changed ? next : list
  }
  return place(items)
}

/** Phần của một mục mà ô chọn cần biết. */
export type TreeBranch = {
  value: string
  disabled?: boolean
  children?: readonly TreeBranch[]
}

/**
 * Ô chọn của cả cây: on là các mục được chọn, mixed là các nhánh mới chọn một phần.
 * Chọn nhánh là chọn mọi mục bên trong; mọi mục bên trong đã chọn thì nhánh cũng là đã chọn.
 * Mục disabled giữ trạng thái riêng, không theo nhánh và không tính vào nhánh.
 */
export function treeTicks(
  items: readonly TreeBranch[],
  selected: Iterable<string>
) {
  const on = new Set(selected)
  const mixed = new Set<string>()
  const read = (
    item: TreeBranch,
    ofParent: boolean
  ): "on" | "off" | "mixed" => {
    const own = on.has(item.value) || (ofParent && !item.disabled)
    const inside = (item.children ?? [])
      .map((child) => ({ child, state: read(child, own) }))
      .filter(({ child }) => !child.disabled)
    const some = inside.some(({ state }) => state !== "off")
    const every = inside.every(({ state }) => state === "on")
    const state =
      inside.length === 0
        ? own
          ? "on"
          : "off"
        : every
          ? "on"
          : some
            ? "mixed"
            : "off"
    if (state === "on") on.add(item.value)
    else on.delete(item.value)
    if (state === "mixed") mixed.add(item.value)
    return state
  }
  for (const item of items) read(item, false)
  return { on, mixed }
}

/**
 * Bật hoặc tắt ô chọn của một mục, trả về mọi mục đang được chọn sau đó, theo thứ tự trong cây.
 * Nhánh mới chọn một phần thì thành chọn hết. Mục mà cây không biết (component bọc riêng) chỉ đổi chính nó.
 */
export function tickTreeItem(
  items: readonly TreeBranch[],
  selected: Iterable<string>,
  value: string
): string[] {
  const { on } = treeTicks(items, selected)
  const change = on.has(value)
    ? (v: string) => on.delete(v)
    : (v: string) => on.add(v)

  const inside = (item: TreeBranch): void => {
    change(item.value)
    for (const child of item.children ?? []) if (!child.disabled) inside(child)
  }
  // Đi từ gốc tới mục cần đổi. Nhánh trên đường đi bỏ ra trước, rồi treeTicks tính lại từ các mục bên trong:
  // để nguyên thì nhánh đang chọn sẽ chọn lại hết các mục của nó.
  const reach = (list: readonly TreeBranch[]): boolean =>
    list.some((item) => {
      if (item.value === value) {
        inside(item)
        return true
      }
      if (!reach(item.children ?? [])) return false
      on.delete(item.value)
      return true
    })
  if (!reach(items)) change(value)

  const next = treeTicks(items, on).on
  const ordered: string[] = []
  const walk = (list: readonly TreeBranch[]) => {
    for (const item of list) {
      if (next.delete(item.value)) ordered.push(item.value)
      walk(item.children ?? [])
    }
  }
  walk(items)
  return [...ordered, ...next]
}
