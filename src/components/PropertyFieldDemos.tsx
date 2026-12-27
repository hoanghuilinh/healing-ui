"use client"

import * as React from "react"
import CalendarIcon from "@healing-icons/react/outline/calendar"
import CircleCheckIcon from "@healing-icons/react/outline/circle-check"
import FlagIcon from "@healing-icons/react/outline/flag"
import TagIcon from "@healing-icons/react/outline/tag"
import UserIcon from "@healing-icons/react/outline/user"
import PlusIcon from "@healing-icons/react/outline/plus"

import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Badge } from "@/registry/healing/ui/badge"
import { ButtonUtility } from "@/registry/healing/ui/button-utility"
import { Menu, MenuContent, MenuRadioGroup, MenuRadioItem, MenuTrigger } from "@/registry/healing/ui/menu"
import { PropertyField, PropertyFieldInput, PropertyFieldValue } from "@/registry/healing/ui/property-field"
import { Tag } from "@/registry/healing/ui/tag"

const STATUS = {
  todo: { label: "To do", color: "gray" },
  doing: { label: "In progress", color: "blue" },
  done: { label: "Done", color: "success" },
} as const
const PRIORITY = ["Thấp", "Vừa", "Cao"]

/** Thuộc tính một task: status, người làm, hạn, độ ưu tiên, nhãn. */
export function TaskPropertiesDemo() {
  const [status, setStatus] = React.useState<keyof typeof STATUS>("doing")
  const [priority, setPriority] = React.useState("")
  const s = STATUS[status]
  return (
    <section aria-label="Thuộc tính task" className="flex w-full max-w-100 flex-col">
      <PropertyField label="Status" icon={<CircleCheckIcon />}>
        <Menu>
          <MenuTrigger
            render={
              <PropertyFieldValue>
                <Badge type="outline-pill" color={s.color} dot>
                  {s.label}
                </Badge>
              </PropertyFieldValue>
            }
          />
          <MenuContent align="start">
            <MenuRadioGroup value={status} onValueChange={(v) => setStatus(v as keyof typeof STATUS)}>
              {Object.entries(STATUS).map(([k, v]) => (
                <MenuRadioItem key={k} value={k} closeOnClick>
                  {v.label}
                </MenuRadioItem>
              ))}
            </MenuRadioGroup>
          </MenuContent>
        </Menu>
      </PropertyField>
      <PropertyField
        label="Assignee"
        icon={<UserIcon />}
        action={<ButtonUtility size="3xs" hierarchy="tertiary" icon={<PlusIcon />} accessibleLabel="Add assignee" />}
      >
        <PropertyFieldValue>
          <Tag
            avatar={
              <Avatar size="2xs" color="blue">
                <AvatarFallback>HL</AvatarFallback>
              </Avatar>
            }
          >
            Hoàng Linh
          </Tag>
        </PropertyFieldValue>
      </PropertyField>
      <PropertyField label="Due date" icon={<CalendarIcon />}>
        <PropertyFieldInput defaultValue="20/12/2026" />
      </PropertyField>
      <PropertyField label="Priority" icon={<FlagIcon />}>
        <Menu>
          <MenuTrigger render={<PropertyFieldValue type="select">{priority}</PropertyFieldValue>} />
          <MenuContent align="start">
            <MenuRadioGroup value={priority} onValueChange={(v) => setPriority(v as string)}>
              {PRIORITY.map((p) => (
                <MenuRadioItem key={p} value={p} closeOnClick>
                  {p}
                </MenuRadioItem>
              ))}
            </MenuRadioGroup>
          </MenuContent>
        </Menu>
      </PropertyField>
      <PropertyField label="Labels" icon={<TagIcon />}>
        <PropertyFieldValue>
          <Tag>Thiết kế</Tag>
          <Tag>Thanh toán</Tag>
          <Tag>Mobile</Tag>
        </PropertyFieldValue>
      </PropertyField>
    </section>
  )
}
