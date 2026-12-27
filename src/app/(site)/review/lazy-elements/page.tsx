"use client"

import * as React from "react"
import ChevronRightIcon from "@healing-icons/react/outline/chevron-right"
import GlobeIcon from "@healing-icons/react/outline/globe"
import HouseIcon from "@healing-icons/react/outline/house"
import PencilIcon from "@healing-icons/react/outline/pencil"
import PinTackIcon from "@healing-icons/react/outline/pin-tack"
import TrashIcon from "@healing-icons/react/outline/trash"
import UsersIcon from "@healing-icons/react/outline/users"

import { Attachment, Attachments } from "@/registry/healing/ui/attachment"
import { Bubble, BubbleGroup } from "@/registry/healing/ui/bubble"
import { Button } from "@/registry/healing/ui/button"
import { Checkbox } from "@/registry/healing/ui/checkbox"
import { CheckboxGroup } from "@/registry/healing/ui/checkbox-group"
import { ChoiceCard } from "@/registry/healing/ui/choice-card"
import {
  Combobox,
  ComboboxChips,
  ComboboxInput,
} from "@/registry/healing/ui/combobox"
import { Fab } from "@/registry/healing/ui/fab"
import { IconButton } from "@/registry/healing/ui/icon-button"
import { Kbd, KbdGroup } from "@/registry/healing/ui/kbd"
import {
  List,
  ListItem,
  ListItemContent,
  ListItemMedia,
  ListItemTitle,
  ListSwipeAction,
} from "@/registry/healing/ui/list"
import { RadioGroup, RadioGroupItem } from "@/registry/healing/ui/radio-group"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/registry/healing/ui/resizable"
import {
  Sidebar,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRailButton,
} from "@/registry/healing/ui/sidebar"
import { SocialButton } from "@/registry/healing/ui/social-button"
import { Step, Steps } from "@/registry/healing/ui/steps"
import { Switch } from "@/registry/healing/ui/switch"
import { Tabs, TabsList, TabsTrigger } from "@/registry/healing/ui/tabs"
import { Tag, TagGroup } from "@/registry/healing/ui/tag"
import { TreeView, TreeViewItem } from "@/registry/healing/ui/tree-view"

// Trang thử của tests/lazy-elements.spec.ts. Phần tử do Server Component tạo ra có lúc tới component client trong vỏ "lazy": React
// tự quyết theo cỡ gói dữ liệu. Mỗi ca vẽ hai lần, lần sau mọi phần tử (con, và phần tử đặt trong prop) đều nằm trong vỏ.

/** Đúng hình dạng React trao cho component client: một mảnh dữ liệu đã tải xong. */
const lazy = (element: React.ReactElement) =>
  ({
    $$typeof: Symbol.for("react.lazy"),
    _payload: { status: "fulfilled", value: element },
    _init: (chunk: { value: React.ReactNode }) => chunk.value,
  }) as unknown as React.ReactElement

function wrap(node: unknown): unknown {
  if (Array.isArray(node)) return node.map(wrap)
  if (!React.isValidElement<Record<string, unknown>>(node)) return node
  const props = Object.fromEntries(
    Object.entries(node.props).map(([name, value]) => [name, wrap(value)])
  )
  // Nhiều con thì đưa từng con: đưa cả mảng thì React đòi key.
  const inside = Array.isArray(props.children) ? props.children : []
  return lazy(React.cloneElement(node, props, ...inside))
}

const CASES: Record<string, React.ReactElement> = {
  "button link": <Button render={<a href="#docs" />}>Read the docs</Button>,
  "icon button link": (
    <IconButton
      icon={<PencilIcon />}
      accessibleLabel="Edit"
      render={<a href="#edit" />}
    />
  ),
  "social button link": (
    <SocialButton social="google" render={<a href="#google" />} />
  ),
  // Link thì tên là tên tệp, nút thì là "Open" kèm tên tệp.
  attachment: (
    <Attachments>
      <Attachment name="contract.pdf" render={<a href="#contract" />} />
      <Attachment name="notes.txt" render={<button type="button" />} />
      <Attachment
        type="image"
        name="Photo"
        src="/examples/sample-video-poster.jpg"
        render={<a href="#photo" />}
      />
    </Attachments>
  ),
  "fab link": (
    <Fab icon={<PencilIcon />} render={<a href="#write" />}>
      Write
    </Fab>
  ),
  // Icon tự vẽ, chưa có sẵn aria-hidden như icon của @healing-icons/react.
  fab: (
    <Fab
      icon={
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M12 5v14M5 12h14" />
        </svg>
      }
      aria-label="Write"
    />
  ),
  "choice card md": (
    <ChoiceCard control={<Switch />} title="Alerts" description="Every day." />
  ),
  "choice card sm": (
    <CheckboxGroup size="sm">
      <ChoiceCard
        size="sm"
        control={<Checkbox value="email" />}
        title="Email"
        icon={<GlobeIcon />}
      />
    </CheckboxGroup>
  ),
  "choice card stacked": (
    <RadioGroup defaultValue="pro">
      <ChoiceCard
        layout="stacked"
        control={<RadioGroupItem value="pro" />}
        title="Pro"
        description="For teams."
      />
    </RadioGroup>
  ),
  "sidebar menu": (
    <SidebarProvider className="min-h-0">
      <SidebarMenu className="w-60">
        <SidebarMenuItem>
          <SidebarMenuButton isActive render={<a href="#home" />}>
            <HouseIcon />
            <span>Home</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarRailButton
            isActive
            icon={<UsersIcon />}
            render={<a href="#team" />}
          >
            Team
          </SidebarRailButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarProvider>
  ),
  "sidebar collapsed": (
    <SidebarProvider defaultOpen={false} className="min-h-0">
      <Sidebar aria-label="Rail">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton render={<a href="#home" />}>
              <HouseIcon />
              <span>Home</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </Sidebar>
    </SidebarProvider>
  ),
  "combobox shortcut": (
    <Combobox items={["Lan", "Minh"]}>
      <ComboboxInput
        placeholder="Find"
        shortcut={
          <KbdGroup>
            <Kbd>G</Kbd>
            <Kbd>P</Kbd>
          </KbdGroup>
        }
      />
    </Combobox>
  ),
  "combobox chips shortcut": (
    <Combobox multiple items={["Lan", "Minh"]}>
      <ComboboxChips shortcut={<Kbd>F</Kbd>}>
        <span>Lan</span>
      </ComboboxChips>
    </Combobox>
  ),
  steps: (
    <Steps current={1} aria-label="Sign up">
      <Step title="Your details" description="Name and email" />
      <Step title="Company" description="A few lines" />
      <Step title="Invite" description="Work together" />
    </Steps>
  ),
  "bubble group": (
    <BubbleGroup name="Lan">
      <Bubble>Hello</Bubble>
      <Bubble>Is the page ready?</Bubble>
      <Bubble time="09:41">Send me the link</Bubble>
    </BubbleGroup>
  ),
  "tag group": (
    <TagGroup aria-label="Skills">
      <Tag>Figma</Tag>
      <Tag count={12}>Research</Tag>
    </TagGroup>
  ),
  kbd: (
    <KbdGroup>
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
    </KbdGroup>
  ),
  list: (
    <List>
      <ListItem
        render={<a href="#language" />}
        leadingActions={
          <>
            <ListSwipeAction tone="brand" icon={<PinTackIcon />} label="Pin" />
            <ListSwipeAction icon={<PencilIcon />} label="Edit" />
          </>
        }
        trailingActions={
          <ListSwipeAction tone="danger" icon={<TrashIcon />} label="Delete" />
        }
      >
        <ListItemMedia>
          <GlobeIcon />
        </ListItemMedia>
        <ListItemContent>
          <ListItemTitle>Language</ListItemTitle>
        </ListItemContent>
      </ListItem>
    </List>
  ),
  tabs: (
    <Tabs defaultValue="one">
      <TabsList aria-label="Views">
        <TabsTrigger value="one">
          <GlobeIcon />
          Public
        </TabsTrigger>
        <TabsTrigger value="two">
          Private
          <ChevronRightIcon />
        </TabsTrigger>
      </TabsList>
    </Tabs>
  ),
  "tree view": (
    <TreeView aria-label="Files" defaultExpanded={["src"]}>
      <TreeViewItem value="src" label="src" icon={<GlobeIcon />}>
        <TreeViewItem value="app" label="app.tsx" />
        <TreeViewItem value="utils" label="utils.ts" />
      </TreeViewItem>
      <TreeViewItem value="readme" label="README.md" />
    </TreeView>
  ),
  resizable: (
    <ResizablePanelGroup direction="horizontal" className="h-20">
      <ResizablePanel defaultSize={35} minSize={20}>
        List
      </ResizablePanel>
      <ResizableHandle aria-label="Resize the list" />
      <ResizablePanel>Details</ResizablePanel>
    </ResizablePanelGroup>
  ),
}

export default function Page() {
  return (
    <div className="flex flex-col gap-4xl p-4xl">
      {Object.entries(CASES).map(([name, node]) => (
        <section key={name} aria-label={name} className="flex gap-4xl">
          <div data-kind="plain" className="w-100">
            {node}
          </div>
          <div data-kind="lazy" className="w-100">
            {wrap(node) as React.ReactNode}
          </div>
        </section>
      ))}
    </div>
  )
}
