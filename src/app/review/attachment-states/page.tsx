"use client"

import Link from "next/link"
import * as React from "react"

import {
  Attachment,
  Attachments,
  type AttachmentProps,
} from "@/registry/healing/ui/attachment"
import { Button } from "@/registry/healing/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/healing/ui/dialog"

// Attachment khi đang tải lên, tải hỏng, mở xem trước. Test: tests/attachment-states.spec.ts.
const PHOTO = "/examples/sample-video-poster.jpg"
const NOT_A_PICTURE = "data:image/heic;base64,AAAA"
const REASON = "File is larger than 10 MB. Choose a smaller file."
const off = () => {}
// Máy chủ chưa cho biết tổng dung lượng: 0 chia 0.
const sent = { loaded: 0, total: 0 }

function Case({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <section data-case={name} className="flex flex-col gap-md">
      <h2 className="text-sm font-medium text-tertiary">{name}</h2>
      {children}
    </section>
  )
}

/** Một tệp đi qua các bước: ứng dụng (ở đây là hai nút bên dưới) quyết định khi nào hỏng, khi nào xong. */
function Flow({
  type,
  ...props
}: { type: "file" | "image" } & Partial<AttachmentProps>) {
  const [status, setStatus] =
    React.useState<AttachmentProps["status"]>("uploading")
  const [progress, setProgress] = React.useState(20)
  return (
    <>
      <Attachments aria-label={`Upload ${type}`}>
        <Attachment
          type={type}
          name={type === "image" ? "photo.jpg" : "report.pdf"}
          size="1.2 MB"
          src={type === "image" ? PHOTO : undefined}
          status={status}
          progress={progress}
          onRetry={() => {
            setProgress(0)
            setStatus("uploading")
          }}
          onRemove={off}
          {...props}
        />
      </Attachments>
      <div className="flex gap-md">
        <Button
          size="sm"
          hierarchy="secondary"
          onClick={() => setStatus("error")}
        >
          Fail {type}
        </Button>
        <Button
          size="sm"
          hierarchy="secondary"
          onClick={() => setStatus("complete")}
        >
          Finish {type}
        </Button>
      </div>
    </>
  )
}

/** Trình duyệt không mở được (ảnh HEIC trên Chrome), chưa có ảnh thu nhỏ, đổi qua lại giữa ảnh mở được và không. */
function NoPicture({ onOpen }: { onOpen: (name: string) => () => void }) {
  const [turn, setTurn] = React.useState(0)
  return (
    <>
      <Attachments aria-label="No picture">
        <Attachment
          type="image"
          name="IMG_2041.heic"
          src={NOT_A_PICTURE}
          onRemove={off}
        />
        <Attachment
          type="image"
          name="IMG_2042.heic"
          status="uploading"
          progress={40}
          onRemove={off}
        />
        <Attachment
          type="image"
          name="IMG_2043.heic"
          src={NOT_A_PICTURE}
          onOpen={onOpen("IMG_2043.heic")}
        />
        <Attachment
          type="image"
          name="IMG_2044.heic"
          src={NOT_A_PICTURE}
          status="error"
          onRetry={off}
          onRemove={off}
        />
        <Attachment
          type="image"
          name="Swapped"
          src={[PHOTO, NOT_A_PICTURE, undefined][turn % 3]}
          onRemove={off}
        />
      </Attachments>
      <Button
        size="sm"
        hierarchy="secondary"
        onClick={() => setTurn((n) => n + 1)}
      >
        Swap picture
      </Button>
    </>
  )
}

/** Mỗi trạng thái một thẻ, cùng một tên. */
function Row({ name, image }: { name: string; image?: boolean }) {
  const shared = {
    name,
    type: image ? ("image" as const) : ("file" as const),
    src: image ? PHOTO : undefined,
    size: "1.2 MB",
    onRemove: off,
    onRetry: off,
  }
  return (
    <Attachments aria-label={name}>
      <Attachment {...shared} />
      <Attachment {...shared} status="uploading" progress={64} />
      <Attachment {...shared} status="uploading" />
      <Attachment {...shared} status="error" />
      <Attachment {...shared} status="complete" />
    </Attachments>
  )
}

export default function AttachmentStatesReview() {
  const [opened, setOpened] = React.useState("")
  const [viewer, setViewer] = React.useState(false)
  const open = (name: string) => () => {
    setOpened(name)
    setViewer(true)
  }
  return (
    <div className="mx-auto flex max-w-200 flex-col gap-5xl p-3xl">
      <h1 className="text-lg font-semibold text-primary">Attachment states</h1>
      <Case name="file">
        <Row name="Quarterly report 2026.pdf" />
      </Case>
      <Case name="image">
        <Row name="Team photo.jpg" image />
      </Case>
      <Case name="short name">
        <Row name="a.md" />
      </Case>
      <Case name="own text">
        <Attachments>
          <Attachment
            name="market-research.pdf"
            status="uploading"
            statusText="Reading the file"
            onRemove={off}
          />
          <Attachment
            name="recording.mp4"
            status="error"
            statusText={REASON}
            onRetry={off}
            onRemove={off}
          />
          <Attachment
            type="image"
            name="Panorama of the bay.jpg"
            src={PHOTO}
            status="error"
            statusText={REASON}
            onRemove={off}
          />
          <Attachment name="notes" status="error" />
        </Attachments>
      </Case>
      <Case name="odd progress">
        <Attachments>
          <Attachment
            name="recording.mp4"
            status="uploading"
            progress={(sent.loaded / sent.total) * 100}
            onRemove={off}
          />
          <Attachment
            type="image"
            name="Panorama of the bay.jpg"
            src={PHOTO}
            status="uploading"
            progress={(sent.loaded / sent.total) * 100}
            onRemove={off}
          />
          <Attachment
            name="notes.md"
            status="uploading"
            progress={104}
            onRemove={off}
          />
        </Attachments>
      </Case>
      <Case name="no picture">
        <NoPicture onOpen={open} />
      </Case>
      <Case name="narrow">
        <div className="w-50">
          <Row name="Quarterly report 2026.pdf" />
        </div>
      </Case>
      <Case name="narrower than a card">
        <div className="w-40">
          <Attachments>
            <Attachment name="a.md" status="uploading" progress={64} />
            <Attachment name="a.md" status="error" />
          </Attachments>
        </div>
      </Case>
      <Case name="flow file">
        <Flow type="file" />
      </Case>
      <Case name="flow image">
        <Flow type="image" onOpen={open("photo.jpg")} />
      </Case>
      <Case name="open">
        <Attachments aria-label="Open with a button">
          <Attachment
            name="contract.docx"
            size="240 KB"
            onOpen={open("contract.docx")}
            onRemove={off}
          />
          <Attachment
            type="image"
            name="Product shot"
            src={PHOTO}
            onOpen={open("Product shot")}
            onRemove={off}
          />
        </Attachments>
        <Attachments aria-label="Open with a trigger">
          <Dialog>
            <Attachment
              name="summary.pdf"
              size="86 KB"
              render={<DialogTrigger />}
              onRemove={off}
            />
            <DialogContent>
              <DialogHeader>
                <DialogTitle>summary.pdf</DialogTitle>
              </DialogHeader>
            </DialogContent>
          </Dialog>
          <Attachment
            name="A page of this site with a rather long name.html"
            size="12 KB"
            render={<Link href="#next-link" />}
          />
          <Attachment
            type="image"
            name="Sent photo"
            src={PHOTO}
            render={<Link href="#sent-photo" />}
          />
        </Attachments>
        <Dialog open={viewer} onOpenChange={setViewer}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{opened}</DialogTitle>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </Case>
      <Case name="rtl">
        <div dir="rtl">
          <Row name="Quarterly report 2026.pdf" />
          <Row name="Team photo.jpg" image />
        </div>
      </Case>
    </div>
  )
}
