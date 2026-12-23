// Tệp vừa chọn hoặc dán vào ô soạn tin. url là blob URL của trình duyệt: khi nối máy chủ, tải tệp lên rồi thay bằng địa chỉ thật.

export type PickedFile = {
  name: string
  size: string
  kind: "image" | "video" | "file"
  url: string
}

function formatSize(bytes: number) {
  const mb = bytes / 1024 ** 2
  return mb >= 1
    ? `${mb.toFixed(1)} MB`
    : `${Math.max(1, Math.round(bytes / 1024))} KB`
}

function kindOf(type: string): PickedFile["kind"] {
  if (type.startsWith("image/")) return "image"
  if (type.startsWith("video/")) return "video"
  return "file"
}

export function pickFiles(files: Iterable<File>): PickedFile[] {
  return Array.from(files, (file) => ({
    name: file.name,
    size: formatSize(file.size),
    kind: kindOf(file.type),
    url: URL.createObjectURL(file),
  }))
}

/** Tin đang soạn: chữ và tệp đính kèm. */
export type Draft = { text: string; files: readonly PickedFile[] }

export const EMPTY_DRAFT: Draft = { text: "", files: [] }
