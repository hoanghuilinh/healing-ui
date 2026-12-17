"use client"

import * as React from "react"
import { ArrowUpRightIcon } from "@healing-icons/react"

import { CodeBlock } from "@/components/DocSection"
import type { Block } from "@/lib/blocks"
import { cn } from "@/registry/healing/lib/utils"
import { Link } from "@/registry/healing/ui/link"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/healing/ui/tabs"
import { ToggleGroup, ToggleGroupItem } from "@/registry/healing/ui/toggle-group"

// Khung xem một block như shadcn Blocks: tab Xem trước (iframe /view/<tên>, đổi bề ngang Desktop, Tablet, Mobile)
// và Mã (từng file của block); lệnh cài ở dưới (PackageCommand do trang truyền vào).

const VIEWPORTS = {
  desktop: { label: "Desktop", width: "100%" },
  tablet: { label: "Tablet", width: "768px" },
  mobile: { label: "Mobile", width: "393px" },
} as const
type Viewport = keyof typeof VIEWPORTS

export type BlockFile = { path: string; code: string }

export function BlockViewer({ block, files, install }: { block: Block; files: readonly BlockFile[]; install: React.ReactNode }) {
  const [viewport, setViewport] = React.useState<Viewport>("desktop")
  const [file, setFile] = React.useState(files[0]?.path ?? "")
  const current = files.find((f) => f.path === file) ?? files[0]
  const headingId = `${block.name}-title`
  return (
    <section aria-labelledby={headingId} data-slot="block-viewer" data-block={block.name} className="flex scroll-mt-20 flex-col gap-xl" id={block.name}>
      <Tabs defaultValue="preview" className="gap-xl">
        <div className="flex flex-wrap items-center gap-x-2xl gap-y-md">
          <div className="mr-auto flex min-w-0 basis-full flex-col gap-xs desktop:basis-auto">
            <h3 id={headingId} className="text-lg font-semibold">
              <a href={`#${block.name}`} className="hover:underline">
                {block.title}
              </a>
            </h3>
            <p className="text-sm text-tertiary">{block.description}</p>
          </div>
          <TabsList type="track-compact" size="sm" aria-label={`${block.title}: xem`} className="w-auto">
            <TabsTrigger value="preview">Xem trước</TabsTrigger>
            <TabsTrigger value="code">Mã</TabsTrigger>
          </TabsList>
          <ToggleGroup
            value={[viewport]}
            onValueChange={(v) => v[0] && setViewport(v[0] as Viewport)}
            aria-label="Bề ngang khung xem"
            className="hidden tablet:flex"
          >
            {(Object.keys(VIEWPORTS) as Viewport[]).map((v) => (
              <ToggleGroupItem key={v} value={v}>
                {VIEWPORTS[v].label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <Link href={`/view/${block.name}`} target="_blank" size="sm" iconTrailing={<ArrowUpRightIcon aria-hidden />} newTabLabel="(mở tab mới)">
            Mở riêng
          </Link>
        </div>
        <TabsContent value="preview">
          <div className="flex justify-center overflow-hidden rounded-xl border border-secondary bg-secondary">
            <iframe
              src={`/view/${block.name}`}
              title={`${block.title}: xem trước`}
              loading="lazy"
              style={{ width: VIEWPORTS[viewport].width }}
              className={cn("h-[900px] max-w-full bg-primary", viewport !== "desktop" && "border-x border-secondary")}
            />
          </div>
        </TabsContent>
        <TabsContent value="code">
          <div className="flex flex-col gap-md">
            {files.length > 1 ? (
              <ToggleGroup value={[current.path]} onValueChange={(v) => v[0] && setFile(v[0])} aria-label="File">
                {files.map((f) => (
                  <ToggleGroupItem key={f.path} value={f.path} className="font-mono">
                    {f.path}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            ) : null}
            {current ? <CodeBlock code={current.code} /> : null}
          </div>
        </TabsContent>
      </Tabs>
      {install}
    </section>
  )
}
