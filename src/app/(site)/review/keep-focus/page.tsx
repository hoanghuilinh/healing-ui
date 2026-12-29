"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import DotsIcon from "@healing-icons/react/outline/dots"
import TrashIcon from "@healing-icons/react/outline/trash"

import { Alert } from "@/registry/healing/ui/alert"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/registry/healing/ui/alert-dialog"
import { AvatarGroup, AvatarGroupAdd } from "@/registry/healing/ui/avatar-group"
import { Badge } from "@/registry/healing/ui/badge"
import { BadgeGroup } from "@/registry/healing/ui/badge-group"
import { BarList } from "@/registry/healing/ui/bar-list"
import { BubbleReaction } from "@/registry/healing/ui/bubble"
import { Button } from "@/registry/healing/ui/button"
import {
  ButtonGroup,
  ButtonGroupItem,
} from "@/registry/healing/ui/button-group"
import { Checkbox } from "@/registry/healing/ui/checkbox"
import { Chip, ChipGroup, DropdownChip } from "@/registry/healing/ui/chip"
import { EventCalendar } from "@/registry/healing/ui/event-calendar"
import { IconButton } from "@/registry/healing/ui/icon-button"
import { Input } from "@/registry/healing/ui/input"
import { Link } from "@/registry/healing/ui/link"
import { List, ListItem } from "@/registry/healing/ui/list"
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "@/registry/healing/ui/menu"
import {
  Message,
  MessageAction,
  MessageActions,
} from "@/registry/healing/ui/message"
import { NumberInput } from "@/registry/healing/ui/number-input"
import {
  Pagination,
  PaginationNext,
  type PaginationStepProps,
} from "@/registry/healing/ui/pagination"
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/healing/ui/popover"
import { ResourceSchedule } from "@/registry/healing/ui/resource-schedule"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/healing/ui/segmented-control"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRailButton,
} from "@/registry/healing/ui/sidebar"
import { Switch } from "@/registry/healing/ui/switch"
import { Tag, TagGroup } from "@/registry/healing/ui/tag"
import { Toggle } from "@/registry/healing/ui/toggle"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/registry/healing/ui/toggle-group"

/**
 * Bấm nút bằng bàn phím mà nút bị khoá hay biến mất: focus không được rơi về đầu trang (useKeepFocus của lib/tab-stops).
 * Dùng cho tests/keep-focus.spec.ts. Mỗi khung là một tình huống, có nút đứng trước và nút đứng sau để thấy focus đi đâu.
 */
function Case({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <section
      id={id}
      aria-label={id}
      className="flex flex-col items-start gap-lg rounded-xl border border-secondary p-3xl"
    >
      <Button size="sm" hierarchy="secondary">
        Before {id}
      </Button>
      {children}
      <Button size="sm" hierarchy="secondary">
        After {id}
      </Button>
    </section>
  )
}

/** Bấm một lần là khoá. Số lần bấm hiện ra để biết nút đã khoá thì không chạy nữa. */
function Locks() {
  const [locked, setLocked] = React.useState<string[]>([])
  const [count, setCount] = React.useState(0)
  const lock = (name: string) => ({
    disabled: locked.includes(name),
    onClick: (event: React.MouseEvent) => {
      event.preventDefault()
      setCount((n) => n + 1)
      setLocked((names) => [...names, name])
    },
  })
  return (
    <>
      <Button {...lock("button")}>Lock button</Button>
      <IconButton
        icon={<TrashIcon />}
        accessibleLabel="Lock icon button"
        {...lock("icon button")}
      />
      <Button render={<a href="#lock" />} {...lock("button link")}>
        Lock button link
      </Button>
      <Link {...lock("text button")}>Lock text button</Link>
      <Link href="#lock" {...lock("link")}>
        Lock link
      </Link>
      <Toggle {...lock("toggle")}>Lock toggle</Toggle>
      <Chip {...lock("chip")}>Lock chip</Chip>
      <ButtonGroup aria-label="Lock group">
        <ButtonGroupItem {...lock("group item")}>
          Lock group item
        </ButtonGroupItem>
      </ButtonGroup>
      <AvatarGroup aria-label="Lock people">
        <AvatarGroupAdd accessibleLabel="Lock add people" {...lock("people")} />
      </AvatarGroup>
      <output>{count}</output>
      <NumberInput
        className="max-w-40"
        aria-label="Guests"
        defaultValue={0}
        max={1}
        incrementLabel="Lock increase"
      />
    </>
  )
}

/** Nơi dùng tự đặt focusableWhenDisabled: luôn tới được bằng Tab, hay không bao giờ giữ focus. */
function OwnChoice() {
  const [locked, setLocked] = React.useState(false)
  return (
    <Case id="own choice">
      <Button size="sm" disabled focusableWhenDisabled>
        Always reachable
      </Button>
      <Button
        size="sm"
        disabled={locked}
        focusableWhenDisabled={false}
        onClick={() => setLocked(true)}
      >
        Never held
      </Button>
    </Case>
  )
}

/** Nút sang trang có href: tới trang cuối thì khoá ngay lúc người dùng đang đứng ở đó. */
function LastPage({
  variant,
}: {
  variant: NonNullable<PaginationStepProps["variant"]>
}) {
  const [page, setPage] = React.useState(1)
  return (
    <PaginationNext
      variant={variant}
      href={`?page=${page + 1}`}
      label={`Next ${variant}`}
      disabled={page === 2}
      onClick={(event) => {
        event.preventDefault()
        setPage(2)
      }}
    >
      Next {variant}
    </PaginationNext>
  )
}

const FILES = ["one", "two", "three"]

/** own, list, late: nơi dùng tự đưa focus tới ô nhập, tới khung danh sách ngay lúc bấm hay sau khi dòng đã bị gỡ. */
function Files({ id }: { id: "files" | "own" | "list" | "late" }) {
  const [files, setFiles] = React.useState(FILES)
  const field = React.useRef<HTMLInputElement>(null)
  const list = React.useRef<HTMLUListElement>(null)
  React.useEffect(() => {
    if (id === "late" && files.length < FILES.length) list.current?.focus()
  }, [id, files])
  return (
    <Case id={id}>
      <ul
        ref={list}
        tabIndex={-1}
        aria-label={`List of ${id}`}
        className="flex flex-col gap-md"
      >
        {files.map((name) => (
          <li key={name}>
            <Button
              size="sm"
              hierarchy="tertiary"
              onClick={() => {
                setFiles((now) => now.filter((n) => n !== name))
                if (id === "own") field.current?.focus()
                if (id === "list") list.current?.focus()
              }}
            >
              Remove {name} from {id}
            </Button>
          </li>
        ))}
      </ul>
      {id === "own" ? <input ref={field} aria-label="Add a file" /> : null}
    </Case>
  )
}

/** Nút mở nhường chỗ cho khung nó mở ra, khung tự nhận focus khi hiện. */
function Launcher() {
  const [open, setOpen] = React.useState(false)
  return (
    <Case id="launcher">
      {open ? (
        <div
          ref={(panel) => panel?.focus()}
          role="dialog"
          aria-label="Help"
          tabIndex={-1}
        >
          <Button size="sm">Ask</Button>
        </div>
      ) : (
        <Button size="sm" onClick={() => setOpen(true)}>
          Open help
        </Button>
      )}
    </Case>
  )
}

/** Dữ liệu tải lại: dòng một bị gỡ, dòng hai bị khoá, không phải vì người dùng bấm nút của chúng. */
function Refresh() {
  const [files, setFiles] = React.useState(FILES)
  return (
    <Case id="refresh">
      <Button
        size="sm"
        onClick={() => setTimeout(() => setFiles(FILES.slice(1)), 600)}
      >
        Refresh soon
      </Button>
      {files.map((name) => (
        <Button
          key={name}
          size="sm"
          hierarchy="tertiary"
          disabled={name === "two" && files.length < 3}
        >
          Open {name}
        </Button>
      ))}
    </Case>
  )
}

/** Ngay sau thông báo là mọi kiểu phần tử không nhận được focus: phải đi qua hết để tới nút "After alert". */
function Notice() {
  const [shown, setShown] = React.useState(true)
  return (
    <Case id="alert">
      {shown ? (
        <Alert onClose={() => setShown(false)} closeLabel="Close notice">
          Notice
        </Alert>
      ) : null}
      <p tabIndex={-1}>Text</p>
      <Button disabled>Locked button</Button>
      <Link href="#locked" disabled>
        Locked link
      </Link>
      <div inert>
        <Button>Inert</Button>
      </div>
      <div aria-hidden="true">
        <button type="button">Decoration</button>
      </div>
      <Button className="invisible">Invisible</Button>
      <Button className="hidden">Not drawn</Button>
    </Case>
  )
}

/** Nút đứng một mình giữa khoảng trống cao hơn màn hình: không có điểm dừng nào ở gần. */
function Alone() {
  const [shown, setShown] = React.useState(true)
  return (
    <Case id="alone">
      <div style={{ paddingBlock: "120vh" }}>
        {shown ? (
          <Button size="sm" onClick={() => setShown(false)}>
            Dismiss
          </Button>
        ) : (
          "Dismissed"
        )}
      </div>
    </Case>
  )
}

/** Mỗi lần bấm tải thêm hai mục, bấm đủ số lần thì hết và nút biến mất. */
function LoadMore({ name, times }: { name: string; times: number }) {
  const [loaded, setLoaded] = React.useState(0)
  return (
    <Case id={`more ${name}`}>
      {Array.from({ length: 2 + 2 * loaded }, (_, i) => (
        <Link key={i} href={`#${name}-${i + 1}`}>
          {name} {i + 1}
        </Link>
      ))}
      {loaded < times ? (
        <Button size="sm" onClick={() => setLoaded(loaded + 1)}>
          Load more {name}
        </Button>
      ) : null}
    </Case>
  )
}

function Steps() {
  const [step, setStep] = React.useState(1)
  return (
    <Case id="steps">
      <div key={step} className="flex gap-md">
        <input aria-label={`Answer ${step}`} />
        <Button size="sm" onClick={() => setStep(2)}>
          Continue
        </Button>
      </div>
    </Case>
  )
}

/** Xoá dòng từ menu của dòng: xoá ngay, hoặc chờ máy chủ trả lời rồi mới xoá. */
function RowMenu({ name, remove }: { name: string; remove: () => void }) {
  const waiting = React.useRef(false)
  return (
    <Menu
      onOpenChangeComplete={(open) => {
        // Máy chủ trả lời sau khi menu đã khép hẳn, dù máy khép nhanh hay chậm.
        if (!open && waiting.current) setTimeout(remove, 700)
      }}
    >
      <MenuTrigger
        render={
          <IconButton
            icon={<DotsIcon />}
            accessibleLabel={`Actions for ${name}`}
          />
        }
      />
      <MenuContent>
        <MenuItem onClick={remove}>Delete now</MenuItem>
        <MenuItem
          onClick={() => {
            waiting.current = true
          }}
        >
          Delete later
        </MenuItem>
      </MenuContent>
    </Menu>
  )
}

function RowMenus() {
  const [files, setFiles] = React.useState(FILES)
  return (
    <Case id="menu">
      {files.map((name) => (
        <RowMenu
          key={name}
          name={name}
          remove={() => setFiles((now) => now.filter((n) => n !== name))}
        />
      ))}
    </Case>
  )
}

/** Hộp thoại xác nhận chung nằm ngoài danh sách, và hộp thoại riêng nằm trong từng dòng. */
function Confirms() {
  const [files, setFiles] = React.useState(FILES)
  const [asked, setAsked] = React.useState<string>()
  const remove = (name?: string) =>
    setFiles((now) => now.filter((n) => n !== name))
  const box = (onConfirm: () => void) => (
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogTitle>Delete this file?</AlertDialogTitle>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel>Cancel</AlertDialogCancel>
        <AlertDialogAction onClick={onConfirm}>Confirm</AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  )
  return (
    <Case id="confirm">
      {files.map((name) => (
        <div key={name} className="flex gap-md">
          <Button size="sm" onClick={() => setAsked(name)}>
            Shared delete {name}
          </Button>
          <AlertDialog>
            <AlertDialogTrigger
              render={<Button size="sm">Own delete {name}</Button>}
            />
            {box(() => remove(name))}
          </AlertDialog>
        </div>
      ))}
      <AlertDialog
        open={asked !== undefined}
        onOpenChange={(open) => {
          if (!open) setAsked(undefined)
        }}
      >
        {box(() => remove(asked))}
      </AlertDialog>
    </Case>
  )
}

function DropDialog({ name, onDrop }: { name?: string; onDrop: () => void }) {
  return name ? (
    <AlertDialog open>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Drop this file?</AlertDialogTitle>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Keep it</AlertDialogCancel>
          {/* Nút riêng của nơi dùng, không có hook của Button. */}
          <button type="button" onClick={onDrop}>
            Drop it
          </button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ) : null
}

/**
 * Hộp thoại chỉ được vẽ lúc cần: xác nhận xong thì dòng và hộp thoại mất trong cùng một lần vẽ, không có lúc mờ dần. inside: hộp
 * thoại viết ngay cạnh danh sách, React gỡ nó trước dòng; apart: component riêng tự trả null, React gỡ dòng trước.
 */
function DrawnConfirm({ kind }: { kind: "inside" | "apart" }) {
  const [files, setFiles] = React.useState(FILES)
  const [asked, setAsked] = React.useState<string>()
  const drop = () => {
    setFiles((now) => now.filter((n) => n !== asked))
    setAsked(undefined)
  }
  return (
    <Case id={`drawn ${kind}`}>
      <Popover>
        <PopoverTrigger
          render={<Button size="sm">Open filters {kind}</Button>}
        />
        <PopoverContent>
          <PopoverTitle>Filters</PopoverTitle>
        </PopoverContent>
      </Popover>
      {files.map((name) => (
        <Button key={name} size="sm" onClick={() => setAsked(name)}>
          Drop {name} {kind}
        </Button>
      ))}
      {kind === "apart" ? (
        <DropDialog name={asked} onDrop={drop} />
      ) : (
        asked && <DropDialog name={asked} onDrop={drop} />
      )}
    </Case>
  )
}

function Labels() {
  const [tags, setTags] = React.useState(FILES)
  const [badges, setBadges] = React.useState(FILES)
  const [status, setStatus] = React.useState<string | undefined>("Paid")
  return (
    <Case id="labels">
      <TagGroup aria-label="Tags">
        {tags.map((name) => (
          <Tag
            key={name}
            onRemove={() => setTags((now) => now.filter((n) => n !== name))}
            removeLabel={`Remove tag ${name}`}
          >
            {name}
          </Tag>
        ))}
      </TagGroup>
      <div className="flex gap-md">
        {badges.map((name) => (
          <Badge
            key={name}
            onRemove={() => setBadges((now) => now.filter((n) => n !== name))}
            removeLabel={`Remove badge ${name}`}
          >
            {name}
          </Badge>
        ))}
      </div>
      <DropdownChip
        label="Status:"
        value={status}
        onClear={() => setStatus(undefined)}
        clearLabel="Clear status"
      />
    </Case>
  )
}

/** Danh sách nằm trong khung nổi: focus ở lại trong khung. */
function InPopover() {
  const [files, setFiles] = React.useState(FILES)
  return (
    <Case id="popover">
      <Popover>
        <PopoverTrigger render={<Button size="sm">Open list</Button>} />
        <PopoverContent>
          <PopoverTitle>Files</PopoverTitle>
          {files.map((name) => (
            <Button
              key={name}
              size="sm"
              onClick={() => setFiles((now) => now.filter((n) => n !== name))}
            >
              Remove {name} here
            </Button>
          ))}
        </PopoverContent>
      </Popover>
    </Case>
  )
}

/** Gửi form bằng Enter trong ô nhập: nút gửi bị khoá nhưng focus không ở đó, nên khoá hẳn. */
function Send() {
  const [sent, setSent] = React.useState(false)
  return (
    <Case id="form">
      <form
        className="flex gap-md"
        onSubmit={(event) => {
          event.preventDefault()
          setSent(true)
        }}
      >
        <input aria-label="Your answer" />
        <Button type="submit" size="sm" disabled={sent}>
          Send
        </Button>
      </form>
    </Case>
  )
}

/** Nút có sẵn trong component: thao tác của tin, dòng của List, sự kiện trong lịch… Bấm là gỡ mục đó. */
function Parts() {
  const [gone, setGone] = React.useState<string[]>([])
  const drop = (id: string) => setGone((now) => [...now, id])
  const left = (ids: string[]) => ids.filter((id) => !gone.includes(id))
  const events = left(["event one", "event two"]).map((id, i) => ({
    id,
    title: id,
    start: new Date(2026, 9, 6, 9 + 2 * i),
    end: new Date(2026, 9, 6, 10 + 2 * i),
  }))
  return (
    <Case id="parts">
      {left(["message one", "message two"]).map((id) => (
        <Message
          key={id}
          name={id}
          actions={
            <MessageActions aria-label={`Actions of ${id}`}>
              <MessageAction
                icon={<TrashIcon />}
                accessibleLabel={`Delete ${id}`}
                onClick={() => drop(id)}
              />
            </MessageActions>
          }
        >
          {id}
        </Message>
      ))}
      <div className="flex gap-xs">
        {left(["like", "love"]).map((id) => (
          <BubbleReaction
            key={id}
            selected
            accessibleLabel={id}
            onClick={() => drop(id)}
          >
            {id}
          </BubbleReaction>
        ))}
      </div>
      <List aria-label="People to add">
        {left(["row one", "row two"]).map((id) => (
          <ListItem key={id} render={<button />} onClick={() => drop(id)}>
            {id}
          </ListItem>
        ))}
      </List>
      <BarList
        className="w-full"
        label="Visits"
        data={left(["bar one", "bar two"]).map((name, i) => ({
          name,
          value: 20 - i,
        }))}
        onValueChange={(item) => drop(item.name)}
      />
      {left(["news one", "news two"]).map((id) => (
        <BadgeGroup key={id} label="New" onClick={() => drop(id)}>
          {id}
        </BadgeGroup>
      ))}
      <SidebarProvider className="min-h-0">
        <SidebarMenu aria-label="Projects">
          {left(["menu one", "menu two"]).map((id) => (
            <SidebarMenuItem key={id}>
              <SidebarMenuButton onClick={() => drop(id)}>
                {id}
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
        <SidebarMenu aria-label="Shortcuts">
          {left(["rail one", "rail two"]).map((id) => (
            <SidebarMenuItem key={id}>
              <SidebarRailButton icon={<TrashIcon />} onClick={() => drop(id)}>
                {id}
              </SidebarRailButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarProvider>
      <EventCalendar
        className="w-full"
        events={events}
        defaultDate={new Date(2026, 9, 6)}
        today={new Date(2026, 9, 6)}
        defaultView="agenda"
        onEventSelect={(event) => drop(event.id)}
      />
      <ResourceSchedule
        className="w-full"
        resources={[{ id: "room", name: "Room" }]}
        events={left(["booking one", "booking two"]).map((id, i) => ({
          id,
          title: id,
          resourceId: "room",
          start: new Date(2026, 9, 6, 9 + 3 * i),
          end: new Date(2026, 9, 6, 11 + 3 * i),
        }))}
        date={new Date(2026, 9, 6)}
        onEventSelect={(event) => drop(event.id)}
      />
    </Case>
  )
}

/** Chọn xong thì mục rời khỏi danh sách: việc đã làm, bộ lọc đã thêm. */
function Picks() {
  const [picked, setPicked] = React.useState<string[]>([])
  const pick = (name: string) => () => setPicked((now) => [...now, name])
  const kinds = {
    checkbox: (name: string) => (
      <Checkbox key={name} aria-label={name} onCheckedChange={pick(name)} />
    ),
    switch: (name: string) => (
      <Switch key={name} aria-label={name} onCheckedChange={pick(name)} />
    ),
    toggle: (name: string) => (
      <Toggle key={name} onPressedChange={pick(name)}>
        {name}
      </Toggle>
    ),
    chip: (name: string) => (
      <Chip key={name} onPressedChange={pick(name)}>
        {name}
      </Chip>
    ),
  }
  return (
    <Case id="picks">
      {Object.entries(kinds).map(([kind, draw]) => (
        <div key={kind} className="flex gap-md">
          {FILES.map((name) => `Pick ${kind} ${name}`)
            .filter((name) => !picked.includes(name))
            .map(draw)}
        </div>
      ))}
    </Case>
  )
}

/** Nhóm nút bật tắt: bấm thì chính nút đó bị khoá (đủ số), hoặc cả nhóm bị khoá trong lúc lưu. */
function Groups() {
  const [full, setFull] = React.useState<string[]>([])
  const [saving, setSaving] = React.useState("")
  const save = (kind: string) => () => {
    setSaving(kind)
    setTimeout(() => setSaving(""), 1500)
  }
  const keep = (name: string) => () => setFull((names) => [...names, name])
  const names = (kind: string) => FILES.map((name) => `${kind} ${name}`)
  return (
    <Case id="groups">
      <ToggleGroup aria-label="Full toggles">
        {names("Full toggle").map((name) => (
          <ToggleGroupItem
            key={name}
            value={name}
            disabled={full.includes(name)}
            onPressedChange={keep(name)}
          >
            {name}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <ChipGroup aria-label="Full chips">
        {names("Full chip").map((name) => (
          <Chip
            key={name}
            value={name}
            disabled={full.includes(name)}
            onPressedChange={keep(name)}
          >
            {name}
          </Chip>
        ))}
      </ChipGroup>
      <ToggleGroup
        aria-label="Saving toggles"
        disabled={saving === "toggle"}
        onValueChange={save("toggle")}
      >
        {names("Save toggle").map((name) => (
          <ToggleGroupItem key={name} value={name}>
            {name}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <ChipGroup
        aria-label="Saving chips"
        disabled={saving === "chip"}
        onValueChange={save("chip")}
      >
        {names("Save chip").map((name) => (
          <Chip key={name} value={name}>
            {name}
          </Chip>
        ))}
      </ChipGroup>
      <SegmentedControl
        aria-label="Saving segments"
        disabled={saving === "segment"}
        defaultValue="Save segment one"
        onValueChange={save("segment")}
      >
        {names("Save segment").map((name) => (
          <SegmentedControlItem key={name} value={name}>
            {name}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
    </Case>
  )
}

/** Gửi xong thì cả form nhường chỗ cho lời cảm ơn. */
function Newsletter() {
  const [sent, setSent] = React.useState(false)
  return (
    <Case id="newsletter">
      {sent ? (
        <p>Thanks for signing up</p>
      ) : (
        <form
          className="flex gap-md"
          onSubmit={(event) => {
            event.preventDefault()
            setSent(true)
          }}
        >
          <Input aria-label="Your email" />
          <Button type="submit">Sign up</Button>
        </form>
      )}
    </Case>
  )
}

/** Bước cũ chỉ bị ẩn, không bị gỡ: Activity của React gỡ ref, còn thuộc tính hidden thì ref nằm nguyên. */
function HiddenSteps({ kind }: { kind: "activity" | "attribute" }) {
  const [step, setStep] = React.useState(1)
  return (
    <Case id={`hidden by ${kind}`}>
      {[1, 2].map((n) => {
        const parts = (
          <>
            <Button size="sm" onClick={() => setStep(3 - n)}>
              Leave {kind} {n}
            </Button>
            <Input aria-label={`Field of ${kind} ${n}`} />
          </>
        )
        return kind === "activity" ? (
          <React.Activity key={n} mode={n === step ? "visible" : "hidden"}>
            {parts}
          </React.Activity>
        ) : (
          <div key={n} hidden={n !== step}>
            {parts}
          </div>
        )
      })}
    </Case>
  )
}

/** Bấm chuột rồi mới gõ phím ngay ở nút đó: lần bấm thứ hai thì nút bị khoá. */
function SecondPress() {
  const [count, setCount] = React.useState(0)
  return (
    <Case id="second press">
      <Button
        size="sm"
        disabled={count > 1}
        onClick={() => setCount((n) => n + 1)}
      >
        Lock on second press
      </Button>
      <output>{count}</output>
    </Case>
  )
}

/** Bấm nút của dòng rồi đi sang ô khác trong cùng dòng, sau đó dòng tự mất. */
function SlowRow() {
  const [shown, setShown] = React.useState(true)
  return (
    <Case id="slow row">
      {shown && (
        <div className="flex gap-md">
          <Button
            size="sm"
            onClick={() => setTimeout(() => setShown(false), 800)}
          >
            Archive row
          </Button>
          <input aria-label="Note of the row" />
        </div>
      )}
    </Case>
  )
}

/** Khung tự ẩn sau một lúc, người dùng chỉ đang đứng ở nút bên trong, không bấm. */
function HidesItself() {
  const [shown, setShown] = React.useState(true)
  return (
    <Case id="hides itself">
      <Button size="sm" onClick={() => setTimeout(() => setShown(false), 600)}>
        Hide soon
      </Button>
      <div hidden={!shown}>
        <Button size="sm" hierarchy="tertiary">
          Inside the panel
        </Button>
      </div>
    </Case>
  )
}

/** Gửi xong thì nút gửi nhường chỗ cho một dòng chữ, nút bên cạnh bị khoá theo. */
function LocksNeighbour() {
  const [sent, setSent] = React.useState(false)
  return (
    <Case id="locks neighbour">
      <Input aria-label="Reply" defaultValue="Thanks" />
      <div className="flex items-center gap-md">
        <Button size="sm" hierarchy="secondary" disabled={sent}>
          Discard reply
        </Button>
        {sent ? (
          <p>Reply sent</p>
        ) : (
          <Button size="sm" onClick={() => setSent(true)}>
            Send reply
          </Button>
        )}
      </div>
    </Case>
  )
}

/** Điểm dừng kế nằm ngoài mép màn hình (thanh bên đang trượt ra ngoài), điểm dừng trước thì nhìn thấy. */
function OffCanvas() {
  const [shown, setShown] = React.useState(true)
  return (
    <Case id="off canvas">
      {shown && (
        <Button size="sm" onClick={() => setShown(false)}>
          Close the tip
        </Button>
      )}
      <div className="h-0 overflow-x-clip">
        <Link href="#off" className="absolute -translate-x-[200vw]">
          Off screen
        </Link>
      </div>
    </Case>
  )
}

/** Nút bị khoá trong khung nổi, còn nút khác để đi tới. */
function LocksInPopover() {
  const [locked, setLocked] = React.useState(false)
  return (
    <Case id="popover locks">
      <Popover>
        <PopoverTrigger render={<Button size="sm">Open locks</Button>} />
        <PopoverContent>
          <PopoverTitle>Locks</PopoverTitle>
          <Button size="sm" disabled={locked} onClick={() => setLocked(true)}>
            Lock here
          </Button>
          <Button size="sm">Next here</Button>
        </PopoverContent>
      </Popover>
    </Case>
  )
}

/** Ref viết thẳng là một hàm mới mỗi khi `open` đổi: React gỡ rồi gắn lại, nút vẫn đứng đó. */
function InlineRef() {
  const [open, setOpen] = React.useState(false)
  const [seen] = React.useState(() => new Map<boolean, Element | null>())
  return (
    <Case id="inline ref">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={<Button size="sm" ref={(el) => void seen.set(open, el)} />}
        >
          Open with inline ref
        </PopoverTrigger>
        <PopoverContent>
          <PopoverTitle>Inline ref</PopoverTitle>
        </PopoverContent>
      </Popover>
    </Case>
  )
}

/** Như trên, mà mỗi lần bấm là một lần vẽ lại: giữ phím Enter thì số vẫn tăng đều. */
function Counter() {
  const [count, setCount] = React.useState(0)
  const [seen] = React.useState(() => new Map<number, Element | null>())
  return (
    <Case id="counter">
      <Button
        size="sm"
        ref={(el) => void seen.set(count, el)}
        onClick={() => setCount((n) => n + 1)}
      >
        Add one
      </Button>
      <output>{count}</output>
    </Case>
  )
}

/** Nút vừa hiện ra đã nhận focus (autoFocus), một lúc sau dữ liệu tải lại làm nó bị khoá. */
function LateLock() {
  const [state, setState] = React.useState<"hidden" | "shown" | "locked">(
    "hidden"
  )
  return (
    <Case id="late lock">
      <Button
        size="sm"
        onClick={() => {
          setState("shown")
          setTimeout(() => setState("locked"), 1000)
        }}
      >
        Show late button
      </Button>
      {state !== "hidden" && (
        <Button size="sm" autoFocus disabled={state === "locked"}>
          Late button
        </Button>
      )}
    </Case>
  )
}

/** Tạo xong thì nút thành link: cùng một component nhưng là thẻ khác, ref của nơi dùng phải trỏ vào thẻ mới. */
function Swap() {
  const [made, setMade] = React.useState(false)
  const [seen, setSeen] = React.useState("")
  const link = React.useRef<HTMLAnchorElement>(null)
  return (
    <Case id="swap">
      <Link
        ref={link}
        href={made ? "#swap" : undefined}
        onClick={(event) => {
          event.preventDefault()
          setMade(!made)
        }}
      >
        {made ? "Open report" : "Create report"}
      </Link>
      <Button
        size="sm"
        onClick={() =>
          setSeen(`${link.current?.tagName} ${link.current?.isConnected}`)
        }
      >
        Read ref
      </Button>
      <output>{seen}</output>
    </Case>
  )
}

/**
 * Bốn cách viết ref: hàm mới ở mỗi lần vẽ, hàm không trả gì, hàm trả về hàm dọn (mỗi lúc gắn thì thêm một, gỡ thì bớt một), đối
 * tượng của useRef.
 */
function Refs() {
  const held = React.useRef({ fresh: 0, plain: 0, tidy: 0 })
  const object = React.useRef<HTMLButtonElement>(null)
  const [step, setStep] = React.useState("ready")
  const [seen, setSeen] = React.useState("")
  const plain = React.useCallback((el: HTMLElement | null) => {
    held.current.plain += el ? 1 : -1
  }, [])
  const tidy = React.useCallback(() => {
    held.current.tidy += 1
    return () => {
      held.current.tidy -= 1
    }
  }, [])
  return (
    <Case id="refs">
      {step === "gone" ? null : (
        <Button
          ref={(el) => {
            held.current.fresh += el ? 1 : -1
          }}
          onClick={() => {
            setStep("busy")
            setTimeout(() => setStep("gone"), 600)
          }}
        >
          {step === "busy" ? "Removing" : "Remove slowly"}
        </Button>
      )}
      {step === "gone" ? null : <Button ref={plain}>Plain</Button>}
      {step === "gone" ? null : <Button ref={tidy}>Tidy</Button>}
      {step === "gone" ? null : <Button ref={object}>Object</Button>}
      <Button
        size="sm"
        onClick={() =>
          setSeen(
            [...Object.values(held.current), object.current?.textContent].join(
              " "
            )
          )
        }
      >
        Count refs
      </Button>
      <output>{seen}</output>
    </Case>
  )
}

export default function KeepFocusReview() {
  const router = useRouter()
  return (
    <div className="mx-auto flex w-full max-w-144 flex-col gap-3xl p-3xl">
      <Case id="lock">
        <Locks />
      </Case>
      <Case id="pages">
        <Pagination aria-label="Pages">
          <LastPage variant="link" />
          <LastPage variant="button" />
          <LastPage variant="icon" />
          <LastPage variant="group" />
        </Pagination>
      </Case>
      <OwnChoice />
      <Files id="files" />
      <Files id="own" />
      <Files id="list" />
      <Files id="late" />
      <Launcher />
      <Refresh />
      <Notice />
      <LoadMore name="posts" times={1} />
      <LoadMore name="photos" times={2} />
      <Steps />
      <RowMenus />
      <Confirms />
      <DrawnConfirm kind="inside" />
      <DrawnConfirm kind="apart" />
      <Labels />
      <Picks />
      <Groups />
      <InPopover />
      <Send />
      <Parts />
      <Swap />
      <Newsletter />
      <HiddenSteps kind="activity" />
      <HiddenSteps kind="attribute" />
      <SecondPress />
      <SlowRow />
      <HidesItself />
      <LocksNeighbour />
      <OffCanvas />
      <LocksInPopover />
      <InlineRef />
      <Counter />
      <LateLock />
      <Refs />
      <Case id="go">
        <Button size="sm" onClick={() => router.push("/review/toolbar-keys")}>
          Go to another page
        </Button>
      </Case>
      <Alone />
      {/* Luôn ở trong màn hình: focus trong khung nổi mà lọt ra ngoài thì sẽ tới nút này. */}
      <Button size="sm" className="fixed right-3xl bottom-3xl">
        Chat with us
      </Button>
    </div>
  )
}
