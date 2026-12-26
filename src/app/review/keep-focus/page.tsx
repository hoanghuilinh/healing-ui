"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { DotsIcon, TrashIcon } from "@healing-icons/react"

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
import { Chip, DropdownChip } from "@/registry/healing/ui/chip"
import { EventCalendar } from "@/registry/healing/ui/event-calendar"
import { IconButton } from "@/registry/healing/ui/icon-button"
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
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/registry/healing/ui/sidebar"
import { Switch } from "@/registry/healing/ui/switch"
import { Tag, TagGroup } from "@/registry/healing/ui/tag"
import { Toggle } from "@/registry/healing/ui/toggle"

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

/** own, list: nơi dùng tự đưa focus tới ô nhập, tới khung danh sách. */
function Files({ id }: { id: "files" | "own" | "list" }) {
  const [files, setFiles] = React.useState(FILES)
  const field = React.useRef<HTMLInputElement>(null)
  const list = React.useRef<HTMLUListElement>(null)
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

function LoadMore() {
  const [count, setCount] = React.useState(2)
  return (
    <Case id="more">
      {Array.from({ length: count }, (_, i) => (
        <Link key={i} href={`#post-${i + 1}`}>
          Post {i + 1}
        </Link>
      ))}
      {count < 4 ? (
        <Button size="sm" onClick={() => setCount(4)}>
          Load more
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
function RowMenus() {
  const [files, setFiles] = React.useState(FILES)
  return (
    <Case id="menu">
      {files.map((name) => {
        const remove = () => setFiles((now) => now.filter((n) => n !== name))
        return (
          <Menu key={name}>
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
              <MenuItem onClick={() => setTimeout(remove, 700)}>
                Delete later
              </MenuItem>
            </MenuContent>
          </Menu>
        )
      })}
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

/** Ba cách viết ref: hàm mới ở mỗi lần vẽ, hàm không trả gì, hàm trả về hàm dọn. Mỗi lúc gắn thì thêm một, gỡ thì bớt một. */
function Refs() {
  const held = React.useRef({ fresh: 0, plain: 0, tidy: 0 })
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
      <Button
        size="sm"
        onClick={() => setSeen(Object.values(held.current).join(" "))}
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
      <Files id="files" />
      <Files id="own" />
      <Files id="list" />
      <Launcher />
      <Refresh />
      <Notice />
      <LoadMore />
      <Steps />
      <RowMenus />
      <Confirms />
      <Labels />
      <Picks />
      <InPopover />
      <Send />
      <Parts />
      <Swap />
      <Refs />
      <Case id="go">
        <Button size="sm" onClick={() => router.push("/review/toolbar-keys")}>
          Go to another page
        </Button>
      </Case>
      <Alone />
    </div>
  )
}
