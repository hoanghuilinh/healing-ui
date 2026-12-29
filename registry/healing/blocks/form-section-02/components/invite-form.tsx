"use client"

import * as React from "react"
import PlusIcon from "@healing-icons/react/outline/plus"
import TrashIcon from "@healing-icons/react/outline/trash"

import { SectionFooter } from "@/registry/healing/blocks/form-section-01/components/section-footer"
import { SectionLabel } from "@/registry/healing/blocks/form-section-01/components/section-label"
import { Button } from "@/registry/healing/ui/button"
import { Card, CardContent } from "@/registry/healing/ui/card"
import { Field, FieldLabel } from "@/registry/healing/ui/field"
import { IconButton } from "@/registry/healing/ui/icon-button"
import { Input } from "@/registry/healing/ui/input"
import { Link } from "@/registry/healing/ui/link"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/healing/ui/select"
import { Textarea } from "@/registry/healing/ui/textarea"

// Mời đồng nghiệp: mỗi dòng một email và quyền, thêm bớt dòng; gửi xong hoặc bấm Cancel thì về hai dòng trống. Gọi API mời ở
// onSubmit.

const ROLES = { admin: "Admin", editor: "Editor", viewer: "Viewer" }

export function InviteForm() {
  const labelId = React.useId()
  const add = React.useRef<HTMLButtonElement>(null)
  const send = React.useRef<HTMLButtonElement>(null)
  // id không dùng lại, để React giữ đúng chữ của từng dòng khi bớt dòng ở giữa. added: dòng vừa thêm nhận con trỏ.
  const [rows, setRows] = React.useState<{ id: number; added?: boolean }[]>([
    { id: 1 },
    { id: 2 },
  ])
  const [status, setStatus] = React.useState("")
  const next = Math.max(...rows.map((row) => row.id)) + 1

  return (
    <form
      className="@container"
      onChange={() => setStatus("")}
      onSubmit={(event) => {
        event.preventDefault()
        // Gửi bằng Enter trong ô email thì ô đó sắp được thay bằng dòng trống: đưa focus tới nút gửi, cạnh dòng báo đã gửi.
        send.current?.focus()
        event.currentTarget.reset()
        setStatus(
          rows.length === 1 ? "Invite sent." : `${rows.length} invites sent.`
        )
      }}
      onReset={() => {
        setRows([{ id: next }, { id: next + 1 }])
        setStatus("")
      }}
    >
      <Card size="lg" className="@max-2xl:[--card-pad:16px]">
        <CardContent className="gap-5xl">
          <section
            aria-labelledby={`${labelId}-people`}
            className="flex flex-col gap-2xl"
          >
            <SectionLabel
              titleId={`${labelId}-people`}
              size="md"
              direction="horizontal"
              title="Invite teammates"
              description="The link in the email works for 7 days."
              help="Editors can change content. Viewers can only read and comment. Admins also manage billing and members."
              actions={
                <>
                  <Link href="#import" hierarchy="gray">
                    Import CSV
                  </Link>
                  <Link href="#invite-link">Copy invite link</Link>
                </>
              }
            />
            <ul className="flex flex-col gap-3xl @lg:gap-xl">
              {rows.map((row, i) => (
                <li
                  key={row.id}
                  className="grid grid-cols-[1fr_auto] items-end gap-md @lg:grid-cols-[1fr_150px_auto] @lg:gap-xl print:break-inside-avoid"
                >
                  <Field className="@max-lg:col-span-2">
                    <FieldLabel required className={i > 0 ? "sr-only" : ""}>
                      Email<span className="sr-only"> {i + 1}</span>
                    </FieldLabel>
                    <Input
                      name="email"
                      type="email"
                      placeholder="name@example.com"
                      autoComplete="off"
                      autoFocus={row.added}
                      required
                    />
                  </Field>
                  <Field>
                    <FieldLabel className={i > 0 ? "sr-only" : ""}>
                      Role<span className="sr-only"> {i + 1}</span>
                    </FieldLabel>
                    <Select items={ROLES} name="role" defaultValue="editor">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.entries(ROLES).map(([value, label]) => (
                          <SelectItem key={value} value={value}>
                            {label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                  <IconButton
                    size="md"
                    hierarchy="tertiary"
                    icon={<TrashIcon />}
                    accessibleLabel={`Remove email ${i + 1}`}
                    disabled={rows.length === 1}
                    onClick={() => {
                      setRows(rows.filter((other) => other !== row))
                      add.current?.focus()
                    }}
                  />
                </li>
              ))}
            </ul>
            <Button
              ref={add}
              size="sm"
              hierarchy="secondary"
              className="self-start"
              iconLeading={<PlusIcon />}
              onClick={() => setRows([...rows, { id: next, added: true }])}
            >
              Add another
            </Button>
          </section>
          <section
            aria-labelledby={`${labelId}-message`}
            className="flex flex-col gap-2xl"
          >
            <SectionLabel
              titleId={`${labelId}-message`}
              size="md"
              title="Message"
              description="Added to the invitation email."
            />
            <Textarea
              name="message"
              size="md"
              aria-labelledby={`${labelId}-message`}
              placeholder="Hi! Join us to review the new release."
            />
          </section>
        </CardContent>
        <SectionFooter
          type="card"
          status={status}
          actions={
            <>
              <Button size="sm" hierarchy="secondary" type="reset">
                Cancel
              </Button>
              <Button ref={send} type="submit" size="sm">
                Send invites
              </Button>
            </>
          }
        >
          <Link href="#roles" hierarchy="gray">
            Learn more about roles
          </Link>
        </SectionFooter>
      </Card>
    </form>
  )
}
