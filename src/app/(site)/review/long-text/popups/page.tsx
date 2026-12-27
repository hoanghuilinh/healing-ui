"use client"

import * as React from "react"
import CircleInfoIcon from "@healing-icons/react/outline/circle-info"
import CopyIcon from "@healing-icons/react/outline/copy"
import FolderIcon from "@healing-icons/react/outline/folder"
import GearIcon from "@healing-icons/react/outline/gear"
import TrashIcon from "@healing-icons/react/outline/trash"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/registry/healing/ui/alert-dialog"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Badge } from "@/registry/healing/ui/badge"
import { Button } from "@/registry/healing/ui/button"
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxFooter,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
} from "@/registry/healing/ui/combobox"
import {
  CommandMenu,
  CommandMenuCollection,
  CommandMenuDialog,
  CommandMenuEmpty,
  CommandMenuFooter,
  CommandMenuGroup,
  CommandMenuInput,
  CommandMenuItem,
  CommandMenuList,
} from "@/registry/healing/ui/command-menu"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "@/registry/healing/ui/context-menu"
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogFooterLeading,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/healing/ui/dialog"
import {
  Drawer,
  DrawerActionGroup,
  DrawerActionItem,
  DrawerBody,
  DrawerCancel,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/registry/healing/ui/drawer"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/registry/healing/ui/hover-card"
import { Kbd } from "@/registry/healing/ui/kbd"
import { Link } from "@/registry/healing/ui/link"
import {
  Menu,
  MenuAccountItem,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuHeader,
  MenuItem,
  MenuLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from "@/registry/healing/ui/menu"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/registry/healing/ui/navigation-menu"
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverFooter,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/healing/ui/popover"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/registry/healing/ui/select"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/registry/healing/ui/tooltip"
import { Tour } from "@/registry/healing/ui/tour"

// Trang thử khung nổi với chữ dài hơn khung: menu, select, hộp thoại, drawer, tooltip… Test mở từng mục rồi đo khung có
// data-popup. Mỗi mục có một nút mang tên mục; data-how nói cách mở (bấm, bấm chuột phải, rê chuột).

const TEXTS = {
  sentence: "Xuất báo cáo doanh thu theo khu vực và tháng",
  word: "nguyen.thi.phuong.thao.ketoan@congtyvidu.example",
}

type Case = {
  how?: "click" | "context" | "hover"
  render: (t: string, trigger: React.ReactElement) => React.ReactNode
}

function Portrait() {
  return (
    <Avatar size="sm">
      <AvatarFallback>MT</AvatarFallback>
    </Avatar>
  )
}

function TourCase({ t, trigger }: { t: string; trigger: React.ReactElement }) {
  const [open, setOpen] = React.useState(false)
  const id = React.useId()
  return (
    <>
      {React.cloneElement(
        trigger as React.ReactElement<React.ComponentProps<"button">>,
        { id, onClick: () => setOpen(true) }
      )}
      <Tour
        open={open}
        onOpenChange={setOpen}
        steps={[
          { target: `[id="${id}"]`, title: t, description: t },
          { target: `[id="${id}"]`, title: t },
        ]}
      />
    </>
  )
}

const CASES: Record<string, Case> = {
  menu: {
    render: (t, trigger) => (
      <Menu>
        <MenuTrigger render={trigger} />
        <MenuContent data-popup="">
          <MenuHeader title={t} description={t} avatar={<Portrait />} />
          <MenuGroup>
            <MenuLabel>{t}</MenuLabel>
            <MenuItem>
              <CopyIcon />
              {t}
              <MenuShortcut>⌘D</MenuShortcut>
            </MenuItem>
            <MenuItem description={`${t}, ${t}`}>
              <GearIcon />
              {t}
            </MenuItem>
            <MenuCheckboxItem defaultChecked>{t}</MenuCheckboxItem>
            <MenuCheckboxItem indicator="switch" defaultChecked>
              {t}
            </MenuCheckboxItem>
          </MenuGroup>
        </MenuContent>
      </Menu>
    ),
  },
  "menu-radio": {
    render: (t, trigger) => (
      <Menu>
        <MenuTrigger render={trigger} />
        <MenuContent data-popup="">
          <MenuRadioGroup defaultValue="a">
            <MenuRadioItem value="a">{t}</MenuRadioItem>
            <MenuRadioItem value="b" description={`${t}, ${t}`}>
              {t}
            </MenuRadioItem>
            <MenuAccountItem
              value="c"
              avatar={<Portrait />}
              name={t}
              email={t}
            />
          </MenuRadioGroup>
          <MenuSeparator />
          <MenuItem tone="danger">
            <TrashIcon />
            {t}
          </MenuItem>
          <MenuSub defaultOpen>
            <MenuSubTrigger>
              <FolderIcon />
              {t}
            </MenuSubTrigger>
            <MenuSubContent data-popup="">
              <MenuItem>{t}</MenuItem>
              <MenuItem>
                {t}
                <MenuShortcut>⌘K</MenuShortcut>
              </MenuItem>
            </MenuSubContent>
          </MenuSub>
        </MenuContent>
      </Menu>
    ),
  },
  "context-menu": {
    how: "context",
    render: (t, trigger) => (
      <ContextMenu>
        <ContextMenuTrigger render={trigger} />
        <ContextMenuContent data-popup="">
          <ContextMenuItem>
            <CopyIcon />
            {t}
            <ContextMenuShortcut>⌘C</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuItem description={`${t}, ${t}`}>{t}</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
    ),
  },
  select: {
    render: (t, trigger) => (
      <Select items={{ a: t, b: "Ngắn" }} defaultValue="a">
        <SelectTrigger render={trigger} className="w-40">
          <SelectValue />
        </SelectTrigger>
        <SelectContent data-popup="">
          <SelectGroup>
            <SelectLabel>{t}</SelectLabel>
            <SelectItem value="a">
              <FolderIcon />
              {t}
            </SelectItem>
            <SelectItem value="b" description={`${t}, ${t}`}>
              Ngắn
            </SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    ),
  },
  combobox: {
    render: (t) => (
      <Combobox items={[t, `${t} 2`]}>
        <ComboboxInput
          placeholder="combobox"
          aria-label="combobox"
          data-open="combobox"
        />
        <ComboboxContent data-popup="">
          <ComboboxEmpty>{t}</ComboboxEmpty>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem key={item} value={item} description={`${t}, ${t}`}>
                <FolderIcon />
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
          <ComboboxFooter>
            <Button size="sm" hierarchy="secondary">
              {t}
            </Button>
          </ComboboxFooter>
        </ComboboxContent>
      </Combobox>
    ),
  },
  "combobox-multiple": {
    render: (t) => (
      <Combobox items={[t, "Ngắn"]} multiple defaultValue={[t, "Ngắn"]}>
        <ComboboxChips>
          <ComboboxValue>
            {(value: string[]) => (
              <>
                {value.map((item) => (
                  <ComboboxChip key={item}>{item}</ComboboxChip>
                ))}
                <ComboboxChipsInput
                  aria-label="combobox-multiple"
                  data-open="combobox-multiple"
                />
              </>
            )}
          </ComboboxValue>
        </ComboboxChips>
        <ComboboxContent data-popup="">
          <ComboboxEmpty>{t}</ComboboxEmpty>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem key={item} value={item} indicator="checkbox">
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    ),
  },
  "command-menu": {
    render: (t, trigger) => (
      <CommandMenuDialog label="Bảng lệnh" trigger={trigger}>
        <div data-popup="">
          <CommandMenu
            items={[
              {
                label: t,
                items: [
                  { value: "a", label: t },
                  { value: "b", label: `${t} 2` },
                ],
              },
            ]}
          >
            <CommandMenuInput
              aria-label="Tìm lệnh"
              placeholder={t}
              shortcut={<Kbd>⌘K</Kbd>}
            />
            <CommandMenuEmpty>{t}</CommandMenuEmpty>
            <CommandMenuList>
              {(group: {
                label: string
                items: { value: string; label: string }[]
              }) => (
                <CommandMenuGroup
                  key={group.label}
                  items={group.items}
                  heading={group.label}
                >
                  <CommandMenuCollection>
                    {(item: { value: string; label: string }) => (
                      <CommandMenuItem
                        key={item.value}
                        value={item}
                        icon={<GearIcon />}
                        description={`${t}, ${t}`}
                        stacked={item.value === "b"}
                        shortcut={<Kbd>⌘P</Kbd>}
                      >
                        {item.label}
                      </CommandMenuItem>
                    )}
                  </CommandMenuCollection>
                </CommandMenuGroup>
              )}
            </CommandMenuList>
            <CommandMenuFooter>{t}</CommandMenuFooter>
          </CommandMenu>
        </div>
      </CommandMenuDialog>
    ),
  },
  dialog: {
    render: (t, trigger) => (
      <Dialog>
        <DialogTrigger render={trigger} />
        <DialogContent data-popup="" size="sm">
          <DialogHeader icon={<CircleInfoIcon />}>
            <DialogTitle>{t}</DialogTitle>
            <DialogDescription>{t}</DialogDescription>
          </DialogHeader>
          <DialogBody>{t}</DialogBody>
          <DialogFooter>
            <DialogClose render={<Button hierarchy="secondary" />}>
              Quay lại bước trước
            </DialogClose>
            <Button>{t}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    ),
  },
  "dialog-inline": {
    render: (t, trigger) => (
      <Dialog>
        <DialogTrigger render={trigger} />
        <DialogContent data-popup="" size="sm">
          <DialogHeader
            alignment="inline"
            icon={<CircleInfoIcon />}
            onBack={() => {}}
            divider
          >
            <DialogTitle>{t}</DialogTitle>
            <DialogDescription>{t}</DialogDescription>
          </DialogHeader>
          <DialogFooter divider>
            <DialogFooterLeading>
              <Link href="#">{t}</Link>
            </DialogFooterLeading>
            <DialogClose render={<Button hierarchy="secondary" />}>
              Huỷ
            </DialogClose>
            <Button>Lưu</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    ),
  },
  "dialog-stretch": {
    render: (t, trigger) => (
      <Dialog>
        <DialogTrigger render={trigger} />
        <DialogContent data-popup="" size="sm">
          <DialogHeader alignment="center">
            <DialogTitle>{t}</DialogTitle>
            <DialogDescription>{t}</DialogDescription>
          </DialogHeader>
          <DialogFooter orientation="stretch">
            <DialogClose render={<Button hierarchy="secondary" />}>
              Huỷ
            </DialogClose>
            <Button>{t}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    ),
  },
  "dialog-vertical": {
    render: (t, trigger) => (
      <Dialog>
        <DialogTrigger render={trigger} />
        <DialogContent data-popup="" size="sm">
          <DialogHeader>
            <DialogTitle>{t}</DialogTitle>
          </DialogHeader>
          <DialogFooter orientation="vertical">
            <Button>{t}</Button>
            <DialogClose render={<Button hierarchy="secondary" />}>
              {t}
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    ),
  },
  "alert-dialog": {
    render: (t, trigger) => (
      <AlertDialog>
        <AlertDialogTrigger render={trigger} />
        <AlertDialogContent data-popup="">
          <AlertDialogHeader type="error">
            <AlertDialogTitle>{t}</AlertDialogTitle>
            <AlertDialogDescription>{t}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Giữ lại</AlertDialogCancel>
            <AlertDialogAction tone="danger">{t}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    ),
  },
  drawer: {
    render: (t, trigger) => (
      <Drawer side="right">
        <DrawerTrigger render={trigger} />
        <DrawerContent data-popup="" size="sm">
          <DrawerHeader icon={<GearIcon />} onBack={() => {}} divider>
            <DrawerTitle badge={<Badge>Mới</Badge>}>{t}</DrawerTitle>
            <DrawerDescription>{t}</DrawerDescription>
          </DrawerHeader>
          <DrawerBody>{t}</DrawerBody>
          <DrawerFooter>
            <DrawerClose render={<Button hierarchy="secondary" />}>
              Huỷ
            </DrawerClose>
            <Button>{t}</Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    ),
  },
  "drawer-end": {
    render: (t, trigger) => (
      <Drawer side="bottom">
        <DrawerTrigger render={trigger} />
        <DrawerContent data-popup="">
          <DrawerHeader>
            <DrawerTitle>{t}</DrawerTitle>
          </DrawerHeader>
          <DrawerBody>
            <DrawerActionGroup variant="plain" title={t} description={t}>
              <DrawerActionItem description={`${t}, ${t}`}>
                <GearIcon />
                {t}
              </DrawerActionItem>
              <DrawerActionItem
                description={`${t}, ${t}`}
                layout="stacked"
                chevron
              >
                {t}
              </DrawerActionItem>
              <DrawerActionItem selected>{t}</DrawerActionItem>
            </DrawerActionGroup>
          </DrawerBody>
          <DrawerFooter layout="end">
            <DrawerClose render={<Button hierarchy="secondary" />}>
              Quay lại bước trước
            </DrawerClose>
            <Button>{t}</Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    ),
  },
  "action-sheet": {
    render: (t, trigger) => (
      <Drawer side="bottom">
        <DrawerTrigger render={trigger} />
        <DrawerContent data-popup="" type="action-sheet" aria-label="Hành động">
          <DrawerActionGroup title={t} description={t}>
            <DrawerActionItem>{t}</DrawerActionItem>
            <DrawerActionItem tone="danger">
              <TrashIcon />
              {t}
            </DrawerActionItem>
          </DrawerActionGroup>
          <DrawerCancel>{t}</DrawerCancel>
        </DrawerContent>
      </Drawer>
    ),
  },
  popover: {
    render: (t, trigger) => (
      <Popover>
        <PopoverTrigger render={trigger} />
        <PopoverContent data-popup="">
          <PopoverHeader>
            <PopoverTitle>{t}</PopoverTitle>
            <PopoverDescription>{t}</PopoverDescription>
          </PopoverHeader>
          {t}
          <PopoverFooter>
            <PopoverClose render={<Button hierarchy="secondary" size="sm" />}>
              Quay lại
            </PopoverClose>
            <Button size="sm">{t}</Button>
          </PopoverFooter>
        </PopoverContent>
      </Popover>
    ),
  },
  "hover-card": {
    how: "hover",
    render: (t, trigger) => (
      <HoverCard>
        <HoverCardTrigger render={trigger} />
        <HoverCardContent data-popup="">
          <div className="flex gap-lg">
            <Portrait />
            <div className="flex min-w-0 flex-col">
              <p className="text-sm font-semibold">{t}</p>
              <p className="text-sm text-tertiary">{t}</p>
            </div>
          </div>
        </HoverCardContent>
      </HoverCard>
    ),
  },
  tooltip: {
    how: "hover",
    render: (t, trigger) => (
      <Tooltip>
        <TooltipTrigger render={trigger} />
        <TooltipContent data-popup="" arrow>
          {t}
        </TooltipContent>
      </Tooltip>
    ),
  },
  "tooltip-shortcut": {
    how: "hover",
    render: (t, trigger) => (
      <Tooltip>
        <TooltipTrigger render={trigger} />
        <TooltipContent data-popup="" shortcut="⌘K">
          {t}
        </TooltipContent>
      </Tooltip>
    ),
  },
  "tooltip-description": {
    how: "hover",
    render: (t, trigger) => (
      <Tooltip>
        <TooltipTrigger render={trigger} />
        <TooltipContent data-popup="" description={`${t}, ${t}`}>
          {t}
        </TooltipContent>
      </Tooltip>
    ),
  },
  tour: { render: (t, trigger) => <TourCase t={t} trigger={trigger} /> },
  "navigation-menu": {
    render: (t) => (
      <NavigationMenu aria-label="Chính">
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger data-open="navigation-menu">
              navigation-menu
            </NavigationMenuTrigger>
            <NavigationMenuContent data-popup="">
              <ul className="flex flex-col gap-xxs">
                <li>
                  <NavigationMenuLink
                    href="#"
                    icon={<GearIcon />}
                    description={`${t}, ${t}`}
                  >
                    {t}
                  </NavigationMenuLink>
                </li>
                <li>
                  <NavigationMenuLink href="#">{t}</NavigationMenuLink>
                </li>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    ),
  },
}

export default function LongTextPopupsPage() {
  return (
    <div className="flex flex-col gap-4xl p-3xl pb-40">
      <h1 className="text-md font-semibold">Khung nổi có chữ dài</h1>
      {Object.entries(TEXTS).map(([kind, text]) => (
        <section
          key={kind}
          aria-label={kind}
          data-text={kind}
          className="flex flex-col gap-xl"
        >
          <h2 className="text-sm font-semibold wrap-anywhere">{text}</h2>
          <div className="flex flex-wrap items-start gap-md">
            {Object.entries(CASES).map(([name, { how = "click", render }]) => (
              <div key={name} data-case={`${kind}/${name}`} data-how={how}>
                {render(
                  text,
                  <Button hierarchy="secondary" size="sm" data-open={name}>
                    {name}
                  </Button>
                )}
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
