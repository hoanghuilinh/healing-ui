"use client"

import CircleCheckIcon from "@healing-icons/react/fill/circle-check"
import CircleInfoIcon from "@healing-icons/react/fill/circle-info"
import CircleWarningIcon from "@healing-icons/react/fill/circle-warning"
import TriangleWarningIcon from "@healing-icons/react/fill/triangle-warning"

import { Button } from "@/registry/healing/ui/button"
import { Checkbox } from "@/registry/healing/ui/checkbox"
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogFooterLeading,
  DialogHeader,
  DialogTitle,
} from "@/registry/healing/ui/dialog"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { Link } from "@/registry/healing/ui/link"
import { Switch } from "@/registry/healing/ui/switch"

import spec from "../../../../../scripts/review/dialog.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/dialog.json.
// Dialog header, Dialog footer rộng 440 (Dialog md 448 trừ khung kính 4 mỗi bên); header có nút X như Figma showClose.
type V = { kind: string; alignment?: string; type: string; back?: boolean }

const STATUS = {
  error: ["error", <CircleWarningIcon key="i" />],
  warning: ["warning", <TriangleWarningIcon key="i" />],
  success: ["success", <CircleCheckIcon key="i" />],
  information: ["brand", <CircleInfoIcon key="i" />],
} as const

function Header({ v }: { v: V }) {
  const s = STATUS[v.type as keyof typeof STATUS]
  return (
    <div className="relative w-110 bg-primary">
      <DialogHeader
        alignment={v.alignment as "left" | "center" | "inline"}
        icon={s ? <FeaturedIcon color={s[0]} type="soft">{s[1]}</FeaturedIcon> : undefined}
        onBack={v.back ? () => {} : undefined}
      >
        <DialogTitle>Title</DialogTitle>
        <DialogDescription>Description</DialogDescription>
      </DialogHeader>
      <DialogClose className="absolute top-2xl right-2xl" />
    </div>
  )
}

function Footer({ v }: { v: V }) {
  const lead =
    v.type === "checkbox" ? (
      <Checkbox aria-label="Không hỏi lại" />
    ) : v.type === "information" ? (
      <>
        <CircleInfoIcon />
        Helper text
      </>
    ) : v.type === "toggle" ? (
      <Switch size="sm" aria-label="Bật" />
    ) : v.type === "link-button" ? (
      <Link href="#" hierarchy="gray">
        Link
      </Link>
    ) : null
  return (
    <div className="w-110 bg-primary">
      <DialogFooter orientation={v.type === "stretch" ? "vertical" : "horizontal"}>
        {lead ? <DialogFooterLeading>{lead}</DialogFooterLeading> : null}
        <Button hierarchy="secondary">Cancel</Button>
        <Button>Confirm</Button>
      </DialogFooter>
    </div>
  )
}

export default function DialogReview() {
  return (
    <Dialog>
      <div className="flex flex-col items-start gap-xl p-xl">
        {spec.rows.map((r) => (
          <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-start gap-md bg-primary p-xl">
            {(r.variants as V[]).map((v, i) => (v.kind === "header" ? <Header key={i} v={v} /> : <Footer key={i} v={v} />))}
          </div>
        ))}
      </div>
    </Dialog>
  )
}
