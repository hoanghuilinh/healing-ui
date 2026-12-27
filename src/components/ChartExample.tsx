"use client"

import type { ReactNode } from "react"
import Code2Icon from "@healing-icons/react/outline/code-2"

import { CodeBlock } from "@/components/DocSection"
import { PackageCommand } from "@/components/PackageCommand"
import { Button } from "@/registry/healing/ui/button"
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/healing/ui/dialog"

/** Một biểu đồ mẫu ở /charts: nút Xem mã mở hộp thoại có lệnh cài và mã đầy đủ. */
export function ChartExample({
  slug,
  title,
  code,
  children,
}: {
  slug: string
  title: string
  code: string
  children: ReactNode
}) {
  // Lệnh cài lấy từ chính các import của mẫu.
  const parts = [
    ...new Set(
      [...code.matchAll(/components\/ui\/([\w-]+)"/g)].map(
        (m) => `@healing/${m[1]}`
      )
    ),
  ]
  return (
    // Hai thẻ cùng hàng cao bằng nhau.
    <div
      data-chart={slug}
      className="flex h-full flex-col gap-md [&>[data-slot=chart-card]]:flex-1"
    >
      <div className="flex items-center justify-between gap-md">
        <p className="text-sm text-tertiary">{title}</p>
        <Dialog>
          <DialogTrigger
            render={
              <Button
                size="sm"
                hierarchy="tertiary"
                iconLeading={<Code2Icon />}
                aria-label={`Xem mã: ${title}`}
              />
            }
          >
            Xem mã
          </DialogTrigger>
          <DialogContent size="xl">
            <DialogHeader>
              <DialogTitle>{title}</DialogTitle>
              <DialogDescription>
                Cài component, chép mã rồi thay số liệu của bạn.
              </DialogDescription>
            </DialogHeader>
            <DialogBody className="flex min-w-0 flex-col gap-xl">
              <PackageCommand
                command={`shadcn@latest add ${parts.join(" ")}`}
              />
              <CodeBlock code={code} />
            </DialogBody>
          </DialogContent>
        </Dialog>
      </div>
      {children}
    </div>
  )
}
