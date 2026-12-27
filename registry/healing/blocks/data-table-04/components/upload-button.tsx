import * as React from "react"
import CloudUploadIcon from "@healing-icons/react/outline/cloud-upload"

import { Button } from "@/registry/healing/ui/button"

/** Nút mở hộp chọn tệp của máy, chọn được nhiều tệp một lần. */
export function UploadButton({
  onUpload,
}: {
  onUpload: (files: readonly File[]) => void
}) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  return (
    <>
      <input
        ref={inputRef}
        type="file"
        multiple
        hidden
        onChange={(event) => {
          onUpload([...(event.target.files ?? [])])
          // Xoá giá trị để chọn lại đúng tệp vừa rồi vẫn nhận.
          event.target.value = ""
        }}
      />
      <Button
        size="sm"
        iconLeading={<CloudUploadIcon />}
        onClick={() => inputRef.current?.click()}
      >
        Upload
      </Button>
    </>
  )
}
