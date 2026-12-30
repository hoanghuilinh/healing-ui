"use client"

import * as React from "react"
import DownloadIcon from "@healing-icons/react/outline/download"
import PlusIcon from "@healing-icons/react/outline/plus"
import Trash2Icon from "@healing-icons/react/outline/trash-2"

import {
  SelectionAction,
  SelectionBar,
} from "@/registry/healing/blocks/bulk-action-bar-01/components/selection-bar"
import { InvoiceStatusBadge } from "@/registry/healing/blocks/dashboard-01/components/invoice-status-badge"
import {
  INVOICES,
  type Invoice,
} from "@/registry/healing/blocks/dashboard-01/components/invoices"
import { DataTable } from "@/registry/healing/blocks/data-table-01/components/data-table"
import { exportCsv } from "@/registry/healing/blocks/data-table-01/components/export-csv"
import {
  LEAD_COLUMN,
  LeadCellSkeleton,
  PersonCell,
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
import type { FilterField } from "@/registry/healing/blocks/filter-bar-01/components/filter-rules"
import { filterShortcuts } from "@/registry/healing/blocks/filter-bar-01/components/filter-shortcuts"
import { MultiSelectFilter } from "@/registry/healing/blocks/filter-bar-01/components/multi-select-filter"
import { SelectFilter } from "@/registry/healing/blocks/filter-bar-01/components/select-filter"
import { Button } from "@/registry/healing/ui/button"
import { Field, FieldLabel } from "@/registry/healing/ui/field"

// Bảng hoá đơn (Figma Table example=sales, rowStyle=striped): sắp xếp, trạng thái, khách hàng là ba ô chọn trên thanh; mỗi hàng có Edit,
// Delete (xoá có hoàn tác); chọn nhiều hàng để xuất hoặc xoá một lượt.

const STATUSES = ["Paid", "Refunded", "Cancelled"]
const CUSTOMERS = [...new Set(INVOICES.map(({ name }) => name))].sort()

const FIELDS: readonly FilterField[] = [
  { id: "status", label: "Status", type: "options", options: STATUSES },
  { id: "name", label: "Customer", type: "options", options: CUSTOMERS },
  { id: "amount", label: "Amount", type: "number", prefix: "$" },
]

const SORTS: readonly SortOption[] = [
  { id: "id", direction: "descending", label: "Newest first" },
  { id: "id", direction: "ascending", label: "Oldest first" },
  { id: "amount", direction: "descending", label: "Highest amount" },
  { id: "amount", direction: "ascending", label: "Lowest amount" },
  { id: "name", direction: "ascending", label: "Customer A to Z" },
  { id: "name", direction: "descending", label: "Customer Z to A" },
]

const day = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
})
const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
})

const COLUMNS: readonly DataTableColumn<Invoice>[] = [
  {
    id: "id",
    header: "Invoice",
    sortBy: (invoice) => invoice.id,
    cell: (invoice) => <span className="font-medium">#{invoice.id}</span>,
    className: "@6xl:w-35",
  },
  {
    id: "date",
    header: "Date",
    cell: (invoice) => (
      <span className="text-tertiary">{day.format(invoice.date)}</span>
    ),
    className: "@6xl:w-44",
  },
  {
    id: "status",
    header: "Status",
    cell: (invoice) => <InvoiceStatusBadge status={invoice.status} />,
    className: "@6xl:w-44",
  },
  {
    id: "name",
    header: "Customer",
    sortBy: (invoice) => invoice.name,
    cell: (invoice) => <PersonCell name={invoice.name} email={invoice.email} />,
    className: `${LEAD_COLUMN} @6xl:w-auto`,
    skeleton: <LeadCellSkeleton />,
  },
  {
    id: "amount",
    header: "Amount",
    sortBy: (invoice) => invoice.amount,
    cell: (invoice) => (
      <span className="text-tertiary tabular-nums">
        {money.format(invoice.amount)}
      </span>
    ),
    className: "text-end @6xl:w-40",
  },
]

function count(n: number) {
  return `${n} ${n === 1 ? "invoice" : "invoices"}`
}

export function InvoicesTable() {
  const titleId = React.useId()
  const tableRef = React.useRef<HTMLDivElement>(null)
  const [filters, setFilters] = React.useState(NO_FILTERS)
  const { deletedIds, remove } = useUndoableDelete()
  const { loading, refresh } = useRefresh()

  const rows = React.useMemo(
    () =>
      INVOICES.filter(
        (invoice) =>
          !deletedIds.has(String(invoice.id)) &&
          matchesFilters(invoice, filters, {
            text: `#${invoice.id} ${invoice.name} ${invoice.email}`,
            date: invoice.date,
          })
      ),
    [filters, deletedIds]
  )
  const table = useDataTable({
    rows,
    columns: COLUMNS,
    getId: (invoice) => String(invoice.id),
    defaultSort: SORTS[0]!,
  })
  const { selected } = table
  const total = INVOICES.length - deletedIds.size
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

  function deleteInvoices(list: readonly Invoice[]) {
    remove(
      list.map(({ id }) => String(id)),
      `${list.length === 1 ? `Invoice #${list[0]!.id}` : count(list.length)} deleted`
    )
  }

  const shortcuts = filterShortcuts(
    filters.rules,
    (rules) => filter({ rules }),
    ["status", "name"]
  )

  return (
    <div className="flex flex-col gap-2xl">
      <TableCard
        titleId={titleId}
        title="Invoices"
        count={filtered ? `${rows.length} of ${count(total)}` : count(total)}
        description="Everything billed to your customers."
        actions={
          <>
            <Button
              size="sm"
              hierarchy="secondary"
              iconLeading={<DownloadIcon />}
              disabled={rows.length === 0}
              onClick={() => exportInvoices(table.allRows)}
            >
              Export
            </Button>
            <Button
              size="sm"
              iconLeading={<PlusIcon />}
              render={<a href="#new-invoice" />}
            >
              New invoice
            </Button>
          </>
        }
        menu={<TableMenu table={table} onRefresh={refresh} />}
      >
        <TableToolbar
          label="Invoices"
          filters={filters}
          onFiltersChange={filter}
          onClear={clearFilters}
          fields={FIELDS}
          shortcuts={shortcuts}
          dateLabel="Issue date"
          searchLabel="Search invoices"
        >
          <Field className="w-46">
            <FieldLabel>Sort by</FieldLabel>
            <SortSelect table={table} options={SORTS} />
          </Field>
          <Field className="w-40">
            <FieldLabel>Status</FieldLabel>
            <SelectFilter
              options={STATUSES}
              placeholder="All statuses"
              {...shortcuts.of("status")}
            />
          </Field>
          <Field className="w-40">
            <FieldLabel>Customer</FieldLabel>
            <MultiSelectFilter
              options={CUSTOMERS}
              placeholder="All customers"
              searchPlaceholder="Search customers"
              {...shortcuts.of("name")}
            />
          </Field>
        </TableToolbar>
        <DataTable
          ref={tableRef}
          table={table}
          aria-labelledby={titleId}
          rowStyle="striped"
          rowLabel={(invoice) => `invoice #${invoice.id}`}
          loading={loading}
          actions={(invoice) => (
            <>
              <Button
                size="2xs"
                hierarchy="secondary"
                render={<a href={`#invoice-${invoice.id}`} />}
                aria-label={`Edit invoice #${invoice.id}`}
              >
                Edit
              </Button>
              <Button
                size="2xs"
                hierarchy="tertiary"
                aria-label={`Delete invoice #${invoice.id}`}
                onClick={() => deleteInvoices([invoice])}
              >
                Delete
              </Button>
            </>
          )}
          empty={
            filtered ? (
              <TableEmpty
                title="No invoices match"
                description="Try a different search or remove a filter."
                onClear={clearFilters}
              />
            ) : (
              <TableEmpty
                title="No invoices yet"
                description="Your first invoice will show up here."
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
          icon={<DownloadIcon />}
          onClick={() => exportInvoices(selected)}
        >
          Export
        </SelectionAction>
        <SelectionAction
          icon={<Trash2Icon />}
          onClick={() => {
            deleteInvoices(selected)
            table.clearSelection()
          }}
        >
          Delete
        </SelectionAction>
      </SelectionBar>
    </div>
  )
}

function exportInvoices(invoices: readonly Invoice[]) {
  exportCsv(
    "invoices.csv",
    invoices.map((invoice) => ({
      Invoice: invoice.id,
      Date: invoice.date,
      Status: invoice.status,
      Customer: invoice.name,
      Email: invoice.email,
      Amount: invoice.amount,
    }))
  )
}
