"use client"

import * as React from "react"
import FileIcon from "@healing-icons/react/outline/file"
import FolderIcon from "@healing-icons/react/outline/folder"
import { Badge } from "@/registry/healing/ui/badge"
import { TreeView, TreeViewItem } from "@/registry/healing/ui/tree-view"

/** Cây tệp trợ lý đã tạo hoặc sửa: chọn tệp để xem, nhãn cuối hàng nói thay đổi. */
export function FileTreeDemo() {
  const [selected, setSelected] = React.useState(["src/theme/tokens.ts"])
  return (
    <div className="flex w-full flex-col gap-xl">
      <TreeView
        aria-label="Changed files"
        defaultExpanded={["src", "src/theme"]}
        selected={selected}
        onSelectedChange={setSelected}
      >
        <TreeViewItem value="src" label="src" icon={<FolderIcon />}>
          <TreeViewItem value="src/theme" label="theme" icon={<FolderIcon />}>
            <TreeViewItem
              value="src/theme/cookie.ts"
              label="cookie.ts"
              icon={<FileIcon />}
              trailing={
                <Badge size="sm" color="success">
                  New
                </Badge>
              }
            />
            <TreeViewItem
              value="src/theme/tokens.ts"
              label="tokens.ts"
              icon={<FileIcon />}
              trailing={
                <Badge size="sm" color="blue">
                  Edited
                </Badge>
              }
            />
          </TreeViewItem>
          <TreeViewItem value="src/app" label="app" icon={<FolderIcon />}>
            <TreeViewItem
              value="src/app/layout.tsx"
              label="layout.tsx"
              icon={<FileIcon />}
              trailing={
                <Badge size="sm" color="blue">
                  Edited
                </Badge>
              }
            />
          </TreeViewItem>
        </TreeViewItem>
        <TreeViewItem value="README.md" label="README.md" icon={<FileIcon />} />
      </TreeView>
      <p className="text-sm text-tertiary" aria-live="polite">
        Viewing <code className="font-mono text-secondary">{selected[0]}</code>
      </p>
    </div>
  )
}
