"use client"

import * as React from "react"

import { ImageUpload } from "@/registry/healing/ui/image-upload"

const MAX = 2 * 1024 * 1024

/** Ảnh đại diện: chọn ảnh, giả lập tải 1,5 giây, kiểm dung lượng, gỡ ảnh. */
export function ProfilePhotoDemo() {
  const [src, setSrc] = React.useState<string | undefined>("/examples/avatar-1.svg")
  const [uploading, setUploading] = React.useState(false)
  const [error, setError] = React.useState<string>()
  return (
    <ImageUpload
      className="max-w-146"
      title="Ảnh đại diện"
      description="PNG, JPG hoặc SVG, tối đa 2 MB. Ảnh vuông hiển thị đẹp nhất."
      src={src}
      alt="Ảnh đại diện hiện tại"
      uploading={uploading}
      error={error}
      onFileSelect={(file) => {
        if (file.size > MAX) {
          setError("Ảnh phải nhỏ hơn 2 MB. Chọn ảnh khác.")
          return
        }
        setError(undefined)
        setUploading(true)
        setTimeout(() => {
          setSrc(URL.createObjectURL(file))
          setUploading(false)
        }, 1500)
      }}
      onRemove={() => setSrc(undefined)}
    />
  )
}

/** Logo công ty: Avatar bo góc, hàng gọn không có chữ. */
export function CompanyLogoDemo() {
  const [src, setSrc] = React.useState<string | undefined>()
  return (
    <ImageUpload
      alignment="horizontal"
      shape="rounded"
      src={src}
      alt="Logo công ty"
      aria-label="Logo công ty"
      onFileSelect={(file) => setSrc(URL.createObjectURL(file))}
      onRemove={() => setSrc(undefined)}
    />
  )
}

/** Bốn trạng thái của Figma: empty, uploading, uploaded, error. */
export function StatusDemo() {
  const common = { title: "Title", description: "Description text goes here. It can wrap onto more lines when it needs more room.", className: "max-w-146" }
  return (
    <div className="flex w-full flex-col gap-4xl">
      <ImageUpload {...common} />
      <ImageUpload {...common} uploading />
      <ImageUpload {...common} src="/examples/avatar-2.svg" alt="" onRemove={() => {}} />
      <ImageUpload {...common} error="Image must be under 2 MB. Choose a smaller file." />
    </div>
  )
}
