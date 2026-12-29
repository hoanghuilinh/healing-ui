import Link from "next/link"

import {
  CodeBlock,
  PropsTable,
  Section,
  StackedTable,
} from "@/components/DocSection"
import { DocsPage } from "@/components/DocsPage"
import { BookingForm } from "@/components/forms/booking-form"
import { PackageCommand } from "@/components/PackageCommand"
import { PageActions } from "@/components/PageActions"
import { demoSource } from "@/lib/demo-source"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/forms")

const C = ({ children }: { children: string }) => (
  <code className="font-mono text-primary">{children}</code>
)

const FORM_PROPS = [
  [
    "onFormSubmit (Form)",
    "Chạy khi không còn ô sai, nhận giá trị của mọi Field theo name.",
    "",
  ],
  [
    "validationMode (Form, Field)",
    "onSubmit (mặc định): kiểm khi gửi, từ đó kiểm lại mỗi lần sửa. onBlur: kiểm khi rời ô. onChange: kiểm ngay khi sửa.",
    "",
  ],
  [
    "validate (Field)",
    "Luật riêng, ngoài các luật có sẵn của trình duyệt như required, minLength: nhận giá trị, trả về câu lỗi hoặc null.",
    "",
  ],
  [
    "errors (Form)",
    "Câu lỗi từ máy chủ, theo name. FieldError để trống hiện đúng câu đó; sửa ô thì câu đó mất.",
    "",
  ],
] as const

const ACTION = `// app/booking/actions.ts
"use server"

type Values = { title: string; room: string | null }
export type BookingState = {
  errors?: Partial<Record<keyof Values, string>>
  values?: Values
  done?: boolean
}

const text = (value: FormDataEntryValue | null) =>
  typeof value === "string" ? value : ""

export async function book(
  _: BookingState,
  data: FormData
): Promise<BookingState> {
  const values = {
    title: text(data.get("title")),
    room: text(data.get("room")) || null,
  }
  // Kiểm lại ở máy chủ: ai cũng gọi thẳng tới đây được, không qua form.
  if (values.title.length < 3) {
    return { values, errors: { title: "Tên cần ít nhất 3 ký tự." } }
  }
  if (values.room === "a") {
    return { values, errors: { room: "Phòng A vừa có người đặt." } }
  }
  return { done: true }
}

// app/booking/booking-form.tsx
"use client"

import { useActionState } from "react"
import { Form } from "@base-ui/react/form"

import { Button } from "@/components/ui/button"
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

import { book } from "./actions"

const ROOMS = { a: "Phòng A, 6 người", b: "Phòng B, 12 người" }

export function BookingForm() {
  const [state, action, pending] = useActionState(book, {})

  return (
    <Form
      action={action}
      errors={state.errors}
      className="flex flex-col gap-3xl"
    >
      <FieldGroup>
        <Field name="title">
          <FieldLabel required>Tên buổi họp</FieldLabel>
          <Input required defaultValue={state.values?.title} />
          <FieldError />
        </Field>
        <Field name="room">
          <FieldLabel required>Phòng</FieldLabel>
          <Select items={ROOMS} required defaultValue={state.values?.room}>
            <SelectTrigger>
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
          <FieldError />
        </Field>
      </FieldGroup>
      <Button type="submit" loading={pending}>
        Đặt phòng
      </Button>
      <p role="status">{state.done && "Đã đặt phòng."}</p>
    </Form>
  )
}`

const LIBRARIES = [
  {
    name: "React Hook Form",
    href: "/docs/forms/react-hook-form",
    fits: "Nhiều dự án dùng nhất, tài liệu và ví dụ dễ tìm. Gõ một ô không vẽ lại cả form.",
    schema: "Zod, Valibot, Yup và nhiều thư viện khác",
    focus: "Tự làm, nhờ ref",
  },
  {
    name: "TanStack Form",
    href: "/docs/forms/tanstack-form",
    fits: "Tên ô và giá trị được TypeScript kiểm tới từng hàng trong danh sách; có sẵn cách hỏi máy chủ khi đang gõ.",
    schema: "Zod, Valibot, ArkType",
    focus: "Thêm một dòng ở onSubmit, đúng với mọi loại ô",
  },
  {
    name: "Formisch",
    href: "/docs/forms/formisch",
    fits: "Nhỏ gọn, dựng form từ chính schema. Còn mới, ít người dùng hơn hai thư viện trên.",
    schema: "Valibot",
    focus: "Tự làm với ô gõ chữ; ô khác thì thêm một dòng ở onSubmit",
  },
]

const WIRING_COLUMNS = [
  { head: "Ô nhập", className: "font-medium text-primary tablet:w-[30%]" },
  {
    head: "Giá trị",
    className:
      "text-secondary max-tablet:before:text-tertiary max-tablet:before:content-['Giá_trị:_']",
  },
  {
    head: "Khi đổi",
    className:
      "text-secondary max-tablet:before:text-tertiary max-tablet:before:content-['Khi_đổi:_']",
  },
  {
    head: "Khi trống",
    className:
      "text-secondary max-tablet:before:text-tertiary max-tablet:before:content-['Khi_trống:_']",
  },
]

/** Ô nhập, giá trị, prop nhận giá trị mới, giá trị khi chưa có gì. */
const WIRING = [
  [
    "Input, Textarea, Password input, InputGroupInput",
    "Chữ",
    <C key="c">onValueChange</C>,
    <C key="e">{'""'}</C>,
  ],
  [
    "Native select",
    "Chữ",
    <span key="c">
      <C>onChange</C>, nhận sự kiện
    </span>,
    <C key="e">{'""'}</C>,
  ],
  [
    "Search bar, Input OTP",
    "Chữ",
    <C key="c">onValueChange</C>,
    <C key="e">{'""'}</C>,
  ],
  [
    "Rich text editor",
    "HTML",
    <C key="c">onValueChange</C>,
    <C key="e">{'""'}</C>,
  ],
  ["Number input", "Số", <C key="c">onValueChange</C>, <C key="e">null</C>],
  [
    "Select, Combobox",
    "value của mục đã chọn; chọn nhiều thì là mảng",
    <C key="c">onValueChange</C>,
    <span key="e">
      <C>null</C>, chọn nhiều: <C>[]</C>
    </span>,
  ],
  [
    "Radio group, Choice card, Segmented control, Color swatch group, Time slot group, Rating scale",
    "value của mục đã chọn, dạng chữ",
    <C key="c">onValueChange</C>,
    <C key="e">null</C>,
  ],
  [
    "Checkbox group, Toggle group, Chip group",
    "Mảng value của các mục đã chọn",
    <C key="c">onValueChange</C>,
    <C key="e">[]</C>,
  ],
  [
    "Checkbox, Switch",
    <span key="v">
      <C>checked</C>, đúng hoặc sai
    </span>,
    <C key="c">onCheckedChange</C>,
    <C key="e">false</C>,
  ],
  ["Rating input", "Số sao", <C key="c">onValueChange</C>, <C key="e">0</C>],
  [
    "Slider, Slider field",
    "Số; hai đầu kéo thì là mảng hai số",
    <C key="c">onValueChange</C>,
    "Không có, luôn là một số",
  ],
  [
    "Date input, Date picker",
    "Date; chọn khoảng thì là hai ngày from, to",
    <span key="c">
      <C>onValueChange</C>, trả <C>undefined</C> khi xoá
    </span>,
    <C key="e">null</C>,
  ],
  [
    "Calendar",
    <span key="v">
      <C>selected</C>, Date
    </span>,
    <span key="c">
      <C>onSelect</C>, trả <C>undefined</C> khi bỏ chọn
    </span>,
    <C key="e">null</C>,
  ],
  [
    "Time picker",
    <span key="v">
      Giờ dạng <C>{'"09:30"'}</C>
    </span>,
    <C key="c">onValueChange</C>,
    <C key="e">null</C>,
  ],
  [
    "Time slot picker",
    "Date, giờ bắt đầu của khung đã chọn",
    <C key="c">onValueChange</C>,
    <C key="e">null</C>,
  ],
  ["Tag input", "Mảng chữ", <C key="c">onValueChange</C>, <C key="e">[]</C>],
  [
    "Color input, Color picker",
    "Mã màu dạng chữ",
    <C key="c">onValueChange</C>,
    "Đặt sẵn một màu",
  ],
  [
    "Fill picker, Gradient picker, Image fill picker",
    "Đối tượng, xem trang của từng component",
    <C key="c">onValueChange</C>,
    "Đặt sẵn một kiểu nền",
  ],
  [
    "Wheel picker",
    <span key="v">
      Chữ, đặt ở từng <C>WheelPickerColumn</C>
    </span>,
    <C key="c">onValueChange</C>,
    "Đặt sẵn một mục",
  ],
  [
    "File upload, Image upload",
    "Không có: bạn giữ tệp",
    <span key="c">
      <C>onFilesChange</C>, <C>onFileSelect</C>
    </span>,
    <C key="e">[]</C>,
  ],
] satisfies [string, ...React.ReactNode[]][]

const PLACES = [
  ["Select", "SelectTrigger", ""],
  [
    "Combobox",
    "ComboboxInput, ComboboxChipsInput hoặc ComboboxTrigger, tuỳ bạn dùng phần nào",
    "",
  ],
  ["Inline field có danh sách", "InlineFieldSelectTrigger", ""],
  ["Wheel picker", "WheelPicker, khung chứa các cột", ""],
  ["Mọi ô còn lại", "Cùng chỗ với value", ""],
] as const

const ERRORS = `import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export function EmailField({ errors }: { errors: string[] }) {
  return (
    <Field invalid={errors.length > 0}>
      <FieldLabel>Email</FieldLabel>
      <Input type="email" name="email" />
      <FieldError errors={errors} />
    </Field>
  )
}`

const READABLE = `"use client"

import * as React from "react"

/** Như <form>. Còn ô có chữ không đọc được thì đưa con trỏ về ô đó, chưa gọi onSubmit. */
export function ReadableForm({
  onSubmit,
  ...props
}: React.ComponentProps<"form">) {
  return (
    <form
      noValidate
      {...props}
      onSubmit={(event) => {
        const wrong = event.currentTarget.querySelectorAll<HTMLInputElement>(
          "input[aria-invalid=true]"
        )
        const box = Array.from(wrong).find(
          (input) => input.validity.customError
        )
        if (!box) return onSubmit?.(event)
        event.preventDefault()
        box.focus()
      }}
    />
  )
}`

const LINK = "text-brand-secondary underline underline-offset-2"
const LIST = "flex list-disc flex-col gap-xs pl-xl text-sm text-secondary"

export default function FormsPage() {
  return (
    <DocsPage path="/docs/forms">
      <header className="flex max-w-prose flex-col gap-md">
        <h1 className="text-display-sm font-semibold">Forms</h1>
        <p className="text-md text-tertiary">
          Ô nhập của Healing UI dùng được với form của trình duyệt, Server
          Action và các thư viện form. Cách nối giống nhau ở mọi loại ô: Field
          giữ nhãn và câu lỗi, ô giữ giá trị.
        </p>
        <PageActions />
      </header>

      <Section
        id="base-ui-form"
        title="Không cần thư viện"
        note="Form của Base UI kiểm khi gửi, đưa con trỏ tới ô sai đầu tiên và gom giá trị của mọi ô. Component đã dựa trên Base UI nên không phải cài thêm gì."
      >
        <div className="rounded-xl border border-secondary p-2xl tablet:p-4xl">
          <BookingForm />
        </div>
        <PackageCommand command="shadcn@latest add @healing/button @healing/date-picker @healing/field @healing/input @healing/select @healing/switch" />
        <CodeBlock code={demoSource("booking-form", "forms")} />
        <PropsTable
          caption="Việc của Form và Field"
          rows={FORM_PROPS}
          heads={["Prop", "Lo việc gì"]}
        />
        <p className="text-sm text-tertiary">
          Mỗi loại ô gửi đi giá trị gì: bảng{" "}
          <Link href="/docs/components/field#api-reference" className={LINK}>
            Form nhận gì
          </Link>{" "}
          ở trang Field.
        </p>
      </Section>

      <Section
        id="server-action"
        title="Server Action"
        note="useActionState giữ kết quả của lần gửi trước, Form đưa từng câu lỗi về đúng ô theo name."
      >
        <CodeBlock code={ACTION} />
        <ul className={LIST}>
          <li>
            Form kiểm ở trình duyệt trước, còn ô sai thì action chưa chạy.
            FieldError để trống hiện câu của trình duyệt hoặc câu của máy chủ,
            tuỳ lỗi nào đang có.
          </li>
          <li>
            Còn lỗi thì trả lại <C>values</C> và đặt vào <C>defaultValue</C>:
            React cho form về giá trị đầu mỗi khi action chạy xong, kể cả khi
            action trả về lỗi. Quên bước này thì người dùng mất hết những gì vừa
            nhập.
          </li>
          <li>
            Gửi xong thì không trả <C>values</C>: form về trống, sẵn sàng cho
            lần sau.
          </li>
          <li>
            Ô ngày gửi đi chữ như <C>{'"2026-10-08"'}</C>. Trả lại cho{" "}
            <C>defaultValue</C> thì đổi thành Date trước, thêm giờ để không lệch
            một ngày vì múi giờ: <C>{'new Date("2026-10-08T00:00")'}</C>.
          </li>
        </ul>
      </Section>

      <Section
        id="libraries"
        title="Dùng thư viện form"
        note="Đáng dùng khi form có hàng thêm bớt, ô này phụ thuộc ô kia, nhiều bước, hoặc đã có schema dùng chung với máy chủ."
      >
        <StackedTable
          caption="So ba thư viện form"
          columns={[
            { head: "Thư viện", className: "font-medium" },
            { head: "Hợp khi", className: "text-secondary" },
            {
              head: "Schema",
              className:
                "text-secondary max-tablet:before:text-tertiary max-tablet:before:content-['Schema:_']",
            },
            {
              head: "Con trỏ tới ô sai đầu tiên",
              className:
                "text-secondary max-tablet:before:text-tertiary max-tablet:before:content-['Con_trỏ_tới_ô_sai:_']",
            },
          ]}
          rows={LIBRARIES.map(({ name, href, fits, schema, focus }) => [
            name,
            <Link key="name" href={href} className={LINK}>
              {name}
            </Link>,
            fits,
            schema,
            focus,
          ])}
        />
      </Section>

      <Section
        id="wiring"
        title="Nối từng loại ô"
        note="Dùng cho cả ba thư viện, và cho form bạn tự giữ giá trị bằng useState."
      >
        <StackedTable
          caption="Cách nối từng loại ô với giá trị của form"
          columns={WIRING_COLUMNS}
          rows={WIRING.map(([name, ...cells]) => [name, name, ...cells])}
        />
        <h3 className="text-md font-semibold">Chỗ đặt ref và onBlur</h3>
        <p className="text-sm text-tertiary">
          Thư viện dùng <C>ref</C> để đưa con trỏ tới ô sai, <C>onBlur</C> để
          biết người dùng đã rời ô. Hai thứ này đặt ở phần người dùng bấm vào.
        </p>
        <PropsTable
          caption="Chỗ đặt ref và onBlur"
          rows={PLACES}
          heads={["Ô nhập", "Đặt ref, onBlur ở"]}
          prose
        />
        <ul className={LIST}>
          <li>
            Ô có <C>onValueChange</C> thì truyền từng prop, đừng rải cả{" "}
            <C>{"{...field}"}</C>: <C>onChange</C> đi kèm sẽ nhận sự kiện của
            phần tử bên trong, ghi đè giá trị vừa chọn.
          </li>
          <li>
            Nhãn, câu gợi ý và câu lỗi tự nối với ô: không phải đặt <C>id</C>,{" "}
            <C>htmlFor</C> hay <C>aria-describedby</C>.
          </li>
        </ul>
      </Section>

      <Section
        id="errors"
        title="Hiện lỗi"
        note="Đặt invalid trên Field là đủ: viền đỏ, aria-invalid và màu của dòng lỗi theo cùng."
      >
        <CodeBlock code={ERRORS} />
        <ul className={LIST}>
          <li>
            <C>errors</C> nhận chuỗi, đối tượng có <C>message</C> và chỗ trống (
            <C>null</C>, <C>undefined</C>), nên đưa thẳng lỗi của thư viện vào
            được. Một câu thì là một dòng, từ hai câu thì thành danh sách, câu
            trùng nhau hiện một lần.
          </li>
          <li>
            Field có <C>{"invalid={false}"}</C> thì chưa hiện lỗi, kể cả khi{" "}
            <C>errors</C> đã có: dùng khi muốn chờ người dùng rời ô.
          </li>
          <li>
            Dòng gợi ý (FieldDescription) nhường chỗ cho dòng lỗi. Muốn giữ cả
            hai: <C>keepDescription</C>.
          </li>
        </ul>
      </Section>

      <Section
        id="unreadable"
        title="Chữ gõ không đọc được"
        note="Date input, Time picker và Color input đọc giá trị từ chữ gõ vào. Gõ sai thì ô đỏ viền và nêu cách gõ đúng ngay khi rời ô."
      >
        <ul className={LIST}>
          <li>
            Form của Base UI và form của trình duyệt tự dừng lại, đưa con trỏ về
            ô đó.
          </li>
          <li>
            Thư viện form chỉ biết giá trị: ngày, giờ gõ sai là ô trống, mã màu
            gõ sai là màu cũ. Thẻ form có <C>noValidate</C>, như trong mẫu của
            ba thư viện, thì vẫn gửi đi. Thay thẻ đó bằng <C>ReadableForm</C>{" "}
            dưới đây, giữ nguyên <C>onSubmit</C>.
          </li>
          <li>
            Number input, Slider field không cần: chữ không phải số thì ô về lại
            số trước đó.
          </li>
        </ul>
        <CodeBlock code={READABLE} />
      </Section>

      <Section
        id="disabled"
        title="Khoá ô"
        note="Đặt disabled trên Field để khoá cả nhãn lẫn ô; trên FieldSet để khoá cả nhóm."
      >
        <ul className={LIST}>
          <li>
            Đặt <C>disabled</C> riêng ở ô thì ô mờ đi mà nhãn vẫn đậm.
          </li>
          <li>
            Ô đang khoá không gửi giá trị, như ô của trình duyệt. TanStack Form
            và Formisch giữ giá trị riêng nên vẫn đưa vào kết quả.
          </li>
          <li>
            Đang gửi thì không cần khoá: <C>loading</C> trên Button chặn gửi lần
            hai, cả khi bấm nút lẫn khi bấm Enter trong ô.
          </li>
        </ul>
      </Section>

      <Section
        id="blur"
        title="Khi nào tính là đã rời ô"
        note="onBlur chạy một lần, khi con trỏ rời hẳn cả component."
      >
        <ul className={LIST}>
          <li>
            Đi giữa các ngôi sao, các ô số của mã một lần, các nút trong một
            nhóm: chưa tính là rời.
          </li>
          <li>
            Danh sách, lịch, bảng màu đang mở: chưa tính là rời, kể cả khi con
            trỏ nằm trong phần nổi.
          </li>
          <li>
            Password input, Search bar, Tag input: tính theo ô gõ, vì nút hiện
            mật khẩu, nút xoá chỉ là phần phụ.
          </li>
        </ul>
      </Section>

      <Section
        id="reset"
        title="Nhập lại"
        note={
          'Nút type="reset", form.reset() và React sau mỗi action: mọi ô về giá trị đầu, câu lỗi mất theo.'
        }
      >
        <ul className={LIST}>
          <li>
            Ô bạn không giữ giá trị thì về <C>defaultValue</C> đang có. Ô bạn
            giữ bằng <C>value</C> thì bạn đưa về, trong <C>onReset</C> của form.
          </li>
          <li>
            Như ô của trình duyệt, nhập lại không gọi <C>onValueChange</C>.
          </li>
          <li>
            Dùng thư viện form thì vẫn là nút <C>{'type="reset"'}</C>, thêm hàm
            nhập lại của thư viện vào <C>onReset</C>. Nút của trình duyệt bỏ cả
            chữ đang gõ dở, thư viện đưa giá trị về.
          </li>
          <li>
            Lỗi từ máy chủ còn lại chừng nào giá trị bị từ chối còn trong ô.
          </li>
        </ul>
      </Section>

      <Section
        id="shadcn"
        title="So với shadcn"
        note="Cùng cách ghép Field, ô nhập và FieldError. Bốn chỗ dưới đây khác."
      >
        <ul className={LIST}>
          <li>
            <C>invalid</C> trên Field thay cho <C>data-invalid</C> trên Field và{" "}
            <C>aria-invalid</C> trên từng ô.
          </li>
          <li>
            Mọi loại ô nhận <C>ref</C> và <C>onBlur</C>. Bên shadcn, mẫu của
            Select, Radio group, Checkbox và Switch không truyền hai thứ này,
            nên con trỏ không tới được các ô đó khi có lỗi.
          </li>
          <li>
            Mọi ô về giá trị đầu khi form nhập lại. Component gốc của Base UI
            giữ nguyên giá trị đang hiện.
          </li>
          <li>
            <C>errors</C> của FieldError nhận cả chuỗi, không phải đổi thành đối
            tượng có <C>message</C>.
          </li>
        </ul>
      </Section>
    </DocsPage>
  )
}
