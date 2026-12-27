"use client"

import * as React from "react"
import TrashIcon from "@healing-icons/react/outline/trash"

import {
  moveTreeItem,
  type TreeBranch,
  type TreeMove,
} from "@/registry/healing/lib/tree"
import { Button } from "@/registry/healing/ui/button"
import { ButtonUtility } from "@/registry/healing/ui/button-utility"
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/healing/ui/dialog"
import {
  TreeView,
  TreeViewItem,
  type TreeViewProps,
} from "@/registry/healing/ui/tree-view"

// Trang thử của tests/tree-view.spec.ts: những cách dùng mà trang docs không có (mục khoá, mục đứng yên, khung cuộn, trong Dialog,
// dữ liệu đổi trễ, mục nằm trong component riêng).

type Node = {
  value: string
  label: string
  disabled?: boolean
  movable?: boolean
  children?: readonly Node[]
}

const leaf = (value: string): Node => ({ value, label: value })

const FILES: readonly Node[] = [
  {
    ...leaf("A"),
    children: [
      { ...leaf("A1"), children: [leaf("A1a"), leaf("A1b")] },
      leaf("A2"),
    ],
  },
  { ...leaf("B"), children: [leaf("B1")] },
  { ...leaf("C"), disabled: true, children: [leaf("C1")] },
  { ...leaf("D"), movable: false },
  leaf("E"),
]
const LONG: readonly Node[] = Array.from({ length: 30 }, (_, i) =>
  leaf(`Mục ${i + 1}`)
)
const NESTED: readonly Node[] = [
  { ...leaf("Kho"), children: LONG },
  leaf("Tệp"),
]

const item = (node: Node): React.ReactNode => (
  <TreeViewItem key={node.value} {...node}>
    {node.children?.map(item)}
  </TreeViewItem>
)

function without(items: readonly Node[], value: string): readonly Node[] {
  return items
    .filter((node) => node.value !== value)
    .map((node) => ({
      ...node,
      children: node.children && without(node.children, value),
    }))
}

/**
 * Cây giữ dữ liệu; delay: đổi dữ liệu sau chừng đó ms, như khi chờ máy chủ. Phím Delete xoá mục đang đứng;
 * removable: thêm một nút ngoài cây để xoá mục đó.
 */
function Tree({
  data,
  delay,
  removable,
  ...props
}: {
  data: readonly Node[]
  delay?: number
  removable?: string
} & TreeViewProps) {
  const [items, setItems] = React.useState(data)
  const [moves, setMoves] = React.useState<string[]>([])
  const move = (to: TreeMove) => {
    setMoves((all) => [...all, `${to.value} ${to.position} ${to.target}`])
    const run = () => setItems((now) => moveTreeItem(now, to))
    if (delay) setTimeout(run, delay)
    else run()
  }
  return (
    <div className="flex w-70 flex-col gap-md">
      <TreeView
        onMove={move}
        onKeyDown={(e) => {
          const at = (e.target as HTMLElement).dataset.value
          if (e.key === "Delete" && at) setItems((now) => without(now, at))
        }}
        {...props}
      >
        {items.map(item)}
      </TreeView>
      <output className="text-sm text-tertiary">{moves.join(", ")}</output>
      {removable && (
        <Button
          hierarchy="secondary"
          onClick={() => setItems((now) => without(now, removable))}
        >
          Xoá {removable}
        </Button>
      )}
    </div>
  )
}

/** Mục nằm trong component riêng: TreeView không đọc được từ JSX. */
function Row({ node }: { node: Node }) {
  return (
    <TreeViewItem {...node}>
      {node.children?.map((child) => (
        <Row key={child.value} node={child} />
      ))}
    </TreeViewItem>
  )
}

const TICKS: readonly (TreeBranch & Node)[] = [
  {
    ...leaf("Vùng 1"),
    children: [
      leaf("Kho 1"),
      { ...leaf("Kho 2"), disabled: true },
      leaf("Kho 3"),
    ],
  },
  leaf("Vùng 2"),
]

export default function TreeViewMoveReview() {
  return (
    <div className="flex flex-wrap items-start gap-5xl p-5xl">
      <h1 className="sr-only">Tree view: chuyển chỗ</h1>
      <Tree
        data={FILES}
        aria-label="Cây chính"
        defaultExpanded={["A", "C"]}
        removable="E"
      />
      <Tree
        data={FILES}
        aria-label="Đổi trễ"
        defaultExpanded={["A"]}
        delay={400}
      />
      <Tree data={LONG} aria-label="Cây dài" className="h-60 overflow-y-auto" />
      <Tree
        data={NESTED}
        aria-label="Cây dài dần"
        className="max-h-60 overflow-y-auto"
      />
      <TreeView
        aria-label="Đọc từ dữ liệu"
        selectionMode="multiple"
        cascade={TICKS}
        defaultExpanded={["Vùng 1"]}
        className="w-70"
      >
        {TICKS.map((node) => (
          <Row key={node.value} node={node} />
        ))}
      </TreeView>
      <TreeView
        aria-label="Chọn riêng"
        selectionMode="multiple"
        cascade={false}
        defaultExpanded={["Vùng 1"]}
        className="w-70"
      >
        {TICKS.map(item)}
      </TreeView>
      <TreeView aria-label="Có nút" className="w-70">
        <TreeViewItem
          value="Thư mục"
          label="Thư mục"
          trailing={
            <ButtonUtility
              icon={<TrashIcon />}
              accessibleLabel="Xoá"
              hierarchy="tertiary"
              size="3xs"
              tooltip={false}
            />
          }
        >
          {[leaf("Tệp")].map(item)}
        </TreeViewItem>
      </TreeView>
      <Dialog>
        <DialogTrigger render={<Button hierarchy="secondary" />}>
          Mở Dialog
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Sắp xếp</DialogTitle>
          </DialogHeader>
          <DialogBody>
            <Tree
              data={FILES}
              aria-label="Cây trong Dialog"
              defaultExpanded={["A"]}
            />
          </DialogBody>
        </DialogContent>
      </Dialog>
    </div>
  )
}
