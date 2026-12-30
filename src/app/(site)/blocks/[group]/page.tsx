import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import ArrowLeftIcon from "@healing-icons/react/outline/arrow-left"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"

import { BlockDisplay } from "@/components/BlockDisplay"
import { InstallFirst } from "@/components/DocSection"
import { BLOCK_GROUPS } from "@/lib/blocks"
import { pageMetadata } from "@/lib/page-metadata"
import { CONTAINER } from "@/lib/site"
import { cn } from "@/registry/healing/lib/utils"

type Props = { params: Promise<{ group: string }> }

export const dynamicParams = false
export function generateStaticParams() {
  return BLOCK_GROUPS.map(({ slug }) => ({ group: slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { group } = await params
  const found = BLOCK_GROUPS.find(({ slug }) => slug === group)
  if (!found) return {}
  return pageMetadata(
    `/blocks/${group}`,
    `${found.title} blocks`,
    `${found.blocks.length} block ${found.title} dựng từ component Healing UI. Mỗi block xem được ở ba cỡ màn hình, có mã và lệnh cài.`
  )
}

const LINK =
  "inline-flex min-h-11 items-center gap-md rounded-sm text-sm font-semibold text-secondary outline-none hover:text-primary focus-visible:shadow-focus-ring [&_svg]:size-5"

// Một nhóm block: xem trước theo bề ngang màn hình và mã của từng block; cuối trang sang nhóm kế.
export default async function BlockGroupPage({ params }: Props) {
  const { group } = await params
  const at = BLOCK_GROUPS.findIndex(({ slug }) => slug === group)
  if (at < 0) notFound()
  const { title, blocks } = BLOCK_GROUPS[at]
  const previous = BLOCK_GROUPS[at - 1]
  const next = BLOCK_GROUPS[at + 1]
  return (
    <div className={cn(CONTAINER, "flex flex-col gap-6xl py-6xl")}>
      <link rel="alternate" type="text/markdown" href={`/blocks/${group}.md`} />
      <header className="flex flex-col items-start gap-md">
        <Link href="/blocks" className={LINK}>
          <ArrowLeftIcon aria-hidden="true" />
          Mọi nhóm
        </Link>
        <h1 className="text-display-sm font-semibold">{title}</h1>
        <p className="text-tertiary">
          {blocks.length} block. Mỗi block xem được ở ba cỡ màn hình, có mã và
          lệnh cài.
        </p>
        <InstallFirst />
      </header>
      {blocks.map((block) => (
        <BlockDisplay key={block.name} block={block} />
      ))}
      <nav
        aria-label="Nhóm trước, nhóm sau"
        className="flex flex-wrap justify-between gap-xl border-t border-secondary pt-3xl"
      >
        {previous && (
          <Link href={`/blocks/${previous.slug}`} className={LINK}>
            <ArrowLeftIcon aria-hidden="true" />
            {previous.title}
          </Link>
        )}
        {next && (
          <Link href={`/blocks/${next.slug}`} className={cn(LINK, "ms-auto")}>
            {next.title}
            <ArrowRightIcon aria-hidden="true" />
          </Link>
        )}
      </nav>
    </div>
  )
}
