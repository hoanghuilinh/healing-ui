import Link from "next/link"

import {
  CodeBlock,
  InstallFirst,
  PropsTable,
  Section,
  StackedTable,
} from "@/components/DocSection"
import { DocsPage } from "@/components/DocsPage"
import { PackageCommand } from "@/components/PackageCommand"
import { PageActions } from "@/components/PageActions"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/forms/tanstack-form")

const C = ({ children }: { children: string }) => (
  <code className="font-mono text-primary">{children}</code>
)

const BOOKING = `"use client"

import { revalidateLogic, useForm } from "@tanstack/react-form"
import * as z from "zod"

import { Button } from "@/components/ui/button"
import { DatePicker } from "@/components/ui/date-picker"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"

const ROOMS = { a: "Phòng A, 6 người", b: "Phòng B, 12 người" }

const schema = z.object({
  title: z.string().min(3, "Tên cần ít nhất 3 ký tự."),
  room: z.enum(["a", "b"], "Chọn một phòng."),
  date: z.date("Chọn ngày họp."),
  remind: z.boolean(),
})

export function BookingForm() {
  const form = useForm({
    defaultValues: {
      title: "",
      room: null as keyof typeof ROOMS | null,
      date: null as Date | null,
      remind: true,
    },
    validationLogic: revalidateLogic(),
    validators: { onDynamic: schema },
    onSubmit: ({ value }) => console.log(value),
  })

  return (
    <form
      noValidate
      className="flex flex-col gap-3xl"
      onSubmit={async (event) => {
        event.preventDefault()
        const box = event.currentTarget
        await form.handleSubmit()
        box.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
      }}
      onReset={() => form.reset()}
    >
      <FieldGroup>
        <form.Field name="title">
          {(field) => (
            <Field
              invalid={field.state.meta.isTouched && !field.state.meta.isValid}
            >
              <FieldLabel required>Tên buổi họp</FieldLabel>
              <Input
                name={field.name}
                value={field.state.value}
                onValueChange={field.handleChange}
                onBlur={field.handleBlur}
                required
              />
              <FieldError errors={field.state.meta.errors} />
            </Field>
          )}
        </form.Field>
        <form.Field name="room">
          {(field) => (
            <Field
              invalid={field.state.meta.isTouched && !field.state.meta.isValid}
            >
              <FieldLabel required>Phòng</FieldLabel>
              <Select
                items={ROOMS}
                name={field.name}
                value={field.state.value}
                onValueChange={field.handleChange}
                required
              >
                <SelectTrigger onBlur={field.handleBlur}>
                  <SelectValue placeholder="Chọn phòng" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(ROOMS).map(([value, label]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FieldError errors={field.state.meta.errors} />
            </Field>
          )}
        </form.Field>
        <form.Field name="date">
          {(field) => (
            <Field
              invalid={field.state.meta.isTouched && !field.state.meta.isValid}
            >
              <FieldLabel required>Ngày</FieldLabel>
              <DatePicker
                size="md"
                placeholder="Chọn ngày"
                name={field.name}
                value={field.state.value}
                onValueChange={(date) => field.handleChange(date ?? null)}
                onBlur={field.handleBlur}
                required
              />
              <FieldError errors={field.state.meta.errors} />
            </Field>
          )}
        </form.Field>
        <form.Field name="remind">
          {(field) => (
            <Field orientation="horizontal">
              <Switch
                name={field.name}
                checked={field.state.value}
                onCheckedChange={field.handleChange}
                onBlur={field.handleBlur}
              />
              <FieldLabel>Nhắc trước 15 phút</FieldLabel>
            </Field>
          )}
        </form.Field>
      </FieldGroup>
      <div className="flex gap-lg">
        <Button type="submit">Đặt phòng</Button>
        <Button type="reset" hierarchy="secondary">
          Nhập lại
        </Button>
      </div>
    </form>
  )
}`

const FIELDS = [
  [
    "Input, Textarea, Password input",
    <span key="t">
      <C>name</C>, <C>{"value={field.state.value}"}</C>,{" "}
      <C>{"onValueChange={field.handleChange}"}</C>,{" "}
      <C>{"onBlur={field.handleBlur}"}</C>.
    </span>,
  ],
  [
    "Select",
    <span key="t">
      Ba prop đầu ở Select, <C>onBlur</C> ở SelectTrigger. Chưa chọn là{" "}
      <C>null</C>.
    </span>,
  ],
  [
    "Date picker",
    <span key="t">
      Như Input. Xoá ngày thì <C>onValueChange</C> trả <C>undefined</C>, đổi
      thành <C>null</C> cho khớp với giá trị đầu.
    </span>,
  ],
  [
    "Switch, Checkbox",
    <span key="t">
      <C>checked</C> thay cho <C>value</C>, <C>onCheckedChange</C> thay cho{" "}
      <C>onValueChange</C>.
    </span>,
  ],
] satisfies [string, React.ReactNode][]

const MODES = [
  [
    "mode",
    "Trước lần gửi đầu: submit (mặc định) khi gửi, blur khi rời ô, change mỗi lần sửa.",
    "",
  ],
  [
    "modeAfterSubmission",
    "Từ lần gửi đầu trở đi, cũng ba giá trị đó. Mặc định change: sửa tới đâu, lỗi mất tới đó.",
    "",
  ],
] as const

const PASSWORD = `// app/actions.ts
"use server"

/** Trả về câu lỗi, hoặc undefined khi đã đổi xong. */
export async function changePassword(
  password: string
): Promise<string | undefined> {
  // Thay bằng lệnh kiểm và lưu của bạn.
  return password.startsWith("matkhaucu")
    ? "Mật khẩu này đã dùng trước đây."
    : undefined
}

// app/password-form.tsx
"use client"

import { revalidateLogic, useForm } from "@tanstack/react-form"
import * as z from "zod"

import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { PasswordInput } from "@/components/ui/password-input"

import { changePassword } from "./actions"

const schema = z.object({
  password: z
    .string()
    .min(8, "Ít nhất 8 ký tự.")
    .regex(/[0-9]/, "Có ít nhất một chữ số."),
})

export function PasswordForm() {
  const form = useForm({
    defaultValues: { password: "" },
    validationLogic: revalidateLogic(),
    validators: {
      onDynamic: schema,
      onSubmitAsync: async ({ value }) => {
        const problem = await changePassword(value.password)
        return problem ? { fields: { password: problem } } : undefined
      },
    },
  })

  return (
    <form
      noValidate
      className="flex flex-col gap-3xl"
      onSubmit={async (event) => {
        event.preventDefault()
        const box = event.currentTarget
        await form.handleSubmit()
        box.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
      }}
    >
      <form.Field name="password">
        {(field) => (
          <Field
            invalid={field.state.meta.isTouched && !field.state.meta.isValid}
          >
            <FieldLabel required>Mật khẩu mới</FieldLabel>
            <PasswordInput
              autoComplete="new-password"
              name={field.name}
              value={field.state.value}
              onValueChange={field.handleChange}
              onBlur={field.handleBlur}
              required
            />
            <FieldError errors={field.state.meta.errors} />
          </Field>
        )}
      </form.Field>
      <form.Subscribe selector={(state) => state.isSubmitting}>
        {(sending) => (
          <Button type="submit" loading={sending}>
            Đổi mật khẩu
          </Button>
        )}
      </form.Subscribe>
    </form>
  )
}`

const GUESTS = `"use client"

import PlusIcon from "@healing-icons/react/outline/plus"
import TrashIcon from "@healing-icons/react/outline/trash"
import { revalidateLogic, useForm } from "@tanstack/react-form"
import * as z from "zod"

import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLegend, FieldSet } from "@/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"

const schema = z.object({
  guests: z.array(z.object({ email: z.email("Email chưa đúng.") })).max(5),
})

export function GuestForm() {
  const form = useForm({
    defaultValues: { guests: [{ email: "" }] },
    validationLogic: revalidateLogic(),
    validators: { onDynamic: schema },
    onSubmit: ({ value }) => console.log(value),
  })

  return (
    <form
      noValidate
      className="flex flex-col gap-3xl"
      onSubmit={async (event) => {
        event.preventDefault()
        const box = event.currentTarget
        await form.handleSubmit()
        box.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
      }}
    >
      <form.Field name="guests" mode="array">
        {(guests) => (
          <FieldSet>
            <FieldLegend>Khách mời</FieldLegend>
            {guests.state.value.map((_, index) => (
              <form.Field key={index} name={\`guests[\${index}].email\`}>
                {(field) => (
                  <Field
                    invalid={
                      field.state.meta.isTouched && !field.state.meta.isValid
                    }
                  >
                    <InputGroup>
                      <InputGroupInput
                        type="email"
                        aria-label={\`Email khách \${index + 1}\`}
                        name={field.name}
                        value={field.state.value}
                        onValueChange={field.handleChange}
                        onBlur={field.handleBlur}
                        required
                      />
                      {guests.state.value.length > 1 && (
                        <InputGroupAddon align="inline-end">
                          <InputGroupButton
                            icon={<TrashIcon />}
                            accessibleLabel={\`Bỏ khách \${index + 1}\`}
                            onClick={() => guests.removeValue(index)}
                          />
                        </InputGroupAddon>
                      )}
                    </InputGroup>
                    <FieldError errors={field.state.meta.errors} />
                  </Field>
                )}
              </form.Field>
            ))}
            <Button
              hierarchy="secondary"
              iconLeading={<PlusIcon />}
              disabled={guests.state.value.length >= 5}
              onClick={() => guests.pushValue({ email: "" })}
            >
              Thêm khách
            </Button>
          </FieldSet>
        )}
      </form.Field>
      <Button type="submit">Gửi lời mời</Button>
    </form>
  )
}`

const LINK = "text-brand-secondary underline underline-offset-2"
const LIST = "flex list-disc flex-col gap-xs pl-xl text-sm text-secondary"

export default function TanStackFormPage() {
  return (
    <DocsPage path="/docs/forms/tanstack-form">
      <header className="flex max-w-prose flex-col gap-md">
        <h1 className="text-display-sm font-semibold">TanStack Form</h1>
        <p className="text-md text-tertiary">
          Nối ô nhập của Healing UI với TanStack Form: form.Field giữ giá trị và
          lỗi, Field hiện nhãn và câu lỗi. Trang này viết lại form ở trang{" "}
          <Link href="/docs/forms" className={LINK}>
            Forms
          </Link>
          , rồi thêm lỗi từ máy chủ và hàng thêm bớt.
        </p>
        <PageActions />
      </header>

      <Section
        id="install"
        title="Cài đặt"
        note="Mẫu dùng TanStack Form 1 và Zod 4. Schema viết bằng Valibot hay ArkType đặt vào cùng chỗ, không cần bộ nối."
      >
        <PackageCommand packages="@tanstack/react-form zod" />
        <PackageCommand command="shadcn@latest add @healing/button @healing/date-picker @healing/field @healing/input @healing/select @healing/switch" />
        <InstallFirst />
      </Section>

      <Section
        id="form"
        title="Form đầy đủ"
        note="Bốn kiểu ô hay gặp: gõ chữ, chọn trong danh sách, chọn ngày, bật tắt."
      >
        <CodeBlock code={BOOKING} />
        <StackedTable
          caption="Nối từng kiểu ô với field"
          columns={[
            {
              head: "Ô nhập",
              className: "font-medium text-primary tablet:w-[30%]",
            },
            { head: "Cách nối", className: "text-secondary" },
          ]}
          rows={FIELDS.map(([name, text]) => [name, name, text])}
        />
        <p className="text-sm text-tertiary">
          Loại ô khác:{" "}
          <Link href="/docs/forms#wiring" className={LINK}>
            bảng Nối từng loại ô
          </Link>
          .
        </p>
        <ul className={LIST}>
          <li>
            TanStack Form không tự đưa con trỏ tới ô sai. Dòng cuối trong{" "}
            <C>onSubmit</C> làm việc đó: kiểm xong thì tìm ô đầu tiên có{" "}
            <C>aria-invalid</C> trong chính form này. Đúng với mọi loại ô và cả
            lỗi từ máy chủ, nên không cần <C>ref</C>.
          </li>
          <li>
            Xét <C>isTouched</C> cùng <C>isValid</C> để ô chưa ai chạm tới không
            đỏ sớm. Gửi form thì mọi ô được tính là đã chạm.
          </li>
          <li>
            <C>noValidate</C> tắt khung báo lỗi của trình duyệt, nhường chỗ cho
            FieldError. Vẫn đặt <C>required</C> ở ô: dấu sao trên nhãn chỉ để
            nhìn, trình đọc màn hình đọc <C>required</C>.
          </li>
          <li>
            Form có ô gõ ngày, giờ hay mã màu thì thêm một bước: thư viện không
            biết ô đang có chữ sai, xem{" "}
            <Link href="/docs/forms#unreadable" className={LINK}>
              Chữ gõ không đọc được
            </Link>
            .
          </li>
        </ul>
      </Section>

      <Section
        id="when"
        title="Khi nào kiểm"
        note="revalidateLogic quyết định lúc nào luật ở onDynamic chạy."
      >
        <PropsTable
          caption="Tuỳ chọn của revalidateLogic"
          rows={MODES}
          heads={["Tuỳ chọn", "Kiểm lúc nào"]}
        />
        <ul className={LIST}>
          <li>
            Quên <C>validationLogic: revalidateLogic()</C> thì <C>onDynamic</C>{" "}
            không bao giờ chạy, form nhận mọi giá trị.
          </li>
          <li>
            <C>blur</C> dựa vào <C>onBlur</C> của ô, xem{" "}
            <Link href="/docs/forms#blur" className={LINK}>
              Khi nào tính là đã rời ô
            </Link>
            .
          </li>
        </ul>
      </Section>

      <Section
        id="server-errors"
        title="Nhiều câu lỗi, lỗi từ máy chủ"
        note="Mật khẩu sai hai luật thì hiện cả hai câu. Đúng luật rồi mới gửi lên máy chủ."
      >
        <CodeBlock code={PASSWORD} />
        <ul className={LIST}>
          <li>
            <C>field.state.meta.errors</C> có sẵn mọi câu lỗi của ô, FieldError
            hiện thành danh sách.
          </li>
          <li>
            <C>onSubmitAsync</C> chạy khi các luật còn lại đã qua. Trả về{" "}
            <C>{'{ fields: { password: "…" } }'}</C> thì câu đó vào đúng ô, sửa
            ô thì câu đó mất.
          </li>
          <li>
            <C>form.Subscribe</C> để riêng nút vẽ lại khi đang gửi.{" "}
            <C>loading</C> chặn gửi lần hai, cả khi bấm nút lẫn khi bấm Enter
            trong ô.
          </li>
        </ul>
      </Section>

      <Section
        id="rows"
        title="Hàng thêm bớt"
        note={
          'Field cha có mode="array" giữ danh sách, mỗi hàng là một Field riêng.'
        }
      >
        <CodeBlock code={GUESTS} />
        <ul className={LIST}>
          <li>
            Tên ô theo vị trí, <C>{"guests[0].email"}</C>, và TypeScript kiểm
            tên đó. Giá trị nằm ở thư viện nên key là số thứ tự được.
          </li>
          <li>
            Mỗi hàng không có nhãn riêng thì đặt <C>aria-label</C> cho ô,
            FieldLegend gọi tên cả nhóm.
          </li>
          <li>
            Bỏ hàng bằng bàn phím thì con trỏ sang nút hoặc ô kế bên, bạn không
            phải viết gì thêm.
          </li>
        </ul>
      </Section>

      <Section id="disabled-reset" title="Khoá ô, nhập lại">
        <ul className={LIST}>
          <li>
            TanStack Form không có tuỳ chọn khoá: bọc các ô trong{" "}
            <C>{"<FieldSet disabled>"}</C>, nhãn và ô cùng mờ. Giá trị của ô
            khoá vẫn có trong kết quả gửi.
          </li>
          <li>
            Nhập lại: nút <C>{'type="reset"'}</C> và{" "}
            <C>{"onReset={() => form.reset()}"}</C> như mẫu đầu trang. Nút của
            trình duyệt bỏ chữ đang gõ dở, <C>form.reset()</C> đưa giá trị về{" "}
            <C>defaultValues</C>.
          </li>
          <li>
            Tài liệu của TanStack Form dặn chặn nút này, vì thẻ select của trình
            duyệt có thể về sai mục. Native select của Healing UI đã lo việc đó.
          </li>
          <li>
            Lưu xong mà giữ nguyên chữ trong ô: để <C>defaultValues</C> trong
            một state, lưu xong thì đặt state bằng giá trị mới rồi gọi{" "}
            <C>form.reset(value)</C>. Chỉ gọi <C>form.reset(value)</C> thì form
            lại về <C>defaultValues</C> cũ.
          </li>
        </ul>
      </Section>
    </DocsPage>
  )
}
