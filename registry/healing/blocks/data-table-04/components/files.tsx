import type { FilterField } from "@/registry/healing/blocks/filter-bar-01/components/filter-rules"
import { getFileFormat } from "@/registry/healing/ui/file-type-icon"

// Tệp mẫu và các trường lọc. Thay bằng dữ liệu thật: giữ kiểu FileItem, hoặc đổi các cột trong files-table.tsx.

export type FileItem = {
  id: string
  name: string
  folder: string
  /** Số byte. */
  size: number
  kind: string
  owner: string
  updated: Date
}

const EXTENSIONS: Record<string, string> = {
  Document: "pdf doc docx txt md ppt pptx",
  Spreadsheet: "xls xlsx csv",
  Image: "jpg jpeg png webp gif svg avif heic",
  Design: "fig ai psd indd aep",
  Video: "mp4 mov webm avi mkv",
  Audio: "mp3 wav aac flac ogg m4a",
}

/** Loại tệp theo đuôi; đuôi lạ là "Other". */
export function kindOf(name: string) {
  const format = getFileFormat(name)
  const found = Object.entries(EXTENSIONS).find(([, formats]) =>
    formats.split(" ").includes(format)
  )
  return found?.[0] ?? "Other"
}

export const KINDS = [...Object.keys(EXTENSIONS), "Other"]
export const OWNERS = [
  "You",
  "Candice Wu",
  "Demi Wilkinson",
  "Drew Cano",
  "Lana Steiner",
  "Phoenix Baker",
]

/** Các trường của ngăn lọc. */
export const FILE_FIELDS: readonly FilterField[] = [
  { id: "kind", label: "Type", type: "options", options: KINDS },
  { id: "owner", label: "Owner", type: "options", options: OWNERS },
  { id: "megabytes", label: "Size (MB)", type: "number" },
]

export const MB = 1024 ** 2

// Tên, thư mục, dung lượng (MB); mới nhất trước.
const SAMPLES: readonly (readonly [string, string, number])[] = [
  ["Launch plan.docx", "Launch", 0.4],
  ["Homepage redesign.fig", "Website", 18.1],
  ["Launch video.mp4", "Launch", 120],
  ["Q4 report.pdf", "Finance", 2.4],
  ["Hero photo.jpg", "Website", 4.8],
  ["Podcast intro.mp3", "Podcast", 3.2],
  ["Logo motion.aep", "Brand", 36.5],
  ["Budget 2026.xlsx", "Finance", 0.6],
  ["Brand guidelines.pdf", "Brand", 12.7],
  ["Onboarding flow.fig", "Product", 9.6],
  ["Press kit.zip", "Launch", 48],
  ["Customer interviews.mp3", "Research", 62.3],
  ["Survey results.csv", "Research", 1.1],
  ["Team photo.jpg", "People", 6.4],
  ["Product tour.mp4", "Product", 86.2],
  ["Icon set.svg", "Brand", 0.2],
  ["Usability report.pdf", "Research", 5.3],
  ["Pricing page.fig", "Website", 7.9],
  ["Release notes.md", "Product", 0.1],
  ["Office tour.mov", "People", 210],
  ["Job posts.docx", "People", 0.3],
  ["Social templates.psd", "Brand", 54.8],
  ["Episode 12.mp3", "Podcast", 41.6],
  ["Ad banners.png", "Launch", 2.9],
  ["Forecast.xlsx", "Finance", 0.8],
  ["Design tokens.json", "Product", 0.1],
  ["Case study.pdf", "Marketing", 3.7],
  ["Newsletter 24.docx", "Marketing", 0.5],
  ["Event booth.ai", "Marketing", 22.4],
  ["Webinar.mp4", "Marketing", 164],
  ["Sales deck.pptx", "Marketing", 11.2],
  ["Episode 11.mp3", "Podcast", 39.8],
  ["Contract template.docx", "Finance", 0.2],
  ["Mobile app.fig", "Product", 25.3],
  ["Illustrations.ai", "Brand", 31.7],
  ["Interview notes.txt", "Research", 0.1],
]

export const FILES: readonly FileItem[] = SAMPLES.map(
  ([name, folder, size], i) => ({
    id: `f${i + 1}`,
    name,
    folder,
    size: Math.round(size * 1024) * 1024, // tròn KB
    kind: kindOf(name),
    owner: OWNERS[(i * 5) % OWNERS.length]!,
    updated: new Date(2026, 0, 6 - i * 4),
  })
)
