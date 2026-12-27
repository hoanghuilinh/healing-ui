"use client"

import FolderIcon from "@healing-icons/react/fill/folder"

import { TreeView, TreeViewItem } from "@/registry/healing/ui/tree-view"

import spec from "../../../../../scripts/review/tree-view-item.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/tree-view-item.json.
// Mỗi mục là một TreeView rộng 280 chỉ có một nhánh đóng (có mũi tên); focus ép trên mục (li), không trên hàng.
export default function TreeViewItemReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <TreeView
              key={i}
              aria-label="Mẫu"
              size={v.size as "sm" | "md"}
              defaultSelected={v.selected === "true" ? ["a"] : []}
              className="w-[280px]"
            >
              <TreeViewItem value="a" label={r.props.label} icon={<FolderIcon />}>
                <TreeViewItem value="b" label="Con" />
              </TreeViewItem>
            </TreeView>
          ))}
        </div>
      ))}
    </div>
  )
}
