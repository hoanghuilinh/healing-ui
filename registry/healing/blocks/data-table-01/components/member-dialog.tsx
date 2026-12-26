"use client"

import * as React from "react"
import { Form } from "@base-ui/react/form"

import {
  ROLES,
  TEAMS,
  type Member,
} from "@/registry/healing/blocks/data-table-01/components/members"
import { Button } from "@/registry/healing/ui/button"
import { Checkbox } from "@/registry/healing/ui/checkbox"
import { CheckboxGroup } from "@/registry/healing/ui/checkbox-group"
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/registry/healing/ui/dialog"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldItem,
  FieldLabel,
  FieldLegend,
} from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/healing/ui/select"

// Hộp thoại mời hoặc sửa một thành viên: cùng một form, có member là sửa. Lỗi hiện ngay dưới ô khi bấm nút chính.

export type MemberInput = Pick<Member, "name" | "email" | "role" | "teams">

type MemberDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Người đang sửa; không có là mời người mới. */
  member?: Member
  onSave: (values: MemberInput) => void
  /** Nơi nhận focus khi hộp thoại đóng. */
  finalFocus: React.ComponentProps<typeof DialogContent>["finalFocus"]
}

export function MemberDialog({
  open,
  onOpenChange,
  member,
  onSave,
  finalFocus,
}: MemberDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent finalFocus={finalFocus}>
        <Form<MemberInput>
          onFormSubmit={(values) => {
            onSave(values)
            onOpenChange(false)
          }}
          className="flex min-h-0 flex-col"
        >
          <DialogHeader>
            <DialogTitle>
              {member ? "Edit member" : "Invite member"}
            </DialogTitle>
            <DialogDescription>
              {member
                ? "Change what this person can see and do."
                : "They get an email with a link to join."}
            </DialogDescription>
          </DialogHeader>
          <DialogBody>
            <FieldGroup>
              <Field name="name">
                <FieldLabel>Name</FieldLabel>
                <Input
                  required
                  autoComplete="off"
                  defaultValue={member?.name}
                />
                <FieldError match="valueMissing">Enter a name.</FieldError>
              </Field>
              <Field name="email">
                <FieldLabel>Email</FieldLabel>
                <Input
                  required
                  type="email"
                  autoComplete="off"
                  defaultValue={member?.email}
                />
                <FieldError match="valueMissing">Enter an email.</FieldError>
                <FieldError match="typeMismatch">
                  Enter an email like name@example.com.
                </FieldError>
              </Field>
              <Field name="role">
                <FieldLabel>Role</FieldLabel>
                <Select defaultValue={member?.role ?? "Editor"}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {ROLES.map((role) => (
                      <SelectItem key={role} value={role}>
                        {role}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <CheckboxGroup
                name="teams"
                defaultValue={[...(member?.teams ?? [])]}
              >
                <FieldLegend variant="label">Teams</FieldLegend>
                <div className="grid grid-cols-2 gap-xl">
                  {TEAMS.map((team) => (
                    <FieldItem key={team}>
                      <Checkbox value={team} />
                      <FieldLabel>{team}</FieldLabel>
                    </FieldItem>
                  ))}
                </div>
              </CheckboxGroup>
            </FieldGroup>
          </DialogBody>
          <DialogFooter>
            <DialogClose render={<Button hierarchy="secondary" />}>
              Cancel
            </DialogClose>
            <Button type="submit">
              {member ? "Save changes" : "Send invite"}
            </Button>
          </DialogFooter>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
