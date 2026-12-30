"use client"

import * as React from "react"
import ArrowUpRightIcon from "@healing-icons/react/outline/arrow-up-right"
import LinkIcon from "@healing-icons/react/outline/link"
import PlusIcon from "@healing-icons/react/outline/plus"
import Trash2Icon from "@healing-icons/react/outline/trash-2"

import {
  SelectionAction,
  SelectionBar,
} from "@/registry/healing/blocks/bulk-action-bar-01/components/selection-bar"
import { DataTable } from "@/registry/healing/blocks/data-table-01/components/data-table"
import {
  LEAD_COLUMN,
  LeadCell,
  LeadCellSkeleton,
} from "@/registry/healing/blocks/data-table-01/components/lead-cell"
import { TableCard } from "@/registry/healing/blocks/data-table-01/components/table-card"
import { TableEmpty } from "@/registry/healing/blocks/data-table-01/components/table-empty"
import {
  isFiltered,
  matchesFilters,
  NO_FILTERS,
  type TableFilters,
} from "@/registry/healing/blocks/data-table-01/components/table-filters"
import { TableMenu } from "@/registry/healing/blocks/data-table-01/components/table-menu"
import { TablePagination } from "@/registry/healing/blocks/data-table-01/components/table-pagination"
import {
  useDataTable,
  type DataTableColumn,
} from "@/registry/healing/blocks/data-table-01/components/use-data-table"
import { useRefresh } from "@/registry/healing/blocks/data-table-01/components/use-refresh"
import { useUndoableDelete } from "@/registry/healing/blocks/data-table-01/components/use-undoable-delete"
import {
  SortSelect,
  type SortOption,
} from "@/registry/healing/blocks/data-table-02/components/sort-select"
import { TableToolbar } from "@/registry/healing/blocks/data-table-02/components/table-toolbar"
import { RowMenu } from "@/registry/healing/blocks/data-table-03/components/row-menu"
import {
  FILE_FIELDS,
  FILES,
  KINDS,
  kindOf,
  MB,
  OWNERS,
  type FileItem,
} from "@/registry/healing/blocks/data-table-04/components/files"
import { UploadButton } from "@/registry/healing/blocks/data-table-04/components/upload-button"
import { TODAY } from "@/registry/healing/blocks/filter-bar-01/components/date-ranges"
import { filterShortcuts } from "@/registry/healing/blocks/filter-bar-01/components/filter-shortcuts"
import { MultiSelectFilter } from "@/registry/healing/blocks/filter-bar-01/components/multi-select-filter"
import { SelectFilter } from "@/registry/healing/blocks/filter-bar-01/components/select-filter"
import { Button } from "@/registry/healing/ui/button"
import { Field, FieldLabel } from "@/registry/healing/ui/field"
import { FileTypeIcon } from "@/registry/healing/ui/file-type-icon"
import { formatFileSize } from "@/registry/healing/ui/file-upload"
import { MenuItem, MenuSeparator } from "@/registry/healing/ui/menu"
import { toast } from "@/registry/healing/ui/toast"

// Bảng tệp (Figma Table example=files, rowStyle=striped): icon loại tệp, tải tệp lên từ máy, sắp xếp và lọc theo loại, chủ sở hữu; thao tác
// từng hàng trong menu ba chấm, chọn nhiều hàng để chép link hoặc xoá một lượt.

const SORTS: readonly SortOption[] = [
  { id: "updated", direction: "descending", label: "Newest first" },
  { id: "updated", direction: "ascending", label: "Oldest first" },
  { id: "name", direction: "ascending", label: "Name A to Z" },
  { id: "name", direction: "descending", label: "Name Z to A" },
  { id: "size", direction: "descending", label: "Largest first" },
  { id: "size", direction: "ascending", label: "Smallest first" },
]

const day = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
})

const COLUMNS: readonly DataTableColumn<FileItem>[] = [
  {
    id: "name",
    header: "File",
    sortBy: (file) => file.name,
    cell: (file) => (
      <LeadCell
        media={<FileTypeIcon format={file.name} />}
        title={file.name}
        description={file.folder}
        href={`#${file.id}`}
      />
    ),
    className: `${LEAD_COLUMN} @6xl:w-auto`,
    skeleton: <LeadCellSkeleton />,
  },
  {
    id: "size",
    header: "Size",
    sortBy: (file) => file.size,
    cell: (file) => (
      <span className="text-tertiary tabular-nums">
        {formatFileSize(file.size)}
      </span>
    ),
    className: "@6xl:w-44",
  },
  {
    id: "kind",
    header: "Type",
    cell: (file) => <span className="text-tertiary">{file.kind}</span>,
    className: "@6xl:w-44",
  },
  {
    id: "owner",
    header: "Owner",
    cell: (file) => <span className="text-tertiary">{file.owner}</span>,
    className: "@6xl:w-44",
  },
  {
    id: "updated",
    header: "Last updated",
    sortBy: (file) => file.updated,
    cell: (file) => (
      <span className="text-tertiary">{day.format(file.updated)}</span>
    ),
    className: "@6xl:w-44",
  },
]

function count(n: number) {
  return `${n} ${n === 1 ? "file" : "files"}`
}

export function FilesTable() {
  const titleId = React.useId()
  const tableRef = React.useRef<HTMLDivElement>(null)
  const [files, setFiles] = React.useState(FILES)
  const [filters, setFilters] = React.useState(NO_FILTERS)
  const { deletedIds, remove } = useUndoableDelete()
  const { loading, refresh } = useRefresh()

  const rows = React.useMemo(
    () =>
      files.filter(
        (file) =>
          !deletedIds.has(file.id) &&
          matchesFilters({ ...file, megabytes: file.size / MB }, filters, {
            text: `${file.name} ${file.folder}`,
            date: file.updated,
          })
      ),
    [files, filters, deletedIds]
  )
  const table = useDataTable({
    rows,
    columns: COLUMNS,
    getId: (file) => file.id,
    defaultSort: SORTS[0]!,
  })
  const { selected } = table
  const total = files.length - deletedIds.size
  const filtered = isFiltered(filters)
  const pageSelected =
    selected.length < rows.length && table.rows.every(table.isSelected)

  function filter(patch: Partial<TableFilters>) {
    setFilters({ ...filters, ...patch })
    table.setPage(1)
  }

  function clearFilters() {
    filter(NO_FILTERS)
    tableRef.current?.focus()
  }

  // Tệp vừa tải lên phải thấy được ngay: bỏ lọc, sắp mới nhất trước.
  function upload(picked: readonly File[]) {
    if (picked.length === 0) return
    const added = picked.map(({ name, size }, i) => ({
      id: `f${files.length + i + 1}`,
      name,
      folder: "Uploads",
      size,
      kind: kindOf(name),
      owner: "You",
      updated: TODAY,
    }))
    setFiles([...added, ...files])
    setFilters(NO_FILTERS)
    table.setSort(SORTS[0]!)
    toast.success(
      `${added.length === 1 ? added[0]!.name : count(added.length)} uploaded`
    )
  }

  function deleteFiles(list: readonly FileItem[]) {
    remove(
      list.map(({ id }) => id),
      `${list.length === 1 ? list[0]!.name : count(list.length)} deleted`
    )
  }

  const shortcuts = filterShortcuts(
    filters.rules,
    (rules) => filter({ rules }),
    ["kind", "owner"]
  )

  return (
    <div className="flex flex-col gap-2xl">
      <TableCard
        titleId={titleId}
        title="Files"
        count={filtered ? `${rows.length} of ${count(total)}` : count(total)}
        description="Everything your team has shared."
        actions={
          <>
            <Button
              size="sm"
              hierarchy="secondary"
              iconLeading={<PlusIcon />}
              render={<a href="#new-folder" />}
            >
              New folder
            </Button>
            <UploadButton onUpload={upload} />
          </>
        }
        menu={<TableMenu table={table} onRefresh={refresh} />}
      >
        <TableToolbar
          label="Files"
          filters={filters}
          onFiltersChange={filter}
          onClear={clearFilters}
          fields={FILE_FIELDS}
          shortcuts={shortcuts}
          dateLabel="Last updated"
          searchLabel="Search files"
        >
          <Field className="w-46">
            <FieldLabel>Sort by</FieldLabel>
            <SortSelect table={table} options={SORTS} />
          </Field>
          <Field className="w-40">
            <FieldLabel>Type</FieldLabel>
            <SelectFilter
              options={KINDS}
              placeholder="All types"
              {...shortcuts.of("kind")}
            />
          </Field>
          <Field className="w-40">
            <FieldLabel>Owner</FieldLabel>
            <MultiSelectFilter
              options={OWNERS}
              placeholder="Anyone"
              searchPlaceholder="Search people"
              {...shortcuts.of("owner")}
            />
          </Field>
        </TableToolbar>
        <DataTable
          ref={tableRef}
          table={table}
          aria-labelledby={titleId}
          rowStyle="striped"
          rowLabel={(file) => file.name}
          loading={loading}
          actions={(file) => (
            <RowMenu label={file.name}>
              <MenuItem render={<a href={`#${file.id}`} />}>
                <ArrowUpRightIcon className="rtl:-scale-x-100" aria-hidden />
                Open
              </MenuItem>
              <MenuItem onClick={() => copyLinks([file])}>
                <LinkIcon aria-hidden />
                Copy link
              </MenuItem>
              <MenuSeparator />
              <MenuItem tone="danger" onClick={() => deleteFiles([file])}>
                <Trash2Icon aria-hidden />
                Delete
              </MenuItem>
            </RowMenu>
          )}
          empty={
            filtered ? (
              <TableEmpty
                title="No files match"
                description="Try a different search or remove a filter."
                onClear={clearFilters}
              />
            ) : (
              <TableEmpty
                title="No files yet"
                description="Upload your first file to share it."
              />
            )
          }
        />
        <TablePagination table={table} />
      </TableCard>
      <SelectionBar
        count={selected.length}
        label={count(selected.length)}
        total={rows.length}
        onSelectAll={
          pageSelected ? () => table.select(table.allRows, true) : undefined
        }
        onClear={table.clearSelection}
        tableRef={tableRef}
      >
        <SelectionAction
          icon={<LinkIcon />}
          onClick={() => copyLinks(selected)}
        >
          Copy links
        </SelectionAction>
        <SelectionAction
          icon={<Trash2Icon />}
          onClick={() => {
            deleteFiles(selected)
            table.clearSelection()
          }}
        >
          Delete
        </SelectionAction>
      </SelectionBar>
    </div>
  )
}

/** Chép link của từng tệp, mỗi link một dòng. */
async function copyLinks(files: readonly FileItem[]) {
  const links = files.map(({ id }) => new URL(`#${id}`, location.href).href)
  try {
    await navigator.clipboard.writeText(links.join("\n"))
    toast.success(
      files.length === 1 ? "Link copied" : `${files.length} links copied`
    )
  } catch {
    // Trình duyệt chặn khi trang không chạy https, hoặc người dùng từ chối.
    toast.error("Couldn't copy. Check that this site can use the clipboard.")
  }
}
