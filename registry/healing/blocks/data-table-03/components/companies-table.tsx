"use client"

import * as React from "react"
import ArrowUpRightIcon from "@healing-icons/react/outline/arrow-up-right"
import DownloadIcon from "@healing-icons/react/outline/download"
import PencilIcon from "@healing-icons/react/outline/pencil"
import PlusIcon from "@healing-icons/react/outline/plus"
import TrashIcon from "@healing-icons/react/outline/trash"

import { DataTable } from "@/registry/healing/blocks/data-table-01/components/data-table"
import { exportCsv } from "@/registry/healing/blocks/data-table-01/components/export-csv"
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
  COMPANIES,
  type Company,
  type CompanyStatus,
} from "@/registry/healing/blocks/data-table-03/components/companies"
import { CompaniesBar } from "@/registry/healing/blocks/data-table-03/components/companies-bar"
import { RowMenu } from "@/registry/healing/blocks/data-table-03/components/row-menu"
import {
  Avatar,
  AvatarFallback,
  type AvatarColor,
} from "@/registry/healing/ui/avatar"
import {
  AvatarGroup,
  AvatarGroupCount,
} from "@/registry/healing/ui/avatar-group"
import { Badge, type BadgeColor } from "@/registry/healing/ui/badge"
import { Button } from "@/registry/healing/ui/button"
import { MenuItem, MenuSeparator } from "@/registry/healing/ui/menu"
import { Meter } from "@/registry/healing/ui/meter"
import { SkeletonText } from "@/registry/healing/ui/skeleton"

// Bảng công ty (Figma Table example=companies, rowStyle=divider): cột nào cũng sắp xếp được, trạng thái, nhóm người dùng, mức dùng số chỗ;
// thao tác của từng hàng nằm trong menu ba chấm. Tên công ty là link nên màn hẹp mở được ngay, không phải cuộn tới menu.

const STATUS_COLOR: Record<CompanyStatus, BadgeColor> = {
  Active: "success",
  Trial: "blue",
  Paused: "gray",
}

const LOGO_COLORS: readonly AvatarColor[] = [
  "indigo",
  "orange",
  "sky",
  "pink",
  "blue",
  "purple",
]

const day = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
})

const COLUMNS: readonly DataTableColumn<Company>[] = [
  {
    id: "name",
    header: "Company",
    sortBy: (company) => company.name,
    cell: (company) => (
      <LeadCell
        media={
          <Avatar size="lg" color={logoColor(company)}>
            <AvatarFallback>{company.name[0]}</AvatarFallback>
          </Avatar>
        }
        title={company.name}
        description={company.domain}
        href={`#${company.id}`}
      />
    ),
    className: `${LEAD_COLUMN} @6xl:w-auto`,
    skeleton: <LeadCellSkeleton />,
  },
  {
    id: "status",
    header: "Status",
    sortBy: (company) => company.status,
    cell: (company) => (
      <Badge size="sm" dot color={STATUS_COLOR[company.status]}>
        {company.status}
      </Badge>
    ),
    className: "@6xl:w-38",
  },
  {
    id: "plan",
    header: "Plan",
    // Sắp theo cỡ gói, không theo bảng chữ cái.
    sortBy: (company) => company.seats,
    cell: (company) => (
      <span className="flex flex-col">
        <span className="font-medium">{company.plan}</span>
        <span className="text-tertiary">Since {day.format(company.since)}</span>
      </span>
    ),
    className: "@6xl:w-80",
    skeleton: <SkeletonText lines={2} size="sm" className="w-28" />,
  },
  {
    id: "users",
    header: "Users",
    sortBy: (company) => company.users,
    cell: (company) => <CompanyUsers company={company} />,
    className: "@6xl:w-40",
    skeleton: <SkeletonText size="md" className="w-28" />,
  },
  {
    id: "usage",
    header: "License use",
    sortBy: (company) => company.usage,
    cell: (company) => (
      <Meter
        shape="bar"
        value={company.usage}
        label={`${company.name} license use`}
        labelPosition="right"
        className="min-w-24 @4xl:min-w-36"
      />
    ),
    className: "@6xl:w-55",
    skeleton: <SkeletonText size="sm" className="w-36" />,
  },
]

function count(n: number) {
  return `${n} ${n === 1 ? "company" : "companies"}`
}

export function CompaniesTable() {
  const titleId = React.useId()
  const tableRef = React.useRef<HTMLDivElement>(null)
  const [filters, setFilters] = React.useState(NO_FILTERS)
  const { deletedIds, remove } = useUndoableDelete()
  const { loading, refresh } = useRefresh()

  const rows = React.useMemo(
    () =>
      COMPANIES.filter(
        (company) =>
          !deletedIds.has(company.id) &&
          matchesFilters(company, filters, {
            text: `${company.name} ${company.domain}`,
            date: company.since,
          })
      ),
    [filters, deletedIds]
  )
  const table = useDataTable({
    rows,
    columns: COLUMNS,
    getId: (company) => company.id,
    defaultSort: { id: "name", direction: "ascending" },
  })
  const total = COMPANIES.length - deletedIds.size
  const filtered = isFiltered(filters)

  function filter(patch: Partial<TableFilters>) {
    setFilters({ ...filters, ...patch })
    table.setPage(1)
  }

  function clearFilters() {
    filter(NO_FILTERS)
    tableRef.current?.focus()
  }

  return (
    <TableCard
      titleId={titleId}
      title="Companies"
      count={filtered ? `${rows.length} of ${count(total)}` : count(total)}
      description="Every account, its plan and how much of it is in use."
      actions={
        <>
          <Button
            size="sm"
            hierarchy="secondary"
            iconLeading={<DownloadIcon />}
            disabled={rows.length === 0}
            onClick={() => exportCompanies(table.allRows)}
          >
            Export
          </Button>
          <Button
            size="sm"
            iconLeading={<PlusIcon />}
            render={<a href="#new-company" />}
          >
            Add company
          </Button>
        </>
      }
      menu={<TableMenu table={table} onRefresh={refresh} />}
    >
      <CompaniesBar
        filters={filters}
        onFiltersChange={filter}
        onClear={clearFilters}
      />
      <DataTable
        ref={tableRef}
        table={table}
        aria-labelledby={titleId}
        loading={loading}
        actions={(company) => (
          <RowMenu label={company.name}>
            <MenuItem render={<a href={`#${company.id}`} />}>
              <ArrowUpRightIcon className="rtl:-scale-x-100" aria-hidden />
              Open
            </MenuItem>
            <MenuItem render={<a href={`#${company.id}-edit`} />}>
              <PencilIcon aria-hidden />
              Edit
            </MenuItem>
            <MenuSeparator />
            <MenuItem
              tone="danger"
              onClick={() => remove([company.id], `${company.name} deleted`)}
            >
              <TrashIcon aria-hidden />
              Delete
            </MenuItem>
          </RowMenu>
        )}
        empty={
          filtered ? (
            <TableEmpty
              title="No companies match"
              description="Try a different search or remove a filter."
              onClear={clearFilters}
            />
          ) : (
            <TableEmpty
              title="No companies yet"
              description="Add your first customer to get started."
            />
          )
        }
      />
      <TablePagination table={table} advanced />
    </TableCard>
  )
}

/** Năm người đầu (avatar 24 chồng nhau chỉ đủ chỗ một chữ cái), còn lại gom vào "+20". Trình đọc màn hình đọc tổng số người. */
function CompanyUsers({ company: { users, people } }: { company: Company }) {
  return (
    <>
      <span className="sr-only">{users}</span>
      <AvatarGroup size="sm" aria-hidden="true">
        {people.map((name) => (
          <Avatar key={name}>
            <AvatarFallback>{name[0]}</AvatarFallback>
          </Avatar>
        ))}
        {users > people.length ? (
          <AvatarGroupCount>+{users - people.length}</AvatarGroupCount>
        ) : null}
      </AvatarGroup>
    </>
  )
}

function logoColor({ id }: Company) {
  return LOGO_COLORS[Number(id.slice(1)) % LOGO_COLORS.length]
}

function exportCompanies(companies: readonly Company[]) {
  exportCsv(
    "companies.csv",
    companies.map((company) => ({
      Company: company.name,
      Domain: company.domain,
      Status: company.status,
      Plan: company.plan,
      "Customer since": company.since,
      Users: company.users,
      Seats: company.seats,
      "License use (%)": company.usage,
    }))
  )
}
