"use client"

import * as React from "react"
import BellIcon from "@healing-icons/react/outline/bell"
import ChevronDownIcon from "@healing-icons/react/outline/chevron-down"
import CopyIcon from "@healing-icons/react/outline/copy"
import DotsVerticalIcon from "@healing-icons/react/outline/dots-vertical"
import DownloadIcon from "@healing-icons/react/outline/download"
import EnvelopeIcon from "@healing-icons/react/outline/envelope"
import ExitDoorIcon from "@healing-icons/react/outline/exit-door"
import PencilIcon from "@healing-icons/react/outline/pencil"
import ShareRightIcon from "@healing-icons/react/outline/share-right"
import TrashIcon from "@healing-icons/react/outline/trash"
import UserIcon from "@healing-icons/react/outline/user"
import UserSettingsIcon from "@healing-icons/react/outline/user-settings"
import UsersIcon from "@healing-icons/react/outline/users"

import { Avatar, AvatarFallback, AvatarImage } from "@/registry/healing/ui/avatar"
import { Button } from "@/registry/healing/ui/button"
import { IconButton } from "@/registry/healing/ui/icon-button"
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
  type MenuSize,
} from "@/registry/healing/ui/menu"

export function BasicExample() {
  return (
    <div className="flex">
    <Menu>
      <MenuTrigger render={<Button hierarchy="secondary" iconTrailing={<ChevronDownIcon />} />}>Tuỳ chọn</MenuTrigger>
      <MenuContent>
        <MenuItem>
          <PencilIcon />
          Đổi tên
        </MenuItem>
        <MenuItem>
          <CopyIcon />
          Nhân bản
          <MenuShortcut>⌘D</MenuShortcut>
        </MenuItem>
        <MenuItem>
          <DownloadIcon />
          Tải xuống
        </MenuItem>
        <MenuSeparator />
        <MenuItem tone="danger">
          <TrashIcon />
          Xoá
          <MenuShortcut>⌫</MenuShortcut>
        </MenuItem>
      </MenuContent>
    </Menu>
    </div>
  )
}

export function IconTriggerExample() {
  return (
    <div className="flex">
    <Menu>
      <MenuTrigger render={<IconButton hierarchy="tertiary" size="sm" icon={<DotsVerticalIcon />} accessibleLabel="Thêm hành động" />} />
      <MenuContent align="end">
        <MenuItem>
          <PencilIcon />
          Sửa
        </MenuItem>
        <MenuItem>
          <ShareRightIcon className="rtl:-scale-x-100" />
          Chia sẻ
        </MenuItem>
        <MenuSeparator />
        <MenuItem tone="danger">
          <TrashIcon />
          Xoá
        </MenuItem>
      </MenuContent>
    </Menu>
    </div>
  )
}

export function GroupsExample() {
  return (
    <div className="flex">
    <Menu>
      <MenuTrigger render={<Button hierarchy="secondary" iconTrailing={<ChevronDownIcon />} />}>Tài khoản</MenuTrigger>
      <MenuContent>
        <MenuGroup>
          <MenuLabel>Tài khoản của tôi</MenuLabel>
          <MenuItem>
            <UserIcon />
            Hồ sơ
            <MenuShortcut>⇧⌘P</MenuShortcut>
          </MenuItem>
          <MenuItem>
            <UserSettingsIcon />
            Cài đặt
            <MenuShortcut>⌘,</MenuShortcut>
          </MenuItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuGroup>
          <MenuLabel>Nhóm</MenuLabel>
          <MenuItem description="5 thành viên, 2 dự án">
            <UsersIcon />
            Healing Studio
          </MenuItem>
          <MenuItem disabled>
            <UsersIcon />
            Tạo nhóm mới
          </MenuItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuItem>
          <ExitDoorIcon className="rtl:-scale-x-100" />
          Đăng xuất
        </MenuItem>
      </MenuContent>
    </Menu>
    </div>
  )
}

export function CheckboxRadioExample() {
  const [toolbar, setToolbar] = React.useState(true)
  const [status, setStatus] = React.useState(false)
  const [sort, setSort] = React.useState("date")
  return (
    <div className="flex">
    <Menu>
      <MenuTrigger render={<Button hierarchy="secondary" iconTrailing={<ChevronDownIcon />} />}>Hiển thị</MenuTrigger>
      <MenuContent>
        <MenuGroup>
          <MenuLabel>Thanh công cụ</MenuLabel>
          <MenuCheckboxItem checked={toolbar} onCheckedChange={setToolbar}>
            Thanh công cụ
          </MenuCheckboxItem>
          <MenuCheckboxItem checked={status} onCheckedChange={setStatus}>
            Thanh trạng thái
          </MenuCheckboxItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuGroup>
          <MenuLabel>Sắp xếp theo</MenuLabel>
          <MenuRadioGroup value={sort} onValueChange={setSort}>
            <MenuRadioItem value="date">Ngày sửa</MenuRadioItem>
            <MenuRadioItem value="name">Tên</MenuRadioItem>
            <MenuRadioItem value="size">Dung lượng</MenuRadioItem>
          </MenuRadioGroup>
        </MenuGroup>
      </MenuContent>
    </Menu>
    </div>
  )
}

export function SwitchExample() {
  const [push, setPush] = React.useState(true)
  const [email, setEmail] = React.useState(false)
  return (
    <div className="flex">
      <Menu>
        <MenuTrigger render={<Button hierarchy="secondary" iconTrailing={<ChevronDownIcon />} />}>Thông báo</MenuTrigger>
        <MenuContent>
          <MenuCheckboxItem indicator="switch" checked={push} onCheckedChange={setPush}>
            <BellIcon />
            Thông báo đẩy
          </MenuCheckboxItem>
          <MenuCheckboxItem indicator="switch" checked={email} onCheckedChange={setEmail} description="Gửi lúc 8:00 mỗi sáng">
            <EnvelopeIcon />
            Email tổng hợp
          </MenuCheckboxItem>
          <MenuSeparator />
          <MenuItem>Mọi thiết lập</MenuItem>
        </MenuContent>
      </Menu>
    </div>
  )
}

export function SubmenuExample() {
  return (
    <div className="flex">
    <Menu>
      <MenuTrigger render={<Button hierarchy="secondary" iconTrailing={<ChevronDownIcon />} />}>Tệp</MenuTrigger>
      <MenuContent>
        <MenuItem>
          Mở
          <MenuShortcut>⌘O</MenuShortcut>
        </MenuItem>
        <MenuSub>
          <MenuSubTrigger>
            <ShareRightIcon className="rtl:-scale-x-100" />
            Chia sẻ
          </MenuSubTrigger>
          <MenuSubContent>
            <MenuItem>Sao chép link</MenuItem>
            <MenuItem>Gửi email</MenuItem>
            <MenuItem>Nhúng vào trang</MenuItem>
          </MenuSubContent>
        </MenuSub>
        <MenuItem>
          Lưu
          <MenuShortcut>⌘S</MenuShortcut>
        </MenuItem>
      </MenuContent>
    </Menu>
    </div>
  )
}

export function SizesExample() {
  return (
    <div className="flex flex-wrap gap-xl">
      {(["sm", "md", "mobile"] as MenuSize[]).map((size) => (
        <Menu key={size} size={size}>
          <MenuTrigger render={<Button hierarchy="secondary" iconTrailing={<ChevronDownIcon />} />}>{`size ${size}`}</MenuTrigger>
          <MenuContent>
            <MenuItem>
              <PencilIcon />
              Đổi tên
            </MenuItem>
            <MenuItem>
              <CopyIcon />
              Nhân bản
            </MenuItem>
            <MenuItem>
              <DownloadIcon />
              Tải xuống
            </MenuItem>
          </MenuContent>
        </Menu>
      ))}
    </div>
  )
}

export function HeaderExample() {
  return (
    <div className="flex flex-wrap gap-xl">
      <Menu>
        <MenuTrigger render={<Button hierarchy="secondary" iconTrailing={<ChevronDownIcon />} />}>Có avatar</MenuTrigger>
        <MenuContent className="w-60">
          <MenuHeader
            avatar={
              <Avatar size="lg">
                <AvatarImage src="/examples/avatar-1.svg" alt="" />
                <AvatarFallback>HL</AvatarFallback>
              </Avatar>
            }
            title="Hoàng Linh"
            description="linh@healing.studio"
          />
          <MenuItem>
            <UserIcon />
            Hồ sơ
          </MenuItem>
          <MenuItem>
            <UserSettingsIcon />
            Cài đặt
          </MenuItem>
          <MenuSeparator />
          <MenuItem>
            <ExitDoorIcon className="rtl:-scale-x-100" />
            Đăng xuất
          </MenuItem>
        </MenuContent>
      </Menu>
      <Menu>
        <MenuTrigger render={<Button hierarchy="secondary" iconTrailing={<ChevronDownIcon />} />}>Không avatar</MenuTrigger>
        <MenuContent className="w-60">
          <MenuHeader title="Healing Studio" description="5 thành viên" />
          <MenuItem>
            <UsersIcon />
            Thành viên
          </MenuItem>
          <MenuItem>
            <UserSettingsIcon />
            Cài đặt nhóm
          </MenuItem>
        </MenuContent>
      </Menu>
    </div>
  )
}

const ACCOUNTS = [
  { id: "linh", name: "Hoàng Linh", email: "linh@healing.studio", img: "/examples/avatar-1.svg", initials: "HL" },
  { id: "studio", name: "Healing Studio", email: "team@healing.studio", img: "/examples/avatar-2.svg", initials: "HS" },
]

export function AccountExample() {
  const [account, setAccount] = React.useState("linh")
  return (
    <div className="flex">
      <Menu>
        <MenuTrigger render={<Button hierarchy="secondary" iconTrailing={<ChevronDownIcon />} />}>Đổi tài khoản</MenuTrigger>
        <MenuContent className="w-62">
          <MenuRadioGroup value={account} onValueChange={setAccount}>
            {ACCOUNTS.map((a) => (
              <MenuAccountItem
                key={a.id}
                value={a.id}
                avatar={
                  <Avatar size="lg" shape="rounded">
                    <AvatarImage src={a.img} alt="" />
                    <AvatarFallback>{a.initials}</AvatarFallback>
                  </Avatar>
                }
                name={a.name}
                email={a.email}
              />
            ))}
          </MenuRadioGroup>
          <MenuSeparator />
          <MenuItem>
            <ExitDoorIcon className="rtl:-scale-x-100" />
            Đăng xuất
          </MenuItem>
        </MenuContent>
      </Menu>
    </div>
  )
}
