import type * as React from "react"
import TrashIcon from "@healing-icons/react/outline/trash"
import UserIcon from "@healing-icons/react/outline/user"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/registry/healing/ui/alert-dialog"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Button } from "@/registry/healing/ui/button"
import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/registry/healing/ui/combobox"
import {
  CommandMenu,
  CommandMenuGroup,
  CommandMenuInput,
  CommandMenuItem,
  CommandMenuList,
} from "@/registry/healing/ui/command-menu"
import {
  Drawer,
  DrawerActionGroup,
  DrawerActionItem,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/registry/healing/ui/drawer"
import {
  Menu,
  MenuAccountItem,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from "@/registry/healing/ui/menu"
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/healing/ui/popover"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/healing/ui/select"

/** Mỗi mục vẽ hai lần liền nhau: bản thường rồi bản khoá. */
const Pair = ({ item }: { item: (disabled: boolean) => React.ReactNode }) => (
  <>
    {item(false)}
    {item(true)}
  </>
)

const Opener = ({ name }: { name: string }) => (
  <MenuTrigger render={<Button hierarchy="secondary" />}>{name}</MenuTrigger>
)

const Actions = ({ variant }: { variant: "card" | "plain" }) => (
  <Drawer>
    <DrawerTrigger render={<Button hierarchy="secondary" />}>
      Drawer {variant}
    </DrawerTrigger>
    <DrawerContent type="sheet">
      <DrawerHeader>
        <DrawerTitle>Thao tác</DrawerTitle>
      </DrawerHeader>
      <DrawerBody>
        <DrawerActionGroup variant={variant}>
          <Pair
            item={(disabled) => (
              <DrawerActionItem description="3 mục" disabled={disabled}>
                <UserIcon />
                Gán người
              </DrawerActionItem>
            )}
          />
          <Pair
            item={(disabled) => (
              <DrawerActionItem tone="danger" disabled={disabled}>
                <TrashIcon />
                Xoá
              </DrawerActionItem>
            )}
          />
          <Pair
            item={(disabled) => (
              <DrawerActionItem chevron disabled={disabled}>
                <UserIcon />
                Chuyển nhóm
              </DrawerActionItem>
            )}
          />
        </DrawerActionGroup>
      </DrawerBody>
    </DrawerContent>
  </Drawer>
)

export const POPUPS: Record<string, React.ReactNode> = {
  "Menu · mobile": (
    <Menu size="mobile">
      <Opener name="Menu mobile" />
      <MenuContent>
        <Pair
          item={(disabled) => (
            <MenuItem disabled={disabled}>
              <UserIcon />
              Chia sẻ
            </MenuItem>
          )}
        />
      </MenuContent>
    </Menu>
  ),
  Menu: (
    <Menu>
      <Opener name="Menu" />
      <MenuContent>
        <Pair
          item={(disabled) => (
            <MenuItem description="Hiện với cả nhóm" disabled={disabled}>
              <UserIcon />
              Chia sẻ
            </MenuItem>
          )}
        />
        <Pair
          item={(disabled) => (
            <MenuItem tone="danger" disabled={disabled}>
              <TrashIcon />
              Xoá
            </MenuItem>
          )}
        />
        <Pair
          item={(disabled) => (
            <MenuCheckboxItem defaultChecked disabled={disabled}>
              Hiện lưới
            </MenuCheckboxItem>
          )}
        />
        <Pair
          item={(disabled) => (
            <MenuSub disabled={disabled}>
              <MenuSubTrigger>Chuyển tới</MenuSubTrigger>
              <MenuSubContent>
                <MenuItem>Lưu trữ</MenuItem>
              </MenuSubContent>
            </MenuSub>
          )}
        />
        <MenuGroup>
          <MenuRadioGroup defaultValue="x">
            <Pair
              item={(disabled) => (
                <MenuRadioItem
                  value={disabled ? "khoá" : "mở"}
                  disabled={disabled}
                >
                  Danh sách
                </MenuRadioItem>
              )}
            />
            <Pair
              item={(disabled) => (
                <MenuAccountItem
                  value={disabled ? "an-khoá" : "an"}
                  avatar={
                    <Avatar>
                      <AvatarFallback>AN</AvatarFallback>
                    </Avatar>
                  }
                  name="An"
                  email="an@example.com"
                  disabled={disabled}
                />
              )}
            />
          </MenuRadioGroup>
        </MenuGroup>
      </MenuContent>
    </Menu>
  ),
  Select: (
    <Select>
      <SelectTrigger aria-label="Thành phố">
        <SelectValue placeholder="Chọn" />
      </SelectTrigger>
      <SelectContent>
        <Pair
          item={(disabled) => (
            <SelectItem value={disabled ? "khoá" : "mở"} disabled={disabled}>
              Hà Nội
            </SelectItem>
          )}
        />
      </SelectContent>
    </Select>
  ),
  Combobox: (
    <Combobox items={["mở", "khoá"]}>
      <ComboboxInput aria-label="Quận" />
      <ComboboxContent>
        <ComboboxList>
          {(value: string) => (
            <ComboboxItem key={value} value={value} disabled={value === "khoá"}>
              Ba Đình
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
  "Combobox · nhiều": (
    <Combobox items={["mở", "khoá"]} multiple>
      <ComboboxInput aria-label="Phường" />
      <ComboboxContent>
        <ComboboxList>
          {(value: string) => (
            <ComboboxItem
              key={value}
              value={value}
              indicator="checkbox"
              disabled={value === "khoá"}
            >
              Ngọc Hà
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
  CommandMenu: (
    <Popover>
      <PopoverTrigger render={<Button hierarchy="secondary" />}>
        Command menu
      </PopoverTrigger>
      <PopoverContent>
        <PopoverTitle className="sr-only">Lệnh</PopoverTitle>
        <CommandMenu>
          <CommandMenuInput aria-label="Tìm lệnh" />
          <CommandMenuList>
            <CommandMenuGroup>
              <Pair
                item={(disabled) => (
                  <CommandMenuItem
                    icon={<UserIcon />}
                    value={disabled ? "khoá" : "mở"}
                    disabled={disabled}
                  >
                    Mời thành viên
                  </CommandMenuItem>
                )}
              />
            </CommandMenuGroup>
          </CommandMenuList>
        </CommandMenu>
      </PopoverContent>
    </Popover>
  ),
  PopoverClose: (
    <Popover>
      <PopoverTrigger render={<Button hierarchy="secondary" />}>
        Popover
      </PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>Ghi chú</PopoverTitle>
        <Pair item={(disabled) => <PopoverClose disabled={disabled} />} />
      </PopoverContent>
    </Popover>
  ),
  AlertDialog: (
    <AlertDialog>
      <AlertDialogTrigger render={<Button hierarchy="secondary" />}>
        Alert dialog
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Xoá dự án?</AlertDialogTitle>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <Pair
            item={(disabled) => (
              <AlertDialogCancel disabled={disabled}>Huỷ</AlertDialogCancel>
            )}
          />
          <Pair
            item={(disabled) => (
              <AlertDialogAction tone="danger" disabled={disabled}>
                Xoá
              </AlertDialogAction>
            )}
          />
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
  "Drawer · card": <Actions variant="card" />,
  "Drawer · plain": <Actions variant="plain" />,
}
