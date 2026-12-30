"use client"

import * as React from "react"
import ArchiveIcon from "@healing-icons/react/outline/archive"
import DownloadIcon from "@healing-icons/react/outline/download"
import FolderIcon from "@healing-icons/react/outline/folder"
import ShareUpRightIcon from "@healing-icons/react/outline/share-up-right"
import Trash2Icon from "@healing-icons/react/outline/trash-2"

import {
  SelectionAction,
  SelectionBar,
} from "@/registry/healing/blocks/bulk-action-bar-01/components/selection-bar"
import { Checkbox } from "@/registry/healing/ui/checkbox"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/healing/ui/table"

// Block bulk-action-bar-01: bảng tệp chọn được nhiều dòng, thanh thao tác hàng loạt (SelectionBar) nổi ở đáy khi có dòng chọn. Esc trong bảng
// hoặc trong thanh bỏ chọn. Bảng lớn có lọc, sắp xếp, phân trang: xem các block data-table.

type FileRow = { id: string; name: string; size: string; updated: string }

const FILES: FileRow[] = [
  {
    id: "f1",
    name: "Brand guidelines.pdf",
    size: "2.4 MB",
    updated: "Dec 18, 2026",
  },
  {
    id: "f2",
    name: "Homepage redesign.fig",
    size: "18.1 MB",
    updated: "Dec 17, 2026",
  },
  { id: "f3", name: "Q4 report.xlsx", size: "640 KB", updated: "Dec 15, 2026" },
  {
    id: "f4",
    name: "Launch video.mp4",
    size: "120 MB",
    updated: "Dec 12, 2026",
  },
  {
    id: "f5",
    name: "Onboarding flow.fig",
    size: "9.6 MB",
    updated: "Dec 10, 2026",
  },
  { id: "f6", name: "Press kit.zip", size: "48 MB", updated: "Dec 8, 2026" },
]

const ACTIONS = [
  { label: "Download", icon: <DownloadIcon />, done: "Downloading" },
  {
    label: "Share",
    icon: <ShareUpRightIcon className="rtl:-scale-x-100" />,
    done: "Sharing",
  },
  { label: "Move", icon: <FolderIcon />, done: "Moving" },
  { label: "Archive", icon: <ArchiveIcon />, done: "Archived", removes: true },
  { label: "Delete", icon: <Trash2Icon />, done: "Deleted", removes: true },
]

function plural(n: number) {
  return `${n} ${n === 1 ? "file" : "files"}`
}

export function BulkActionBar() {
  const id = React.useId()
  const tableRef = React.useRef<HTMLDivElement>(null)
  const [files, setFiles] = React.useState(FILES)
  const [selected, setSelected] = React.useState<string[]>([])
  const [message, setMessage] = React.useState("")
  const count = selected.length
  const all = count > 0 && count === files.length
  const clear = () => setSelected([])

  function run(action: (typeof ACTIONS)[number]) {
    setMessage(`${action.done} ${plural(count)}.`)
    if (!action.removes) return
    setFiles(files.filter((f) => !selected.includes(f.id)))
    clear()
  }

  return (
    <section
      aria-labelledby={`${id}-title`}
      data-slot="bulk-action-bar-block"
      className="relative mx-auto flex w-full max-w-[1024px] flex-col gap-2xl"
    >
      <div className="flex flex-col gap-xs">
        <h2 id={`${id}-title`} className="text-lg font-semibold text-primary">
          Files
        </h2>
        <p className="text-sm text-tertiary">
          Select files to download, share or archive them together.
        </p>
      </div>
      <div
        ref={tableRef}
        onKeyDown={(event) => {
          if (event.key === "Escape") clear()
        }}
      >
        <Table aria-labelledby={`${id}-title`}>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">
                <Checkbox
                  aria-label="Select all files"
                  checked={all}
                  indeterminate={count > 0 && !all}
                  disabled={files.length === 0}
                  onCheckedChange={(on) =>
                    setSelected(on ? files.map((f) => f.id) : [])
                  }
                />
              </TableHead>
              <TableHead>Name</TableHead>
              <TableHead className="w-32">Size</TableHead>
              <TableHead className="hidden w-44 tablet:table-cell">
                Last updated
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {files.map((file) => {
              const on = selected.includes(file.id)
              return (
                <TableRow key={file.id} selected={on}>
                  <TableCell>
                    <Checkbox
                      aria-label={`Select ${file.name}`}
                      checked={on}
                      onCheckedChange={(next) =>
                        setSelected(
                          next
                            ? [...selected, file.id]
                            : selected.filter((other) => other !== file.id)
                        )
                      }
                    />
                  </TableCell>
                  <TableCell rowHeader className="font-medium">
                    {file.name}
                    <span className="block text-xs font-normal text-tertiary tablet:hidden">
                      Updated {file.updated}
                    </span>
                  </TableCell>
                  <TableCell className="text-tertiary tabular-nums">
                    {file.size}
                  </TableCell>
                  <TableCell className="hidden text-tertiary tablet:table-cell">
                    {file.updated}
                  </TableCell>
                </TableRow>
              )
            })}
            {files.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center text-tertiary">
                  No files left.{" "}
                  <button
                    type="button"
                    className="rounded-xs font-semibold text-brand-secondary underline underline-offset-2 outline-none focus-visible:shadow-focus-ring"
                    onClick={() => {
                      setFiles(FILES)
                      setMessage("")
                    }}
                  >
                    Restore sample files
                  </button>
                </TableCell>
              </TableRow>
            ) : null}
          </TableBody>
        </Table>
      </div>
      <p aria-live="polite" className="sr-only">
        {message}
      </p>
      <SelectionBar
        count={count}
        label={plural(count)}
        onClear={clear}
        tableRef={tableRef}
      >
        {ACTIONS.map((action) => (
          <SelectionAction
            key={action.label}
            icon={action.icon}
            onClick={() => run(action)}
          >
            {action.label}
          </SelectionAction>
        ))}
      </SelectionBar>
    </section>
  )
}
