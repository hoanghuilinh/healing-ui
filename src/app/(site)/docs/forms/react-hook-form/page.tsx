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

export const metadata = docMetadata("/docs/forms/react-hook-form")

const C = ({ children }: { children: string }) => (
  <code className="font-mono text-primary">{children}</code>
)

const BOOKING = `"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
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
    resolver: zodResolver(schema),
    defaultValues: { title: "", remind: true },
  })

  return (
    <form
      noValidate
      className="flex flex-col gap-3xl"
      onSubmit={form.handleSubmit((values) => console.log(values))}
      onReset={() => form.reset()}
    >
      <FieldGroup>
        <Controller
          name="title"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field invalid={fieldState.invalid}>
              <FieldLabel required>Tên buổi họp</FieldLabel>
              <Input {...field} required />
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />
        <Controller
          name="room"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field invalid={fieldState.invalid}>
              <FieldLabel required>Phòng</FieldLabel>
              <Select
                items={ROOMS}
                name={field.name}
                value={field.value}
                onValueChange={field.onChange}
                required
              >
                <SelectTrigger ref={field.ref} onBlur={field.onBlur}>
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
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />
        <Controller
          name="date"
          control={form.control}
          render={({ field: { onChange, ...field }, fieldState }) => (
            <Field invalid={fieldState.invalid}>
              <FieldLabel required>Ngày</FieldLabel>
              <DatePicker
                {...field}
                size="md"
                placeholder="Chọn ngày"
                onValueChange={(date) => onChange(date ?? null)}
                required
              />
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />
        <Controller
          name="remind"
          control={form.control}
          render={({ field: { value, onChange, ...field } }) => (
            <Field orientation="horizontal">
              <Switch {...field} checked={value} onCheckedChange={onChange} />
              <FieldLabel>Nhắc trước 15 phút</FieldLabel>
            </Field>
          )}
        />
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
      Rải cả cụm: <C>{"{...field}"}</C>.
    </span>,
  ],
  [
    "Select",
    <span key="t">
      Select nhận <C>name</C>, <C>value</C> và{" "}
      <C>{"onValueChange={field.onChange}"}</C>. SelectTrigger nhận <C>ref</C>,{" "}
      <C>onBlur</C>.
    </span>,
  ],
  [
    "Date picker",
    <span key="t">
      Rải <C>field</C>, riêng <C>onChange</C> nối vào <C>onValueChange</C>. Xoá
      ngày thì đưa <C>null</C>: React Hook Form coi <C>undefined</C> là chưa có
      giá trị và quay về <C>defaultValues</C>.
    </span>,
  ],
  [
    "Switch, Checkbox",
    <span key="t">
      Giá trị vào <C>checked</C>, <C>onChange</C> nối vào <C>onCheckedChange</C>
      , phần còn lại rải như thường.
    </span>,
  ],
] satisfies [string, React.ReactNode][]

const MODES = [
  ["onSubmit", "Khi gửi. Đây là mặc định.", ""],
  ["onBlur", "Khi rời ô.", ""],
  ["onTouched", "Lần đầu khi rời ô, từ đó mỗi lần sửa.", ""],
  ["onChange", "Mỗi lần sửa.", ""],
  ["all", "Cả khi sửa lẫn khi rời ô.", ""],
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

import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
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
    criteriaMode: "all",
    resolver: zodResolver(schema),
    defaultValues: { password: "" },
  })

  const save = form.handleSubmit(async ({ password }) => {
    const problem = await changePassword(password)
    if (problem) {
      form.setError("password", { message: problem }, { shouldFocus: true })
    }
  })

  return (
    <form noValidate className="flex flex-col gap-3xl" onSubmit={save}>
      <Controller
        name="password"
        control={form.control}
        render={({ field, fieldState: { invalid, error } }) => (
          <Field invalid={invalid}>
            <FieldLabel required>Mật khẩu mới</FieldLabel>
            <PasswordInput {...field} autoComplete="new-password" required />
            <FieldError
              errors={
                error?.types
                  ? Object.values(error.types).flat().map(String)
                  : [error]
              }
            />
          </Field>
        )}
      />
      <Button type="submit" loading={form.formState.isSubmitting}>
        Đổi mật khẩu
      </Button>
    </form>
  )
}`

const GUESTS = `"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import PlusIcon from "@healing-icons/react/outline/plus"
import TrashIcon from "@healing-icons/react/outline/trash"
import { Controller, useFieldArray, useForm } from "react-hook-form"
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
    resolver: zodResolver(schema),
    defaultValues: { guests: [{ email: "" }] },
  })
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "guests",
  })

  return (
    <form
      noValidate
      className="flex flex-col gap-3xl"
      onSubmit={form.handleSubmit((values) => console.log(values))}
    >
      <FieldSet>
        <FieldLegend>Khách mời</FieldLegend>
        {fields.map((row, index) => (
          <Controller
            key={row.id}
            name={\`guests.\${index}.email\`}
            control={form.control}
            render={({ field, fieldState }) => (
              <Field invalid={fieldState.invalid}>
                <InputGroup>
                  <InputGroupInput
                    {...field}
                    type="email"
                    aria-label={\`Email khách \${index + 1}\`}
                    required
                  />
                  {fields.length > 1 && (
                    <InputGroupAddon align="inline-end">
                      <InputGroupButton
                        icon={<TrashIcon />}
                        accessibleLabel={\`Bỏ khách \${index + 1}\`}
                        onClick={() => remove(index)}
                      />
                    </InputGroupAddon>
                  )}
                </InputGroup>
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
        ))}
        <Button
          hierarchy="secondary"
          iconLeading={<PlusIcon />}
          disabled={fields.length >= 5}
          onClick={() => append({ email: "" })}
        >
          Thêm khách
        </Button>
      </FieldSet>
      <Button type="submit">Gửi lời mời</Button>
    </form>
  )
}`

const LINK = "text-brand-secondary underline underline-offset-2"
const LIST = "flex list-disc flex-col gap-xs pl-xl text-sm text-secondary"

export default function ReactHookFormPage() {
  return (
    <DocsPage path="/docs/forms/react-hook-form">
      <header className="flex max-w-prose flex-col gap-md">
        <h1 className="text-display-sm font-semibold">React Hook Form</h1>
        <p className="text-md text-tertiary">
          Nối ô nhập của Healing UI với React Hook Form: mỗi ô nằm trong một
          Controller, thư viện giữ giá trị và lỗi, Field hiện nhãn và câu lỗi.
          Trang này viết lại form ở trang{" "}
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
        note="Mẫu dùng React Hook Form 7 và Zod 4. Schema viết bằng Valibot, Yup hay ArkType thì đổi bộ nối trong @hookform/resolvers."
      >
        <PackageCommand packages="react-hook-form @hookform/resolvers zod" />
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
          caption="Truyền field vào từng kiểu ô"
          columns={[
            {
              head: "Ô nhập",
              className: "font-medium text-primary tablet:w-[30%]",
            },
            { head: "Cách truyền field", className: "text-secondary" },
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
            Gửi mà còn lỗi thì React Hook Form đưa con trỏ tới ô sai đầu tiên,
            nhờ <C>ref</C>. Ô nào quên truyền <C>ref</C> thì bị bỏ qua.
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
        note="Đặt mode trong useForm để chọn lúc báo lỗi lần đầu."
      >
        <PropsTable
          caption="Các giá trị của mode"
          rows={MODES}
          heads={["mode", "Kiểm lúc nào"]}
        />
        <p className="text-sm text-secondary">
          Đã gửi một lần thì theo <C>reValidateMode</C>: mặc định là{" "}
          <C>onChange</C>, sửa ô nào kiểm lại ngay ô đó. <C>onBlur</C> và{" "}
          <C>onTouched</C> dựa vào <C>onBlur</C> của ô, xem{" "}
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
            <C>{'criteriaMode: "all"'}</C> gom mọi câu lỗi của ô vào{" "}
            <C>error.types</C>. Không đặt thì chỉ có câu đầu tiên, ở{" "}
            <C>error.message</C>.
          </li>
          <li>
            <C>setError</C> đặt câu của máy chủ vào đúng ô, <C>shouldFocus</C>{" "}
            đưa con trỏ tới đó. Sửa ô thì câu đó mất.
          </li>
          <li>
            Lỗi không thuộc ô nào, như mất mạng: đặt vào <C>{'"root"'}</C>, rồi
            hiện <C>form.formState.errors.root?.message</C> trong một Alert.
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
        note="useFieldArray giữ danh sách, mỗi hàng là một Field."
      >
        <CodeBlock code={GUESTS} />
        <ul className={LIST}>
          <li>
            Key là <C>row.id</C>, không phải số thứ tự: bỏ một hàng ở giữa thì
            các hàng sau còn nguyên.
          </li>
          <li>
            Mỗi hàng không có nhãn riêng thì đặt <C>aria-label</C> cho ô,
            FieldLegend gọi tên cả nhóm.
          </li>
          <li>
            Thêm hàng thì con trỏ vào luôn ô mới. Bỏ hàng bằng bàn phím thì con
            trỏ sang nút hoặc ô kế bên, bạn không phải viết gì thêm.
          </li>
        </ul>
      </Section>

      <Section id="disabled-reset" title="Khoá ô, nhập lại">
        <ul className={LIST}>
          <li>
            <C>{"useForm({ disabled: true })"}</C> khoá mọi ô. Truyền thêm{" "}
            <C>{"disabled={field.disabled}"}</C> cho Field để nhãn mờ theo. Ô
            đang khoá không có mặt trong kết quả gửi, như form của trình duyệt.
          </li>
          <li>
            Nhập lại: nút <C>{'type="reset"'}</C> và{" "}
            <C>{"onReset={() => form.reset()}"}</C> như mẫu đầu trang. Nút của
            trình duyệt bỏ chữ đang gõ dở, <C>form.reset()</C> đưa giá trị về{" "}
            <C>defaultValues</C>.
          </li>
          <li>
            Lưu xong mà giữ nguyên chữ trong ô: <C>form.reset(values)</C>, từ đó
            giá trị vừa lưu là giá trị đầu.
          </li>
        </ul>
      </Section>
    </DocsPage>
  )
}
