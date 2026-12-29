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

export const metadata = docMetadata("/docs/forms/formisch")

const C = ({ children }: { children: string }) => (
  <code className="font-mono text-primary">{children}</code>
)

const BOOKING = `"use client"

import {
  Field as FormField,
  handleSubmit,
  reset,
  useForm,
} from "@formisch/react"
import * as v from "valibot"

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

const schema = v.object({
  title: v.pipe(v.string(), v.minLength(3, "Tên cần ít nhất 3 ký tự.")),
  room: v.picklist(["a", "b"], "Chọn một phòng."),
  date: v.date("Chọn ngày họp."),
  remind: v.boolean(),
})

export function BookingForm() {
  const form = useForm({
    schema,
    initialInput: { title: "", remind: true },
  })
  const save = handleSubmit(form, (values) => console.log(values))

  return (
    <form
      noValidate
      className="flex flex-col gap-3xl"
      onSubmit={async (event) => {
        event.preventDefault()
        const box = event.currentTarget
        await save()
        box.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
      }}
      onReset={() => reset(form)}
    >
      <FieldGroup>
        <FormField of={form} path={["title"]}>
          {(field) => (
            <Field invalid={field.errors !== null}>
              <FieldLabel required>Tên buổi họp</FieldLabel>
              <Input {...field.props} value={field.input} required />
              <FieldError errors={field.errors} />
            </Field>
          )}
        </FormField>
        <FormField of={form} path={["room"]}>
          {(field) => (
            <Field invalid={field.errors !== null}>
              <FieldLabel required>Phòng</FieldLabel>
              <Select
                items={ROOMS}
                name={field.props.name}
                value={field.input}
                onValueChange={(room) => field.onChange(room ?? undefined)}
                required
              >
                <SelectTrigger onBlur={field.props.onBlur}>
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
              <FieldError errors={field.errors} />
            </Field>
          )}
        </FormField>
        <FormField of={form} path={["date"]}>
          {(field) => (
            <Field invalid={field.errors !== null}>
              <FieldLabel required>Ngày</FieldLabel>
              <DatePicker
                size="md"
                placeholder="Chọn ngày"
                name={field.props.name}
                value={field.input}
                onValueChange={field.onChange}
                onBlur={field.props.onBlur}
                required
              />
              <FieldError errors={field.errors} />
            </Field>
          )}
        </FormField>
        <FormField of={form} path={["remind"]}>
          {(field) => (
            <Field orientation="horizontal">
              <Switch
                name={field.props.name}
                checked={field.input}
                onCheckedChange={field.onChange}
                onBlur={field.props.onBlur}
              />
              <FieldLabel>Nhắc trước 15 phút</FieldLabel>
            </Field>
          )}
        </FormField>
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
    "Input, Textarea, Password input, Native select",
    <span key="t">
      Rải <C>{"{...field.props}"}</C> và đặt <C>{"value={field.input}"}</C>.
    </span>,
  ],
  [
    "Select",
    <span key="t">
      Select nhận <C>name</C>, <C>value</C>, <C>onValueChange</C>. SelectTrigger
      nhận <C>onBlur</C>.
    </span>,
  ],
  [
    "Date picker",
    <span key="t">
      <C>{"value={field.input}"}</C>, <C>{"onValueChange={field.onChange}"}</C>,{" "}
      <C>{"onBlur={field.props.onBlur}"}</C>.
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
    "validate",
    "Lúc báo lỗi lần đầu: submit (mặc định) khi gửi, blur khi rời ô, input mỗi lần sửa, touch khi con trỏ vào ô, initial ngay khi mở form.",
    "",
  ],
  [
    "revalidate",
    "Sau khi đã báo lỗi. Mặc định input: sửa tới đâu, lỗi mất tới đó. Nhận các giá trị trên, trừ initial.",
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

import {
  Field as FormField,
  focus,
  Form,
  setErrors,
  useForm,
} from "@formisch/react"
import * as v from "valibot"

import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { PasswordInput } from "@/components/ui/password-input"

import { changePassword } from "./actions"

const schema = v.object({
  password: v.pipe(
    v.string(),
    v.minLength(8, "Ít nhất 8 ký tự."),
    v.regex(/[0-9]/, "Có ít nhất một chữ số.")
  ),
})

export function PasswordForm() {
  const form = useForm({ schema, initialInput: { password: "" } })

  return (
    <Form
      of={form}
      className="flex flex-col gap-3xl"
      onSubmit={async ({ password }) => {
        const problem = await changePassword(password)
        if (!problem) return
        setErrors(form, { path: ["password"], errors: [problem] })
        focus(form, { path: ["password"] })
      }}
    >
      <FormField of={form} path={["password"]}>
        {(field) => (
          <Field invalid={field.errors !== null}>
            <FieldLabel required>Mật khẩu mới</FieldLabel>
            <PasswordInput
              {...field.props}
              autoComplete="new-password"
              value={field.input}
              required
            />
            <FieldError errors={field.errors} />
          </Field>
        )}
      </FormField>
      <Button type="submit" loading={form.isSubmitting}>
        Đổi mật khẩu
      </Button>
    </Form>
  )
}`

const GUESTS = `"use client"

import {
  FieldArray,
  Field as FormField,
  Form,
  insert,
  remove,
  useForm,
} from "@formisch/react"
import PlusIcon from "@healing-icons/react/outline/plus"
import TrashIcon from "@healing-icons/react/outline/trash"
import * as v from "valibot"

import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLegend, FieldSet } from "@/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"

const schema = v.object({
  guests: v.pipe(
    v.array(
      v.object({ email: v.pipe(v.string(), v.email("Email chưa đúng.")) })
    ),
    v.maxLength(5)
  ),
})

export function GuestForm() {
  const form = useForm({
    schema,
    initialInput: { guests: [{ email: "" }] },
  })

  return (
    <Form
      of={form}
      className="flex flex-col gap-3xl"
      onSubmit={(values) => console.log(values)}
    >
      <FieldArray of={form} path={["guests"]}>
        {({ items }) => (
          <FieldSet>
            <FieldLegend>Khách mời</FieldLegend>
            {items.map((item, index) => (
              <FormField key={item} of={form} path={["guests", index, "email"]}>
                {(field) => (
                  <Field invalid={field.errors !== null}>
                    <InputGroup>
                      <InputGroupInput
                        {...field.props}
                        type="email"
                        aria-label={\`Email khách \${index + 1}\`}
                        value={field.input}
                        required
                      />
                      {items.length > 1 && (
                        <InputGroupAddon align="inline-end">
                          <InputGroupButton
                            icon={<TrashIcon />}
                            accessibleLabel={\`Bỏ khách \${index + 1}\`}
                            onClick={() =>
                              remove(form, { path: ["guests"], at: index })
                            }
                          />
                        </InputGroupAddon>
                      )}
                    </InputGroup>
                    <FieldError errors={field.errors} />
                  </Field>
                )}
              </FormField>
            ))}
            <Button
              hierarchy="secondary"
              iconLeading={<PlusIcon />}
              disabled={items.length >= 5}
              onClick={() =>
                insert(form, { path: ["guests"], initialInput: { email: "" } })
              }
            >
              Thêm khách
            </Button>
          </FieldSet>
        )}
      </FieldArray>
      <Button type="submit">Gửi lời mời</Button>
    </Form>
  )
}`

const LINK = "text-brand-secondary underline underline-offset-2"
const LIST = "flex list-disc flex-col gap-xs pl-xl text-sm text-secondary"

export default function FormischPage() {
  return (
    <DocsPage path="/docs/forms/formisch">
      <header className="flex max-w-prose flex-col gap-md">
        <h1 className="text-display-sm font-semibold">Formisch</h1>
        <p className="text-md text-tertiary">
          Nối ô nhập của Healing UI với Formisch: schema Valibot quyết định form
          có ô nào, kiểu gì, Field hiện nhãn và câu lỗi. Trang này viết lại form
          ở trang{" "}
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
        note="Mẫu dùng Formisch 1 và Valibot 1. Formisch chỉ nhận schema của Valibot."
      >
        <PackageCommand packages="@formisch/react valibot" />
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
            Hai thư viện cùng có Field: nhập Field của Formisch dưới tên{" "}
            <C>FormField</C>.
          </li>
          <li>
            Mục chọn dùng <C>v.picklist</C>. Formisch cho ô <C>v.string()</C>{" "}
            bắt đầu bằng chữ rỗng, nên chưa chọn gì cũng qua được luật đó.
          </li>
          <li>
            Dòng cuối trong <C>onSubmit</C> đưa con trỏ tới ô sai đầu tiên.{" "}
            <C>ref</C> của Formisch chỉ nhận thẻ input, select, textarea, còn
            Select và Date picker là nút bấm.
          </li>
          <li>
            Form chỉ có ô gõ chữ thì dùng <C>{"<Form of={form}>"}</C> của
            Formisch, như hai mẫu dưới: thư viện tự đưa con trỏ tới ô sai.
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
        note="Hai tuỳ chọn của useForm, một cho lần báo lỗi đầu, một cho các lần sau."
      >
        <PropsTable
          caption="Tuỳ chọn của useForm về lúc kiểm"
          rows={MODES}
          heads={["Tuỳ chọn", "Kiểm lúc nào"]}
        />
        <p className="text-sm text-secondary">
          <C>blur</C> dựa vào <C>onBlur</C> của ô, xem{" "}
          <Link href="/docs/forms#blur" className={LINK}>
            Khi nào tính là đã rời ô
          </Link>
          .
        </p>
      </Section>

      <Section
        id="server-errors"
        title="Nhiều câu lỗi, lỗi từ máy chủ"
        note="Mật khẩu sai hai luật thì hiện cả hai câu. Đúng luật rồi mới gửi lên máy chủ."
      >
        <CodeBlock code={PASSWORD} />
        <ul className={LIST}>
          <li>
            <C>field.errors</C> có sẵn mọi câu lỗi của ô, FieldError hiện thành
            danh sách.
          </li>
          <li>
            <C>setErrors</C> đặt câu của máy chủ vào đúng ô, <C>focus</C> đưa
            con trỏ tới đó. Sửa ô thì câu đó mất.
          </li>
          <li>
            <C>loading</C> chặn gửi lần hai, cả khi bấm nút lẫn khi bấm Enter
            trong ô.
          </li>
        </ul>
      </Section>

      <Section
        id="rows"
        title="Hàng thêm bớt"
        note="FieldArray cho biết đang có những hàng nào, insert và remove đổi danh sách."
      >
        <CodeBlock code={GUESTS} />
        <ul className={LIST}>
          <li>
            Mỗi mục trong <C>items</C> là một mã riêng của hàng: dùng làm key.
          </li>
          <li>
            Mỗi hàng không có nhãn riêng thì đặt <C>aria-label</C> cho ô,
            FieldLegend gọi tên cả nhóm.
          </li>
          <li>
            Bỏ hàng bằng bàn phím thì con trỏ sang nút hoặc ô kế bên, bạn không
            phải viết gì thêm.
          </li>
          <li>
            Đã gửi một lần rồi mới thêm hàng thì hàng mới đỏ ngay, vì Formisch
            kiểm lại cả form mỗi khi danh sách đổi.
          </li>
        </ul>
      </Section>

      <Section id="disabled-reset" title="Khoá ô, nhập lại">
        <ul className={LIST}>
          <li>
            Formisch không có tuỳ chọn khoá: bọc các ô trong{" "}
            <C>{"<FieldSet disabled>"}</C>, nhãn và ô cùng mờ. Giá trị của ô
            khoá vẫn có trong kết quả gửi.
          </li>
          <li>
            Nhập lại: nút <C>{'type="reset"'}</C> và{" "}
            <C>{"onReset={() => reset(form)}"}</C> như mẫu đầu trang. Nút của
            trình duyệt bỏ chữ đang gõ dở, <C>reset</C> đưa giá trị về{" "}
            <C>initialInput</C>.
          </li>
          <li>
            Lưu xong mà giữ nguyên chữ trong ô:{" "}
            <C>{"reset(form, { initialInput: values })"}</C>, từ đó giá trị vừa
            lưu là giá trị đầu.
          </li>
        </ul>
      </Section>
    </DocsPage>
  )
}
