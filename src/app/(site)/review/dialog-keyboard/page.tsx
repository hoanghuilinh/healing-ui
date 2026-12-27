"use client"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/registry/healing/ui/alert-dialog"
import { Button } from "@/registry/healing/ui/button"
import { ColorPickerModal } from "@/registry/healing/ui/color-picker-modal"
import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/registry/healing/ui/combobox"
import {
  CommandMenu,
  CommandMenuDialog,
  CommandMenuFooter,
  CommandMenuInput,
  CommandMenuItem,
  CommandMenuList,
} from "@/registry/healing/ui/command-menu"
import { DatePicker } from "@/registry/healing/ui/date-picker"
import {
  Dialog,
  DialogAside,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/healing/ui/dialog"
import { Field, FieldLabel } from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"

// Trang thử của tests/dialog-keyboard.spec.ts: hộp thoại có ô nhập, mọi kiểu khung, để thử bàn phím ảo của điện thoại.

const FIELDS = [
  "Full name",
  "Company",
  "Street",
  "Apartment",
  "City",
  "Region",
  "Postal code",
  "Country",
  "Phone",
]
const CITIES = ["Hanoi", "Hue", "Da Nang", "Can Tho"]
const COMMANDS = Array.from({ length: 24 }, (_, i) => ({
  label: `Command ${i + 1}`,
}))

function Fields({ names, focused }: { names: string[]; focused?: string }) {
  return (
    <div className="flex flex-col gap-2xl">
      {names.map((name) => (
        <Field key={name}>
          <FieldLabel>{name}</FieldLabel>
          <Input autoFocus={name === focused} />
        </Field>
      ))}
    </div>
  )
}

function FormDialog({
  label,
  names = FIELDS,
  focused,
  aside = false,
  plain = false,
}: {
  label: string
  names?: string[]
  /** Ô nhận focus ngay khi mở (autoFocus). */
  focused?: string
  /** Có cột phụ: trên điện thoại cột nằm trên nội dung. */
  aside?: boolean
  /** Nội dung đặt thẳng, không có DialogBody. */
  plain?: boolean
}) {
  return (
    <Dialog>
      <DialogTrigger render={<Button hierarchy="secondary" />}>
        {label}
      </DialogTrigger>
      <DialogContent
        size={aside ? "lg" : "md"}
        aside={
          aside ? (
            <DialogAside>
              <p>Step 2 of 3</p>
              <p className="text-tertiary">
                We use this address for invoices and for shipping. You can
                change it later in the settings of your workspace.
              </p>
            </DialogAside>
          ) : undefined
        }
      >
        <DialogHeader>
          <DialogTitle>{label}</DialogTitle>
          <DialogDescription>Fill in the details below.</DialogDescription>
        </DialogHeader>
        {plain ? (
          <div className="p-3xl">
            <Fields names={names} focused={focused} />
          </div>
        ) : (
          <DialogBody>
            <Fields names={names} focused={focused} />
          </DialogBody>
        )}
        <DialogFooter>
          <DialogClose render={<Button hierarchy="secondary" />}>
            Cancel
          </DialogClose>
          <Button>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default function DialogKeyboardPage() {
  return (
    <div className="flex min-h-[200vh] flex-col items-start gap-md p-xl">
      <FormDialog label="Form" />
      <FormDialog label="Short" names={["Coupon"]} />
      <FormDialog label="Plain" plain />
      <FormDialog label="Aside" aside />
      <FormDialog label="Autofocus" focused="Phone" />

      <AlertDialog>
        <AlertDialogTrigger render={<Button hierarchy="secondary" />}>
          Delete workspace
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader type="error">
            <AlertDialogTitle>Delete workspace</AlertDialogTitle>
            <AlertDialogDescription>
              Type the name of the workspace to delete it with all its files.
            </AlertDialogDescription>
            <Input aria-label="Name" className="mt-xl" />
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction tone="danger">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <CommandMenuDialog
        label="Commands"
        trigger={<Button hierarchy="secondary">Commands</Button>}
      >
        <CommandMenu items={COMMANDS}>
          <CommandMenuInput aria-label="Search" placeholder="Search…" />
          <CommandMenuList>
            {(command: (typeof COMMANDS)[number]) => (
              <CommandMenuItem key={command.label} value={command}>
                {command.label}
              </CommandMenuItem>
            )}
          </CommandMenuList>
          <CommandMenuFooter>Enter to run</CommandMenuFooter>
        </CommandMenu>
      </CommandMenuDialog>

      <DatePicker
        presentation="modal"
        aria-label="Due date"
        defaultValue={new Date(2026, 9, 9)}
      />

      <ColorPickerModal
        title="Accent color"
        trigger={<Button hierarchy="secondary">Accent color</Button>}
      />

      <Dialog>
        <DialogTrigger render={<Button hierarchy="secondary" />}>
          Trip
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Trip</DialogTitle>
          </DialogHeader>
          <DialogBody>
            <Field>
              <FieldLabel>City</FieldLabel>
              <Combobox items={CITIES}>
                <ComboboxInput />
                <ComboboxContent>
                  <ComboboxList>
                    {(city: string) => (
                      <ComboboxItem key={city} value={city}>
                        {city}
                      </ComboboxItem>
                    )}
                  </ComboboxList>
                </ComboboxContent>
              </Combobox>
            </Field>
          </DialogBody>
        </DialogContent>
      </Dialog>
    </div>
  )
}
