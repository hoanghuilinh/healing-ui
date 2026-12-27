"use client"

import ChevronRightIcon from "@healing-icons/react/outline/chevron-right"

import { IconButton } from "@/registry/healing/ui/icon-button"
import {
  List,
  ListItem,
  ListItemActions,
  ListItemContent,
  ListItemDescription,
  ListItemMedia,
  ListItemTitle,
  ListItemValue,
  type ListSize,
} from "@/registry/healing/ui/list"

import spec from "../../../../../scripts/review/list.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/list.json.
// Figma: dòng rộng 400, icon đầu là ô "placeholder" (ô cờ), trailing chevron-right 20, chữ Title, Description, Value.
// Trạng thái hover, focused, active ép bằng class giống luật :hover, :focus-visible, :active của ListItem.

type V = { lines: string; size: string; selected?: string; state?: string; extra?: string }

// Ô cờ thay icon placeholder của Figma (chỉ trang duyệt): 3/4 ô icon, ô cờ 2 px.
function Placeholder({ size }: { size: number }) {
  const s = (size * 3) / 4
  return (
    <span
      aria-hidden
      className="block shrink-0 opacity-60"
      style={{
        width: s,
        height: s,
        backgroundImage: "repeating-conic-gradient(var(--color-fg-quaternary) 0 25%, transparent 0 50%)",
        backgroundSize: "4px 4px",
        margin: size / 8,
      }}
    />
  )
}

const FORCE: Record<string, string> = {
  hover: "bg-primary-hover",
  focused: "shadow-focus-ring",
  active: "bg-(--color-bg-primary-pressed)",
}

function Row({ v }: { v: V }) {
  const size = v.size as ListSize
  const icon = size === "sm" ? 16 : 20
  return (
    <List size={size} className="w-100 shrink-0">
      <ListItem
        render={<button type="button" />}
        selected={v.selected === "true"}
        disabled={v.state === "disabled"}
        className={FORCE[v.state ?? ""]}
      >
        <ListItemMedia>
          <Placeholder size={icon} />
        </ListItemMedia>
        <ListItemContent>
          <ListItemTitle>Title</ListItemTitle>
          {v.lines === "two" ? <ListItemDescription>Description</ListItemDescription> : null}
        </ListItemContent>
        {v.extra === "value" ? <ListItemValue>Value</ListItemValue> : null}
        {v.extra === "actions" ? (
          <ListItemActions>
            {[0, 1].map((i) => (
              <IconButton
                key={i}
                size={size === "sm" ? "2xs" : "xs"}
                hierarchy="tertiary"
                icon={<Placeholder size={icon} />}
                accessibleLabel={`Hành động ${i + 1}`}
              />
            ))}
          </ListItemActions>
        ) : (
          <ListItemActions>
            <ChevronRightIcon aria-hidden />
          </ListItemActions>
        )}
      </ListItem>
    </List>
  )
}

export default function ListReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-start gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <Row key={i} v={v} />
          ))}
        </div>
      ))}
    </div>
  )
}
