import type { Metadata } from "next"
import { ArrowRightIcon, PlusIcon, TrashIcon } from "@healing-icons/react"

import { Button } from "@/registry/healing/ui/button"
import { buttonVariants } from "@/registry/healing/ui/button-variants"

export const metadata: Metadata = { title: "Button" }

const FIGMA =
  "https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=3287-427074"

const ON_SURFACE = [
  ["primary", "Hành động chính; mỗi màn hình một nút."],
  [
    "primary-neutral",
    "Nhấn mạnh như primary nhưng màu trung tính, tự đảo theo chế độ sáng tối.",
  ],
  ["secondary", "Hành động phụ mặc định."],
  ["secondary-brand", "Hành động phụ có nhấn theo thương hiệu."],
  ["secondary-subtle", "Hành động phụ nhẹ, không viền."],
  ["tertiary", "Hành động ít quan trọng, dạng ghost."],
  ["tertiary-brand", 'Ghost màu brand: thanh công cụ, "Xem tất cả".'],
  ["elevated", "Nút trắng nổi trên bản đồ, canvas, nội dung cuộn."],
] as const

const DANGER = ["primary", "secondary", "secondary-subtle", "tertiary"] as const
const SIZES = ["2xs", "xs", "sm", "md", "lg", "xl"] as const

const PROPS = [
  [
    "hierarchy",
    "primary · primary-neutral · secondary · secondary-brand · secondary-subtle · tertiary · tertiary-brand · elevated · glass · overlay · overlay-light · overlay-ghost",
    "primary",
  ],
  [
    "tone",
    "default · danger (chỉ primary, secondary, secondary-subtle, tertiary)",
    "default",
  ],
  ["size", "2xs · xs · sm · md · lg · xl", "md (Figma 2xs)"],
  ["iconLeading, iconTrailing", "ReactNode: truyền icon là hiện", "không có"],
  ["loading", "boolean: spinner, chặn bấm, vẫn giữ focus", "false"],
  ["loadingLabel", "string: chữ khi loading, cũng là tên đọc", '"Loading..."'],
  ["showLoadingText", "boolean: false thì chỉ còn spinner", "true"],
  ["disabled", "boolean", "false"],
  ["type", '"button" · "submit" · "reset"', '"button"'],
] as const

const INSTALL = `// components.json: khai báo registry @healing (một lần)
"registries": { "@healing": "https://healing-ui.vercel.app/r/{name}.json" }

// cài Button (kèm token và cn)
npx shadcn add @healing/button

/* app/globals.css: import token sau tailwindcss */
@import "tailwindcss";
@import "../styles/healing/tokens.css";`

const CODE = `import { Button } from "@/components/ui/button"
import { TrashIcon } from "@healing-icons/react"

<Button hierarchy="secondary" tone="danger" iconLeading={<TrashIcon />}>
  Delete project
</Button>`

function Section({
  id,
  title,
  note,
  children,
}: {
  id: string
  title: string
  note?: string
  children: React.ReactNode
}) {
  return (
    <section className="flex flex-col gap-xl" aria-labelledby={id}>
      <div className="flex flex-col gap-xs">
        <h2 id={id} className="text-lg font-semibold">
          {title}
        </h2>
        {note ? <p className="text-sm text-tertiary">{note}</p> : null}
      </div>
      {children}
    </section>
  )
}

export default function ButtonPage() {
  return (
    <div className="flex flex-col gap-6xl py-7xl">
      <header className="flex flex-col gap-md">
        <div className="flex flex-wrap items-center gap-md">
          <h1 className="text-display-sm font-semibold">Button</h1>
          <span className="rounded-full border border-success-subtle bg-success-primary px-md py-xxs text-sm font-medium text-success-primary">
            Stable
          </span>
        </div>
        <p className="max-w-prose text-md text-tertiary">
          Nút bấm cho hành động. Điều hướng sang trang khác dùng Link; đóng lớp
          phủ dùng Close button; nút chỉ có icon dùng Icon button. Tên khác:
          Button (shadcn, Base UI).
        </p>
        <p className="text-sm text-tertiary">
          Nguồn:{" "}
          <a
            className="text-brand-secondary underline underline-offset-2"
            href={FIGMA}
          >
            Button trong Figma
          </a>
          . Kích thước mặc định trong code là{" "}
          <code className="font-mono">md</code> (Figma để 2xs vì kéo từ Assets
          ra).
        </p>
      </header>

      <Section
        id="hierarchy"
        title="Hierarchy"
        note="Rê chuột, nhấn và dùng phím Tab để xem hover, active, focus."
      >
        <ul className="grid gap-xl tablet:grid-cols-2">
          {ON_SURFACE.map(([h, note]) => (
            <li key={h} className="flex flex-col items-start gap-sm">
              <Button hierarchy={h} iconLeading={<PlusIcon />}>
                New project
              </Button>
              <p className="text-sm text-tertiary">
                <code className="font-mono text-secondary">{h}</code>: {note}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="on-media"
        title="Trên ảnh, video, nội dung cuộn"
        note="overlay mặc định cho mọi ảnh; overlay-light cho ảnh sáng; overlay-ghost chỉ trên lớp phủ tối có sẵn; glass cho thanh nổi trên nội dung cuộn."
      >
        <div className="grid gap-xl tablet:grid-cols-2">
          <div className="flex flex-wrap items-center gap-md rounded-xl bg-(image:--gradient-neutral-900-600-45deg) p-3xl">
            <Button hierarchy="overlay" iconLeading={<PlusIcon />}>
              overlay
            </Button>
            <Button hierarchy="overlay-ghost">overlay-ghost</Button>
          </div>
          <div className="flex flex-wrap items-center gap-md rounded-xl bg-(image:--gradient-neutral-50-200-180deg) p-3xl">
            <Button hierarchy="overlay-light" iconLeading={<PlusIcon />}>
              overlay-light
            </Button>
            <Button hierarchy="glass">glass</Button>
          </div>
        </div>
      </Section>

      <Section
        id="tone"
        title="Tone danger"
        note="Hành động phá huỷ. Nhãn nói rõ hậu quả, lặp lại động từ của tiêu đề hộp thoại."
      >
        <div className="flex flex-wrap items-center gap-md">
          {DANGER.map((h) => (
            <Button
              key={h}
              hierarchy={h}
              tone="danger"
              iconLeading={<TrashIcon />}
            >
              Delete
            </Button>
          ))}
        </div>
      </Section>

      <Section
        id="size"
        title="Size"
        note="Cùng chiều cao với Input, Select cùng size. Full-width chỉ dùng từ md trở lên."
      >
        <div className="flex flex-wrap items-end gap-md">
          {SIZES.map((s) => (
            <Button
              key={s}
              size={s}
              hierarchy="secondary"
              iconTrailing={<ArrowRightIcon />}
            >
              {s}
            </Button>
          ))}
        </div>
      </Section>

      <Section
        id="state"
        title="Disabled, loading"
        note="disabled chỉ khi điều kiện chưa đủ và có lý do ở gần nút. loading vẫn giữ focus, tên đọc là loadingLabel."
      >
        <div className="flex flex-wrap items-center gap-md">
          <Button disabled>Save changes</Button>
          <Button hierarchy="secondary" disabled>
            Cancel
          </Button>
          <Button loading>Save changes</Button>
          <Button hierarchy="secondary" loading loadingLabel="Saving...">
            Save changes
          </Button>
          <Button
            hierarchy="secondary"
            loading
            showLoadingText={false}
            loadingLabel="Saving"
          >
            Save
          </Button>
        </div>
      </Section>

      <Section
        id="radius-mode"
        title="Mode ultra-rounded"
        note='Đặt data-radius="ultra-rounded" trên khung chứa: mọi nút bên trong thành hình viên thuốc (token --button-radius-* đổi thành 9999px). Thẻ, hộp thoại không đổi.'
      >
        <div
          data-radius="ultra-rounded"
          className="flex flex-wrap items-center gap-md"
        >
          <Button iconLeading={<PlusIcon />}>New project</Button>
          <Button hierarchy="secondary">Cancel</Button>
          <Button
            hierarchy="secondary"
            tone="danger"
            iconLeading={<TrashIcon />}
          >
            Delete
          </Button>
        </div>
      </Section>

      <Section
        id="link"
        title="Link có hình nút"
        note="Base UI không cho Button render thành thẻ a. Dùng buttonVariants trên thẻ a."
      >
        <div>
          <a
            href="#hierarchy"
            className={buttonVariants({ hierarchy: "secondary" })}
          >
            <span className="px-xxs">Xem các hierarchy</span>
          </a>
        </div>
      </Section>

      <Section
        id="install"
        title="Cài đặt"
        note="Cài Button kéo theo token CSS (styles/healing) và hàm cn biết tên token. Font Inter nạp qua next/font với variable --font-inter."
      >
        <pre
          tabIndex={0}
          className="overflow-x-auto rounded-lg bg-secondary p-xl font-mono text-sm text-secondary"
        >
          <code>{INSTALL}</code>
        </pre>
      </Section>

      <Section id="usage" title="Cách dùng">
        <pre
          tabIndex={0}
          className="overflow-x-auto rounded-lg bg-secondary p-xl font-mono text-sm text-secondary"
        >
          <code>{CODE}</code>
        </pre>
        <div tabIndex={0} className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Props của Button</caption>
            <thead className="text-tertiary">
              <tr className="border-b border-secondary">
                <th scope="col" className="py-sm pr-xl font-medium">
                  Prop
                </th>
                <th scope="col" className="py-sm pr-xl font-medium">
                  Giá trị
                </th>
                <th scope="col" className="py-sm font-medium">
                  Mặc định
                </th>
              </tr>
            </thead>
            <tbody>
              {PROPS.map(([name, values, def]) => (
                <tr key={name} className="border-b border-secondary align-top">
                  <td className="py-sm pr-xl font-mono text-primary">{name}</td>
                  <td className="py-sm pr-xl text-secondary">{values}</td>
                  <td className="py-sm font-mono text-secondary">{def}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="a11y" title="Trợ năng">
        <ul className="flex list-disc flex-col gap-xs pl-xl text-sm text-secondary">
          <li>
            Thẻ button, mặc định type=&quot;button&quot; để không tự gửi form;
            nút gửi form ghi type=&quot;submit&quot;.
          </li>
          <li>Enter, Space kích hoạt. Focus ring hiện khi dùng bàn phím.</li>
          <li>
            loading: aria-busy, vẫn giữ focus, tên đọc đổi thành loadingLabel.
          </li>
          <li>
            Icon chỉ để trang trí (ẩn với trình đọc màn hình); tên nút là chữ
            hiển thị.
          </li>
          <li>active chỉ là phản hồi khi nhấn; nút bật tắt dùng Toggle.</li>
        </ul>
      </Section>
    </div>
  )
}
