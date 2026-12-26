"use client"

import * as React from "react"

import { Button } from "@/registry/healing/ui/button"
import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/registry/healing/ui/combobox"
import { DateInput } from "@/registry/healing/ui/date-input"
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  type DrawerContentProps,
  type DrawerProps,
  type DrawerSide,
} from "@/registry/healing/ui/drawer"
import { Field, FieldLabel } from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"
import { InputOTP } from "@/registry/healing/ui/input-otp"
import { NumberInput } from "@/registry/healing/ui/number-input"
import {
  PromptInput,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@/registry/healing/ui/prompt-input"
import { Textarea } from "@/registry/healing/ui/textarea"

// Trang thử của tests/drawer-keyboard.spec.ts: ngăn kéo có ô nhập ở mọi cạnh, mọi kiểu, để thử bàn phím ảo của điện thoại.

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

function FormDrawer({
  label,
  side,
  fields = FIELDS,
  snapPoints,
  ...content
}: { label: string; side?: DrawerSide; fields?: string[] } & Pick<
  DrawerProps,
  "snapPoints"
> &
  Pick<DrawerContentProps, "type" | "detent">) {
  return (
    <Drawer side={side} snapPoints={snapPoints}>
      <DrawerTrigger render={<Button hierarchy="secondary" />}>
        {label}
      </DrawerTrigger>
      <DrawerContent {...content}>
        <DrawerHeader>
          <DrawerTitle>{label}</DrawerTitle>
        </DrawerHeader>
        <DrawerBody>
          {fields.map((name) => (
            <Field key={name}>
              <FieldLabel>{name}</FieldLabel>
              <Input />
            </Field>
          ))}
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose render={<Button size="lg" hierarchy="secondary" />}>
            Cancel
          </DrawerClose>
          <Button size="lg">Save</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

export default function DrawerKeyboardPage() {
  const [sent, setSent] = React.useState("")
  return (
    <div className="flex min-h-[200vh] flex-col items-start gap-md p-xl">
      <FormDrawer label="Right" />
      <FormDrawer label="Left" side="left" />
      <FormDrawer label="Floating" type="floating" />
      <FormDrawer label="Sheet" side="bottom" type="sheet" />
      <FormDrawer
        label="Large sheet"
        side="bottom"
        type="sheet"
        detent="large"
      />
      <FormDrawer
        label="Short sheet"
        side="bottom"
        type="sheet"
        fields={["Coupon"]}
      />
      <FormDrawer
        label="Stepped sheet"
        side="bottom"
        type="sheet"
        snapPoints={["24rem", 1]}
      />
      <FormDrawer
        label="Low stepped sheet"
        side="bottom"
        type="sheet"
        snapPoints={["15rem", 1]}
      />
      <FormDrawer label="Stepped drawer" side="bottom" snapPoints={[0.5, 1]} />
      <FormDrawer label="Top" side="top" fields={["Search"]} />
      <FormDrawer label="Long top" side="top" />

      <Drawer>
        <DrawerTrigger render={<Button hierarchy="secondary" />}>
          Assistant
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Assistant</DrawerTitle>
          </DrawerHeader>
          <DrawerBody>
            <p role="status">{sent}</p>
          </DrawerBody>
          <div className="p-xl">
            <PromptInput onSubmit={setSent}>
              <PromptInputTextarea aria-label="Ask" />
              <PromptInputFooter>
                <PromptInputSubmit />
              </PromptInputFooter>
            </PromptInput>
          </div>
        </DrawerContent>
      </Drawer>

      <Drawer side="bottom">
        <DrawerTrigger render={<Button hierarchy="secondary" />}>
          Inputs
        </DrawerTrigger>
        <DrawerContent type="sheet">
          <DrawerHeader>
            <DrawerTitle>Inputs</DrawerTitle>
          </DrawerHeader>
          <DrawerBody>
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
            <DateInput aria-label="Date" />
            <Field>
              <FieldLabel>Guests</FieldLabel>
              <NumberInput defaultValue={2} min={1} max={10} />
            </Field>
            <Field>
              <FieldLabel>Code</FieldLabel>
              <InputOTP length={4} />
            </Field>
            <Field>
              <FieldLabel>Note</FieldLabel>
              <Textarea defaultValue="Leave it at the door" />
            </Field>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </div>
  )
}
