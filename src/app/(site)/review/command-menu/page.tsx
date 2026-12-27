"use client"

import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"
import BoltSpeedIcon from "@healing-icons/react/outline/bolt-speed"
import CircleQuestionIcon from "@healing-icons/react/outline/circle-question"
import FilePlusIcon from "@healing-icons/react/outline/file-plus"
import FolderIcon from "@healing-icons/react/outline/folder"
import FolderPlusIcon from "@healing-icons/react/outline/folder-plus"
import Layers2Icon from "@healing-icons/react/outline/layers-2"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"
import PlusIcon from "@healing-icons/react/outline/plus"
import UserIcon from "@healing-icons/react/outline/user"
import UserPlusIcon from "@healing-icons/react/outline/user-plus"
import UsersIcon from "@healing-icons/react/outline/users"

import { Button } from "@/registry/healing/ui/button"
import {
  CommandMenu,
  CommandMenuCollection,
  CommandMenuEmpty,
  CommandMenuGroup,
  CommandMenuInput,
  CommandMenuItem,
  CommandMenuList,
} from "@/registry/healing/ui/command-menu"
import {
  EmptyState,
  EmptyStateContent,
  EmptyStateDescription,
  EmptyStateHeader,
  EmptyStateMedia,
  EmptyStateTitle,
} from "@/registry/healing/ui/empty-state"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { Kbd, KbdGroup } from "@/registry/healing/ui/kbd"

import spec from "../../../../../scripts/review/command-menu.json"

// Ba hàng như ba type của Figma (khung Command bar 640, đổ bóng xl). Hàng có đệm trái phải 20, dưới 40 để
// chứa bóng như ảnh Figma (bóng xl: lệch 20, nhoè 24, co 4). Chữ, icon, phím tắt chép đúng Figma.
type Cmd = { value: string; label: string; icon: React.ReactNode; keys?: string[] }
const GROUPS: { label: string; items: Cmd[] }[] = [
  {
    label: "a",
    items: [
      { value: "1", label: "Create new project", icon: <FolderIcon /> },
      { value: "2", label: "Invite member", icon: <FilePlusIcon />, keys: ["⌘N"] },
      { value: "3", label: "Go to Settings", icon: <UserPlusIcon />, keys: ["⌘I"] },
    ],
  },
  {
    label: "b",
    items: [
      { value: "4", label: "Profile", icon: <UserIcon />, keys: ["⌘K", "P"] },
      { value: "5", label: "Notifications", icon: <UsersIcon />, keys: ["⌘K", "T"] },
      { value: "6", label: "Billing", icon: <UserPlusIcon />, keys: ["⌘I"] },
      { value: "7", label: "Keyboard shortcuts", icon: <FolderPlusIcon />, keys: ["⌘N"] },
      { value: "8", label: "Profile", icon: <CircleQuestionIcon />, keys: ["⌘H"] },
      { value: "9", label: "Notifications", icon: <Layers2Icon />, keys: ["⌘C"] },
      { value: "10", label: "Billing", icon: <BoltSpeedIcon />, keys: ["⌘?"] },
    ],
  },
]

function Keys({ keys }: { keys: string[] }) {
  if (keys.length === 1) return <Kbd size="md">{keys[0]}</Kbd>
  return (
    <KbdGroup size="md">
      <Kbd size="md">{keys[0]}</Kbd>
      <ArrowRightIcon />
      <Kbd size="md">{keys[1]}</Kbd>
    </KbdGroup>
  )
}

function Row({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <div id={id} data-review-row className="inline-flex w-fit bg-primary px-[20px] pb-[40px]">
      <div className="w-160 rounded-xl shadow-xl">{children}</div>
    </div>
  )
}

export default function CommandMenuReview() {
  const ids = spec.rows.map((r) => r.id)
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      <Row id={ids[0]}>
        <CommandMenu items={GROUPS}>
          <CommandMenuInput aria-label="Search" placeholder="Search" shortcut={<Kbd size="md">⌘/</Kbd>} />
          <CommandMenuList>
            {(g: (typeof GROUPS)[number]) => (
              <CommandMenuGroup key={g.label} items={g.items}>
                <CommandMenuCollection>
                  {(c: Cmd) => (
                    <CommandMenuItem key={c.value} value={c} icon={c.icon} shortcut={c.keys && <Keys keys={c.keys} />}>
                      {c.label}
                    </CommandMenuItem>
                  )}
                </CommandMenuCollection>
              </CommandMenuGroup>
            )}
          </CommandMenuList>
        </CommandMenu>
      </Row>
      <Row id={ids[1]}>
        <CommandMenu items={[] as Cmd[]}>
          <CommandMenuInput aria-label="Search" placeholder="Search" shortcut={<Kbd size="md">⌘/</Kbd>} />
        </CommandMenu>
      </Row>
      <Row id={ids[2]}>
        <CommandMenu items={[] as Cmd[]} defaultValue="Value">
          <CommandMenuInput aria-label="Search" placeholder="Search" shortcut={<Kbd size="md">⌘/</Kbd>} />
          <CommandMenuEmpty className="text-start">
            <EmptyState>
              <EmptyStateHeader>
                <EmptyStateMedia>
                  <FeaturedIcon size="lg" color="gray" type="modern">
                    <MagnifierIcon />
                  </FeaturedIcon>
                </EmptyStateMedia>
                <EmptyStateTitle>Title</EmptyStateTitle>
                <EmptyStateDescription>
                  Description text goes here. It can wrap to a second line when needed.
                </EmptyStateDescription>
              </EmptyStateHeader>
              <EmptyStateContent>
                <Button size="sm" hierarchy="secondary">
                  Button
                </Button>
                <Button size="sm" iconLeading={<PlusIcon />}>
                  Button
                </Button>
              </EmptyStateContent>
            </EmptyState>
          </CommandMenuEmpty>
        </CommandMenu>
      </Row>
    </div>
  )
}
