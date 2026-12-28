"use client"

import * as React from "react"
import ChevronExpandYIcon from "@healing-icons/react/outline/chevron-expand-y"

import { ButtonUtility } from "@/registry/healing/ui/button-utility"
import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
} from "@/registry/healing/ui/combobox"
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "@/registry/healing/ui/menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/healing/ui/select"

// Trang thử của tests/hit-area.spec.ts: nút nhỏ ở cuối thẻ, vùng bấm phủ cả thẻ (thẻ là khung tính vị trí của after).

const PLANS = ["Basic", "Business", "Enterprise"]
const WHOLE_CARD = "static after:absolute after:inset-0"

function Row({
  name,
  changes,
  children,
}: {
  name: string
  changes: string[]
  children: React.ReactNode
}) {
  return (
    <div
      data-case={name}
      data-changes={changes.join(" ")}
      className="relative flex w-[480px] items-center justify-between gap-xl rounded-xl p-xl inset-ring inset-ring-(--color-border-secondary)"
    >
      <span className="text-sm font-semibold text-primary">{name}</span>
      <span className="w-40">{children}</span>
    </div>
  )
}

function useChanges() {
  const [changes, setChanges] = React.useState<string[]>([])
  return {
    changes,
    onOpenChange: (open: boolean, details: { reason: string }) =>
      setChanges((list) => [...list, open ? "open" : details.reason]),
  }
}

export default function HitAreaReview() {
  const menu = useChanges()
  const select = useChanges()
  const combobox = useChanges()
  return (
    <div className="flex min-h-screen flex-col gap-4xl p-4xl">
      <h1 className="text-lg font-semibold text-primary">Vùng bấm nới rộng</h1>
      <Row name="menu" changes={menu.changes}>
        <Menu onOpenChange={menu.onOpenChange}>
          <MenuTrigger
            render={
              <ButtonUtility
                size="xs"
                hierarchy="tertiary"
                icon={<ChevronExpandYIcon />}
                accessibleLabel="Plan menu"
                tooltip={false}
                className={WHOLE_CARD}
              />
            }
          />
          <MenuContent>
            {PLANS.map((plan) => (
              <MenuItem key={plan}>{plan}</MenuItem>
            ))}
          </MenuContent>
        </Menu>
      </Row>
      <Row name="select" changes={select.changes}>
        <Select
          defaultValue="Basic"
          items={PLANS.map((plan) => ({ value: plan, label: plan }))}
          onOpenChange={select.onOpenChange}
        >
          <SelectTrigger aria-label="Plan" className={WHOLE_CARD}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {PLANS.map((plan) => (
              <SelectItem key={plan} value={plan}>
                {plan}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Row>
      <Row name="combobox" changes={combobox.changes}>
        {/* Không modal thì không có lớp chặn trang, chỗ nhả luôn nằm trên nút: modal mới là trường hợp khó. */}
        <Combobox
          items={PLANS}
          defaultValue="Basic"
          modal
          onOpenChange={combobox.onOpenChange}
        >
          <ComboboxTrigger aria-label="Plan" className={WHOLE_CARD}>
            <ComboboxValue />
          </ComboboxTrigger>
          <ComboboxContent>
            <ComboboxInput aria-label="Search plans" />
            <ComboboxList>
              {(plan: string) => (
                <ComboboxItem key={plan} value={plan}>
                  {plan}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </Row>
    </div>
  )
}
