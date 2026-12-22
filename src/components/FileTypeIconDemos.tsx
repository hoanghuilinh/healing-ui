import { FileTypeIcon } from "@/registry/healing/ui/file-type-icon"

const FORMATS = [
  "pdf",
  "docx",
  "txt",
  "xlsx",
  "csv",
  "pptx",
  "png",
  "svg",
  "mp3",
  "mp4",
  "zip",
  "html",
  "js",
  "json",
  "key",
]
const GLYPHS = [
  "image",
  "folder",
  "video",
  "play",
  "audio",
  "pdf",
  "document",
  "spreadsheet",
  "code",
] as const
const VARIANTS = ["default", "gray", "solid"] as const
const FILES = [
  { name: "Project brief.pdf", meta: "1.2 MB" },
  { name: "Budget 2027.xlsx", meta: "320 KB" },
  { name: "Launch video.mp4", meta: "48 MB" },
]

export function FileTypeIconFormatsDemo() {
  return (
    <div className="flex flex-wrap gap-xl">
      {FORMATS.map((f) => (
        <FileTypeIcon key={f} format={f} aria-label={f.toUpperCase()} />
      ))}
    </div>
  )
}

export function FileTypeIconVariantsDemo() {
  return (
    <div className="flex flex-col gap-2xl">
      {VARIANTS.map((variant) => (
        <div key={variant} className="flex flex-wrap items-center gap-xl">
          <FileTypeIcon variant={variant} format="pdf" size="sm" />
          <FileTypeIcon variant={variant} format="pdf" />
          <FileTypeIcon variant={variant} format="xlsx" />
          <FileTypeIcon variant={variant} format="pptx" />
          <FileTypeIcon variant={variant} glyph="image" />
          <FileTypeIcon variant={variant} glyph="code" />
          <FileTypeIcon variant={variant} />
        </div>
      ))}
    </div>
  )
}

export function FileTypeIconGlyphDemo() {
  return (
    <div className="flex flex-wrap gap-xl">
      {GLYPHS.map((g) => (
        <FileTypeIcon key={g} glyph={g} aria-label={g} />
      ))}
    </div>
  )
}

export function FileTypeIconListDemo() {
  return (
    <ul className="flex w-full max-w-90 flex-col gap-xl">
      {FILES.map((f) => (
        <li key={f.name} className="flex items-center gap-lg">
          <FileTypeIcon format={f.name} />
          <span className="min-w-0">
            <span className="block truncate text-sm font-medium text-secondary">
              {f.name}
            </span>
            <span className="block text-sm text-tertiary">{f.meta}</span>
          </span>
        </li>
      ))}
    </ul>
  )
}
