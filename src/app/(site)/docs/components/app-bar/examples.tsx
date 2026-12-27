"use client"

import * as React from "react"

import { AppBar } from "@/registry/healing/ui/app-bar"
import { Button } from "@/registry/healing/ui/button"
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerTitle,
  DrawerTrigger,
} from "@/registry/healing/ui/drawer"
import { Field, FieldLabel } from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"
import { SearchBar } from "@/registry/healing/ui/search-bar"
import { Textarea } from "@/registry/healing/ui/textarea"

const PLACES = [
  ["Thư viện Khoa học", "Quận 1"],
  ["Nhà văn hoá Thanh niên", "Quận 1"],
  ["Sân vận động Phú Thọ", "Quận 11"],
  ["Bảo tàng Mỹ thuật", "Quận 1"],
] as const

/** App bar ở đầu thẻ modal: tiêu đề của thanh là DrawerTitle nên cũng là tên của hộp thoại. */
export function AppBarModalDemo() {
  const [query, setQuery] = React.useState("")
  const found = PLACES.filter(([name]) =>
    name.toLowerCase().includes(query.trim().toLowerCase())
  )
  return (
    <div className="flex flex-wrap gap-md">
      <Drawer side="bottom">
        <DrawerTrigger render={<Button hierarchy="secondary" />}>
          Sự kiện mới
        </DrawerTrigger>
        <DrawerContent
          type="sheet"
          detent="large"
          grabber={false}
          showCloseButton={false}
        >
          <AppBar
            modal
            divider
            title="Sự kiện mới"
            titleAs={DrawerTitle}
            leading={
              <DrawerClose render={<Button size="lg" hierarchy="tertiary" />}>
                Huỷ
              </DrawerClose>
            }
            trailing={
              <DrawerClose render={<Button size="lg" />}>Thêm</DrawerClose>
            }
          />
          <DrawerBody className="flex flex-col gap-3xl py-3xl">
            <Field>
              <FieldLabel>Tên sự kiện</FieldLabel>
              <Input defaultValue="Họp nhóm thiết kế" />
            </Field>
            <Field>
              <FieldLabel>Ghi chú</FieldLabel>
              <Textarea placeholder="Nội dung cần chuẩn bị" />
            </Field>
          </DrawerBody>
        </DrawerContent>
      </Drawer>

      <Drawer side="bottom" onOpenChange={(open) => open && setQuery("")}>
        <DrawerTrigger render={<Button hierarchy="secondary" />}>
          Chọn địa điểm
        </DrawerTrigger>
        <DrawerContent
          type="sheet"
          detent="large"
          grabber={false}
          showCloseButton={false}
        >
          <AppBar
            modal
            divider
            variant="large-title"
            title="Địa điểm"
            titleAs={DrawerTitle}
            subtitle={`${found.length} nơi gần bạn`}
            trailing={
              <DrawerClose render={<Button size="lg" hierarchy="tertiary" />}>
                Xong
              </DrawerClose>
            }
            accessory={
              <SearchBar
                value={query}
                onValueChange={setQuery}
                placeholder="Tìm địa điểm"
              />
            }
          />
          <DrawerBody className="py-xl">
            <ul className="divide-y divide-secondary">
              {found.map(([name, area]) => (
                <li key={name} className="py-xl">
                  <p className="font-medium text-primary">{name}</p>
                  <p className="text-tertiary">{area}</p>
                </li>
              ))}
            </ul>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </div>
  )
}
