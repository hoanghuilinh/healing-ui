"use client"

import * as React from "react"

import { CodeBlock } from "@/components/DocSection"
import { Button } from "@/registry/healing/ui/button"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/registry/healing/ui/toggle-group"

type BlockFile = { path: string; code: string }

const read = new Map<string, Promise<readonly BlockFile[]>>()

/** Đổi import trong mã sang đường dẫn ở dự án của người cài, như lệnh cài của shadcn, để chép tay cũng chạy. */
const inProject = (code: string) =>
  code
    .replace(/@\/registry\/healing\/blocks\/[^/]+\//g, "@/")
    .replaceAll("@/registry/healing/ui/", "@/components/ui/")
    .replaceAll("@/registry/healing/", "@/")

/**
 * Mã các tệp của block, lấy từ tệp registry /r/<tên>.json (tệp mà lệnh cài đọc) khi có người muốn xem. Không kèm sẵn vào trang:
 * riêng nhóm Hero đã là 2 MB mã. Tải hỏng thì quên đi, lần gọi sau tải lại.
 */
export function readBlock(name: string) {
  const known = read.get(name)
  if (known) return known
  const files = fetch(`/r/${name}.json`).then(async (response) => {
    if (!response.ok) throw new Error(`/r/${name}.json: ${response.status}`)
    const item = (await response.json()) as {
      files: { path: string; content: string }[]
    }
    // Hiện đường dẫn trong block (page.tsx, components/…), kể cả tệp dùng chung từ block khác.
    return item.files.map(({ path, content }) => ({
      path: path.replace(/^registry\/healing\/blocks\/[^/]+\//, ""),
      code: inProject(content),
    }))
  })
  files.catch(() => read.delete(name))
  read.set(name, files)
  return files
}

/** Tab Mã của một block: chọn tệp, xem và chép mã. */
export function BlockCode({ name }: { name: string }) {
  const [files, setFiles] = React.useState<readonly BlockFile[]>([])
  const [failed, setFailed] = React.useState(false)
  const [tries, setTries] = React.useState(1)
  const [path, setPath] = React.useState<string>()
  const box = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    let gone = false
    readBlock(name).then(
      (files) => {
        if (gone) return
        // Nút Thử lại sắp biến mất: giữ focus ở khung này.
        if (box.current?.contains(document.activeElement)) box.current.focus()
        setFiles(files)
      },
      () => {
        if (!gone) setFailed(true)
      }
    )
    return () => {
      gone = true
    }
  }, [name, tries])

  const current = files.find((file) => file.path === path) ?? files[0]
  return (
    <div ref={box} tabIndex={-1} className="flex flex-col gap-md outline-none">
      {current ? (
        <>
          {files.length > 1 && (
            <ToggleGroup
              value={[current.path]}
              onValueChange={([next]) => next && setPath(next)}
              aria-label="Tệp"
            >
              {files.map((file) => (
                <ToggleGroupItem
                  key={file.path}
                  value={file.path}
                  className="font-mono"
                >
                  {file.path}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          )}
          <CodeBlock code={current.code} />
        </>
      ) : (
        <div className="flex flex-wrap items-center gap-xl">
          <p role="status" className="text-sm text-tertiary">
            {failed ? "Không tải được mã của block này." : "Đang tải mã…"}
            {failed &&
              process.env.NODE_ENV === "development" &&
              " Chạy pnpm registry:build một lần để có tệp này."}
          </p>
          {(failed || tries > 1) && (
            <Button
              size="sm"
              hierarchy="secondary"
              loading={!failed}
              loadingLabel="Đang tải"
              onClick={() => {
                setFailed(false)
                setTries(tries + 1)
              }}
            >
              Thử lại
            </Button>
          )}
        </div>
      )}
    </div>
  )
}
