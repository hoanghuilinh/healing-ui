import Link from "next/link"

import { Section } from "@/components/DocSection"
import { PageActions } from "@/components/PageActions"
import { TypeSample } from "@/components/TypeSample"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/typography")

const SAMPLE = "Healing UI giúp designer và dev dùng chung một nguồn"
// Cỡ rất lớn: mẫu ngắn, vừa một dòng cả ở điện thoại. Cỡ còn lại viết cả câu và cho xuống dòng, thấy được cao dòng.
const SHORT: Record<string, string> = {
  "text-display-8xl": "Aa",
  "text-display-7xl": "Aa",
  "text-display-6xl": "Aa",
  "text-display-5xl": "Aa Ăă",
  "text-display-4xl": "Aa Ăă Ơơ",
  "text-display-3xl": "Aa Ăă Ơơ",
}

// Viết đủ tên class để Tailwind quét được (không ghép chuỗi).
const DISPLAY = [
  ["text-display-8xl", "text-display-8xl font-semibold"],
  ["text-display-7xl", "text-display-7xl font-semibold"],
  ["text-display-6xl", "text-display-6xl font-semibold"],
  ["text-display-5xl", "text-display-5xl font-semibold"],
  ["text-display-4xl", "text-display-4xl font-semibold"],
  ["text-display-3xl", "text-display-3xl font-semibold"],
  ["text-display-2xl", "text-display-2xl font-semibold"],
  ["text-display-xl", "text-display-xl font-semibold"],
  ["text-display-lg", "text-display-lg font-semibold"],
  ["text-display-md", "text-display-md font-semibold"],
  ["text-display-sm", "text-display-sm font-semibold"],
  ["text-display-xs", "text-display-xs font-semibold"],
] as const
const TEXT = [
  ["text-xl", "text-xl"],
  ["text-lg", "text-lg"],
  ["text-md", "text-md"],
  ["text-sm", "text-sm"],
  ["text-xs", "text-xs"],
  ["text-xxs", "text-xxs"],
] as const
const WEIGHTS = [
  ["font-light", "font-light"],
  ["font-normal", "font-normal"],
  ["font-medium", "font-medium"],
  ["font-semibold", "font-semibold"],
  ["font-bold", "font-bold"],
] as const

function Group({
  id,
  title,
  note,
  rows,
}: {
  id: string
  title: string
  note: string
  rows: readonly (readonly [string, string])[]
}) {
  return (
    <Section id={id} title={title} note={note}>
      <ul className="flex flex-col gap-xl">
        {rows.map(([label, cls]) => (
          <TypeSample
            key={label}
            label={label}
            className={cls}
            text={SHORT[label] ?? SAMPLE}
          />
        ))}
      </ul>
    </Section>
  )
}

export default function TypographyPage() {
  return (
    <div className="flex flex-col gap-6xl py-7xl print:py-0">
      <header className="flex flex-col gap-md">
        <h1 className="text-display-sm font-semibold">Typography</h1>
        <p className="max-w-(--paragraph-max-width) text-tertiary">
          Cỡ chữ và cao dòng theo collection 6. Typography, gắn 5. Breakpoint
          nên cỡ display đổi theo màn hình: số px bên trái đọc từ trình duyệt.
          Font theo text style Figma: Inter cho chữ, Geist Mono cho mã. Chữ
          nghiêng phải nạp thêm, xem{" "}
          <Link
            href="/docs/installation#italic"
            className="text-brand-secondary underline underline-offset-2"
          >
            Installation
          </Link>
          .
        </p>
        <PageActions />
      </header>
      <Group
        id="display"
        title="Display"
        note="Tiêu đề lớn, trang marketing. Mẫu ở đậm semibold. Từ 36 px trở lên chữ khít lại (letter-spacing -2%, cỡ rất lớn tới -4%) như text style Figma; cỡ chữ và độ khít đổi theo breakpoint."
        rows={DISPLAY}
      />
      <Group
        id="text"
        title="Text"
        note="Chữ giao diện và đoạn văn."
        rows={TEXT}
      />
      <Group
        id="weight"
        title="Độ đậm"
        note="Mẫu ở cỡ text-md."
        rows={WEIGHTS.map(([l, c]) => [l, `text-md ${c}`] as const)}
      />
      <Section id="mono" title="Mã">
        <ul className="flex flex-col gap-xl">
          <TypeSample
            label="font-mono text-sm"
            className="font-mono text-sm"
            text="pnpm tokens:build --gradient-brand-600-500-90deg"
          />
        </ul>
      </Section>
    </div>
  )
}
