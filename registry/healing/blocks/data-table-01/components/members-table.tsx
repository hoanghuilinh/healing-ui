"use client"

import * as React from "react"
import DownloadIcon from "@healing-icons/react/outline/download"
import PencilIcon from "@healing-icons/react/outline/pencil"
import TrashIcon from "@healing-icons/react/outline/trash"
import UserPlusIcon from "@healing-icons/react/outline/user-plus"

import {
  SelectionAction,
  SelectionBar,
} from "@/registry/healing/blocks/bulk-action-bar-01/components/selection-bar"
import { DataTable } from "@/registry/healing/blocks/data-table-01/components/data-table"
import { exportCsv } from "@/registry/healing/blocks/data-table-01/components/export-csv"
import {
  LEAD_COLUMN,
  LeadCellSkeleton,
  PersonCell,
} from "@/registry/healing/blocks/data-table-01/components/lead-cell"
import {
  MemberDialog,
  type MemberInput,
} from "@/registry/healing/blocks/data-table-01/components/member-dialog"
import {
  MEMBER_FIELDS,
  MEMBERS,
  type Member,
  type MemberStatus,
} from "@/registry/healing/blocks/data-table-01/components/members"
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
import { TODAY } from "@/registry/healing/blocks/filter-bar-01/components/date-ranges"
import { FilterDrawer } from "@/registry/healing/blocks/filter-bar-01/components/filter-drawer"
import { FilterMenu } from "@/registry/healing/blocks/filter-bar-01/components/filter-menu"
import { SearchField } from "@/registry/healing/blocks/filter-bar-01/components/search-field"
import { focusIsFree } from "@/registry/healing/lib/tab-stops"
import { Badge, type BadgeColor } from "@/registry/healing/ui/badge"
import { Button } from "@/registry/healing/ui/button"
import { ButtonUtility } from "@/registry/healing/ui/button-utility"
import { DatePicker } from "@/registry/healing/ui/date-picker"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/registry/healing/ui/popover"
import { toast } from "@/registry/healing/ui/toast"

// Bảng thành viên (Figma Table example=team-members, rowStyle=divider): tìm và lọc, sắp theo cột, chọn nhiều hàng, mời, sửa, xoá có hoàn
// tác, xuất CSV. Màn hẹp: các cột sau cuộn ngang trong thẻ, chọn hàng thì thanh thao tác ở đáy màn hình.

const STATUS_COLOR: Record<MemberStatus, BadgeColor> = {
  Active: "success",
  Invited: "warning",
  Suspended: "gray",
}

const TEAM_COLOR: Record<string, BadgeColor> = {
  Design: "pink",
  Product: "blue",
  Marketing: "indigo",
  Engineering: "sky",
  Support: "orange",
  Finance: "purple",
}

const day = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
})

const COLUMNS: readonly DataTableColumn<Member>[] = [
  {
    id: "name",
    header: "Name",
    sortBy: (member) => member.name,
    cell: (member) => <PersonCell name={member.name} email={member.email} />,
    // Các cột nhóm và nút cần nhiều chỗ, máy tính bảng dọc vẫn phải cuộn ngang: không ép cột tên thêm.
    className: `${LEAD_COLUMN} @2xl:min-w-58`,
    skeleton: <LeadCellSkeleton />,
  },
  {
    id: "status",
    header: "Status",
    sortBy: (member) => member.status,
    cell: (member) => (
      <Badge type="modern" size="sm" dot color={STATUS_COLOR[member.status]}>
        {member.status}
      </Badge>
    ),
  },
  {
    id: "role",
    header: "Role",
    sortBy: (member) => member.role,
    cell: (member) => <span className="text-tertiary">{member.role}</span>,
  },
  {
    id: "added",
    header: "Date added",
    sortBy: (member) => member.added,
    cell: (member) => (
      <span className="text-tertiary">{day.format(member.added)}</span>
    ),
  },
  {
    id: "teams",
    header: "Teams",
    cell: (member) => <TeamBadges teams={member.teams} />,
  },
]

function count(n: number) {
  return `${n} ${n === 1 ? "member" : "members"}`
}

export function MembersTable() {
  const titleId = React.useId()
  const tableRef = React.useRef<HTMLDivElement>(null)
  const openerRef = React.useRef<HTMLElement>(null)
  const [members, setMembers] = React.useState(MEMBERS)
  const [filters, setFilters] = React.useState(NO_FILTERS)
  // Hộp thoại vẫn giữ người đang sửa trong lúc đóng, để tiêu đề không đổi giữa chừng.
  const [dialog, setDialog] = React.useState<{
    open: boolean
    member?: Member
  }>({ open: false })
  const { deletedIds, remove } = useUndoableDelete()
  const { loading, refresh } = useRefresh()

  const rows = React.useMemo(
    () =>
      members.filter(
        (member) =>
          !deletedIds.has(member.id) &&
          matchesFilters(member, filters, {
            text: `${member.name} ${member.email}`,
            date: member.added,
          })
      ),
    [members, filters, deletedIds]
  )
  const table = useDataTable({
    rows,
    columns: COLUMNS,
    getId: (member) => member.id,
    defaultSort: { id: "name", direction: "ascending" },
  })
  const { selected } = table
  const total = members.length - deletedIds.size
  const filtered = isFiltered(filters)
  const pageSelected =
    selected.length < rows.length && table.rows.every(table.isSelected)

  function filter(patch: Partial<TableFilters>) {
    setFilters({ ...filters, ...patch })
    table.setPage(1)
  }

  function clearFilters() {
    filter(NO_FILTERS)
    // Nút vừa bấm biến mất: focus về bảng, không về ô tìm để máy cảm ứng khỏi bật bàn phím.
    tableRef.current?.focus()
  }

  function openDialog(event: React.MouseEvent<HTMLElement>, member?: Member) {
    openerRef.current = event.currentTarget
    setDialog({ open: true, member })
  }

  function save(values: MemberInput) {
    const { member } = dialog
    if (member) {
      setMembers(
        members.map((other) =>
          other === member ? { ...member, ...values } : other
        )
      )
      toast.success(`${values.name} was updated`)
    } else {
      const id = `m${members.length + 1}`
      setMembers([
        ...members,
        { id, status: "Invited", added: TODAY, ...values },
      ])
      toast.success(`Invite sent to ${values.email}`)
    }
  }

  function removeMembers(list: readonly Member[]) {
    remove(
      list.map(({ id }) => id),
      `${list.length === 1 ? list[0]!.name : count(list.length)} removed`
    )
  }

  return (
    <div className="flex flex-col gap-2xl">
      <TableCard
        titleId={titleId}
        title="Team members"
        count={filtered ? `${rows.length} of ${count(total)}` : count(total)}
        description="Invite people and choose what they can see and do."
        actions={
          <>
            <Button
              size="sm"
              hierarchy="secondary"
              iconLeading={<DownloadIcon />}
              disabled={rows.length === 0}
              onClick={() => exportMembers(table.allRows)}
            >
              Export
            </Button>
            <Button
              size="sm"
              iconLeading={<UserPlusIcon />}
              onClick={(event) => openDialog(event)}
            >
              Invite member
            </Button>
          </>
        }
        menu={<TableMenu table={table} onRefresh={refresh} />}
      >
        <div
          role="search"
          aria-label="Team members"
          className="flex flex-wrap items-center gap-xl border-b border-secondary px-4xl py-xl max-tablet:px-2xl"
        >
          <SearchField
            shortcut
            placeholder="Search members"
            value={filters.search}
            onValueChange={(search) => filter({ search })}
            className="min-w-40 flex-1 tablet:w-70 tablet:flex-initial"
          />
          {filtered ? (
            <Button
              size="sm"
              hierarchy="tertiary"
              onClick={clearFilters}
              className="max-tablet:order-2"
            >
              Clear
            </Button>
          ) : null}
          <DatePicker
            mode="range"
            presentation="auto"
            size="sm"
            today={TODAY}
            placeholder="Date added"
            value={filters.dates}
            onValueChange={(dates) => filter({ dates })}
            className="ms-auto max-tablet:order-1 max-tablet:flex-1"
          />
          <FilterMenu
            fields={MEMBER_FIELDS}
            rules={filters.rules}
            onRulesChange={(rules) => filter({ rules })}
            className="max-tablet:hidden"
          />
          <FilterDrawer
            fields={MEMBER_FIELDS}
            rules={filters.rules}
            onRulesChange={(rules) => filter({ rules })}
            description="Show members that match every filter."
            className="tablet:hidden"
          />
        </div>
        <DataTable
          ref={tableRef}
          table={table}
          aria-labelledby={titleId}
          rowLabel={(member) => member.name}
          loading={loading}
          actions={(member) => (
            <>
              <ButtonUtility
                hierarchy="tertiary"
                icon={<PencilIcon />}
                accessibleLabel={`Edit ${member.name}`}
                tooltip="Edit"
                onClick={(event) => openDialog(event, member)}
              />
              <ButtonUtility
                hierarchy="tertiary"
                icon={<TrashIcon />}
                accessibleLabel={`Remove ${member.name}`}
                tooltip="Remove"
                onClick={() => removeMembers([member])}
              />
            </>
          )}
          empty={
            filtered ? (
              <TableEmpty
                title="No members match"
                description="Try a different search or remove a filter."
                onClear={clearFilters}
              />
            ) : (
              <TableEmpty
                title="No members yet"
                description="Invite someone to get started."
              />
            )
          }
        />
        <TablePagination table={table} advanced />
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
          onClick={() => exportMembers(selected)}
        >
          Export
        </SelectionAction>
        <SelectionAction
          icon={<TrashIcon />}
          onClick={() => {
            removeMembers(selected)
            table.clearSelection()
          }}
        >
          Remove
        </SelectionAction>
      </SelectionBar>
      <MemberDialog
        {...dialog}
        onOpenChange={(open) => setDialog({ ...dialog, open })}
        onSave={save}
        // Đổi tên có thể đưa hàng sang trang khác, nút Edit vừa bấm khi đó không còn.
        finalFocus={() =>
          focusIsFree() &&
          (openerRef.current?.isConnected
            ? openerRef.current
            : tableRef.current)
        }
      />
    </div>
  )
}

function exportMembers(members: readonly Member[]) {
  exportCsv(
    "team-members.csv",
    members.map((member) => ({
      Name: member.name,
      Email: member.email,
      Status: member.status,
      Role: member.role,
      "Date added": member.added,
      Teams: member.teams.join("; "),
    }))
  )
}

const TEAMS_SHOWN = 3

/** Ba nhóm đầu; còn lại gom vào "+2": rê chuột, bấm hay chạm đều mở. */
function TeamBadges({ teams }: { teams: readonly string[] }) {
  const badge = (team: string) => (
    <Badge key={team} size="sm" color={TEAM_COLOR[team]}>
      {team}
    </Badge>
  )
  const more = teams.slice(TEAMS_SHOWN)
  return (
    <span className="flex gap-xs">
      {teams.slice(0, TEAMS_SHOWN).map(badge)}
      {more.length > 0 ? (
        <Popover>
          <PopoverTrigger
            openOnHover
            className="relative rounded-full outline-none after:absolute after:-inset-sm focus-visible:shadow-focus-ring"
          >
            <Badge size="sm">
              +{more.length}
              <span className="sr-only"> more: {more.join(", ")}</span>
            </Badge>
          </PopoverTrigger>
          <PopoverContent
            side="top"
            aria-label="More teams"
            className="w-max max-w-70 flex-row flex-wrap gap-xs p-md"
          >
            {more.map(badge)}
          </PopoverContent>
        </Popover>
      ) : null}
    </span>
  )
}
