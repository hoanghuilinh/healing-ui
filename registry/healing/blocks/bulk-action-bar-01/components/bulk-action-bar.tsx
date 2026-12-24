"use client"

import * as React from "react"
import {
  ArchiveIcon,
  DownloadIcon,
  FolderIcon,
  ShareUpRightIcon,
  TrashIcon,
  XmarkIcon,
} from "@healing-icons/react"

import { Badge } from "@/registry/healing/ui/badge"
import { Checkbox } from "@/registry/healing/ui/checkbox"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/healing/ui/table"
import {
  Toolbar,
  ToolbarButton,
  ToolbarSeparator,
} from "@/registry/healing/ui/toolbar"

// Block bulk-action-bar-01 (Figma Bulk action bar 13834:2304): bảng tệp chọn được nhiều dòng; khi có dòng chọn, thanh nổi hiện ở
// đáy vùng nội dung (Toolbar variant floating, bo 16, đệm 8, các phần cách 8, cao 48 như Figma).
// Thanh: ô "đã chọn" (Badge đếm, chữ, dấu x; bấm để bỏ chọn), vạch chia, các nút có icon trước (Download, Share, Move, Archive,
// Delete). Nút dùng ToolbarButton (tertiary, đi bằng phím mũi tên theo APG Toolbar) thay Button secondary của Figma, như đã chốt ở
// trang Toolbar. Tên nút nói rõ số lượng (Delete 3 files). Số mục đã chọn đọc qua vùng aria-live; thanh hiện ra không
// cướp focus; Esc trong bảng hoặc thanh bỏ chọn.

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
  {
    key: "download",
    label: "Download",
    Icon: DownloadIcon,
    done: "Downloading",
  },
  { key: "share", label: "Share", Icon: ShareUpRightIcon, done: "Sharing" },
  { key: "move", label: "Move", Icon: FolderIcon, done: "Moving" },
  { key: "archive", label: "Archive", Icon: ArchiveIcon, done: "Archived" },
  { key: "delete", label: "Delete", Icon: TrashIcon, done: "Deleted" },
] as const

function plural(n: number) {
  return `${n} ${n === 1 ? "file" : "files"}`
}

export function BulkActionBar() {
  const id = React.useId()
  const [files, setFiles] = React.useState(FILES)
  const [selected, setSelected] = React.useState<string[]>([])
  const [message, setMessage] = React.useState("")
  const count = selected.length
  const all = count > 0 && count === files.length

  function clear() {
    setSelected([])
  }

  function run(action: (typeof ACTIONS)[number]) {
    setMessage(`${action.done} ${plural(count)}.`)
    if (action.key === "delete" || action.key === "archive") {
      setFiles((cur) => cur.filter((f) => !selected.includes(f.id)))
      clear()
    }
  }

  return (
    <section
      aria-labelledby={`${id}-title`}
      data-slot="bulk-action-bar-block"
      className="relative mx-auto flex w-full max-w-[1024px] flex-col gap-2xl"
      onKeyDown={(event) => {
        if (event.key === "Escape" && count > 0) {
          event.stopPropagation()
          clear()
        }
      }}
    >
      <div className="flex flex-col gap-xs">
        <h2 id={`${id}-title`} className="text-lg font-semibold text-primary">
          Files
        </h2>
        <p className="text-sm text-tertiary">
          Select files to download, share or archive them together.
        </p>
      </div>
      <Table aria-labelledby={`${id}-title`}>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12">
              <Checkbox
                aria-label="Select all files"
                checked={all}
                indeterminate={count > 0 && !all}
                disabled={files.length === 0}
                onCheckedChange={(v) =>
                  setSelected(v ? files.map((f) => f.id) : [])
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
                    onCheckedChange={(v) =>
                      setSelected((cur) =>
                        v ? [...cur, file.id] : cur.filter((x) => x !== file.id)
                      )
                    }
                  />
                </TableCell>
                <TableCell rowHeader className="font-medium">
                  {file.name}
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
      <p aria-live="polite" className="sr-only">
        {count > 0 ? `${plural(count)} selected.` : ""} {message}
      </p>
      {count > 0 ? (
        <div className="sticky bottom-4xl z-10 flex justify-center">
          <Toolbar
            variant="floating"
            aria-label={`Actions for ${plural(count)}`}
            data-slot="bulk-action-bar"
            className="flex-nowrap gap-md overflow-x-auto rounded-2xl p-md"
          >
            <ToolbarButton
              aria-label={`Clear selection, ${plural(count)} selected`}
              onClick={clear}
              className="shrink-0 gap-xs pr-lg pl-sm inset-ring-1 inset-ring-(--color-border-primary)"
            >
              <span className="inline-flex items-center gap-xs">
                <Badge type="outline-pill" size="sm" color="brand">
                  {count}
                </Badge>
                selected
                <XmarkIcon aria-hidden className="size-4 text-fg-quaternary" />
              </span>
            </ToolbarButton>
            <ToolbarSeparator />
            {ACTIONS.map((action) => (
              <ToolbarButton
                key={action.key}
                icon={<action.Icon />}
                tooltip={false}
                aria-label={`${action.label} ${plural(count)}`}
                onClick={() => run(action)}
                className="shrink-0 max-tablet:w-(--control-height-xs) max-tablet:px-0 max-tablet:[&>span:last-child]:hidden"
              >
                <span className="hidden tablet:inline">{action.label}</span>
              </ToolbarButton>
            ))}
          </Toolbar>
        </div>
      ) : null}
    </section>
  )
}
