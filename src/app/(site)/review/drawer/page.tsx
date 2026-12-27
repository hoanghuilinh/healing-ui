"use client"

import CircleInfoIcon from "@healing-icons/react/fill/circle-info"

import { Badge } from "@/registry/healing/ui/badge"
import { Button } from "@/registry/healing/ui/button"
import { Checkbox } from "@/registry/healing/ui/checkbox"
import {
  DrawerBody,
  DrawerDescription,
  DrawerFooter,
  DrawerFooterLeading,
  DrawerHeader,
  DrawerHeaderIcon,
  DrawerPanel,
  DrawerTitle,
} from "@/registry/healing/ui/drawer"
import { Link } from "@/registry/healing/ui/link"
import { Switch } from "@/registry/healing/ui/switch"

import spec from "../../../../../scripts/review/drawer.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/drawer.json.
// Header, footer rộng 400 như Figma; DrawerPanel cho phần con dùng được ngoài Drawer (h2, p thường).
// Figma icon là "placeholder" (ô cờ): trang duyệt vẽ ô cờ bằng CSS.

type V = { type: string; desc?: string; extras?: string; size?: string }
const noop = () => {}

function Placeholder() {
  return (
    <svg aria-hidden viewBox="0 0 24 24">
      <defs>
        <pattern id="hui-checker" width="3" height="3" patternUnits="userSpaceOnUse">
          <rect width="1.5" height="1.5" fill="currentColor" />
          <rect x="1.5" y="1.5" width="1.5" height="1.5" fill="currentColor" />
        </pattern>
      </defs>
      <rect x="3" y="3" width="18" height="18" fill="url(#hui-checker)" />
    </svg>
  )
}

function Header({ v }: { v: V }) {
  const desc = v.desc === "true"
  const extras = v.extras === "true"
  const icon = v.type === "left-icon" ? desc ? <DrawerHeaderIcon><Placeholder /></DrawerHeaderIcon> : <Placeholder /> : undefined
  return (
    <DrawerPanel className="h-auto w-100 shrink-0 border-0" onClose={noop}>
      <DrawerHeader
        icon={icon}
        onBack={extras ? noop : undefined}
        actions={extras ? <Link hierarchy="gray" href="#">Link</Link> : undefined}
      >
        <DrawerTitle badge={extras ? <Badge size="sm">10</Badge> : undefined}>Title</DrawerTitle>
        {desc ? <DrawerDescription>Description</DrawerDescription> : null}
      </DrawerHeader>
    </DrawerPanel>
  )
}

function Dots() {
  return (
    <span className="flex items-center gap-xl" aria-label="Bước 1 trên 5" role="img">
      <span className="h-1.5 w-3 rounded-full bg-brand-solid" />
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className="size-1.5 rounded-full bg-quaternary" />
      ))}
    </span>
  )
}

function Footer({ v }: { v: V }) {
  const t = v.type
  const lead =
    t === "checkbox" ? <Checkbox aria-label="Không hỏi lại" /> :
    t === "toggle" ? <Switch aria-label="Bật" /> :
    t === "stepper" ? <Dots /> :
    t === "link-button" ? <Link hierarchy="gray" href="#">Link</Link> :
    t === "information" ? <><CircleInfoIcon />Helper text</> : null
  return (
    <div className="w-100 shrink-0 bg-primary">
      <DrawerFooter layout={t === "stretch" ? "stretch" : "end"}>
        {lead ? <DrawerFooterLeading>{lead}</DrawerFooterLeading> : null}
        <Button hierarchy="secondary">Cancel</Button>
        <Button>Confirm</Button>
      </DrawerFooter>
    </div>
  )
}

function Shell() {
  return (
    <DrawerPanel size="md" className="h-[960px]" onClose={noop}>
      <DrawerHeader>
        <DrawerTitle>Title</DrawerTitle>
        <DrawerDescription>Description</DrawerDescription>
      </DrawerHeader>
      <DrawerBody />
      <DrawerFooter layout="end">
        <Button hierarchy="secondary">Cancel</Button>
        <Button>Confirm</Button>
      </DrawerFooter>
    </DrawerPanel>
  )
}

export default function DrawerReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-start gap-md bg-primary p-xl">
          {r.variants.map((v, i) =>
            r.id === "footer" ? <Footer key={i} v={v} /> : r.id === "shell" ? <Shell key={i} /> : <Header key={i} v={v} />
          )}
        </div>
      ))}
    </div>
  )
}
