import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"

// File type icon theo Figma 4916:411695 (docs/mapping/file-type-icon.md).
// Một component vẽ bằng SVG và chữ thay cho 60 hình: đuôi tệp quyết nhãn và màu.
// A11y (Figma): đứng cạnh tên tệp thì là hình trang trí (mặc định aria-hidden); đứng một mình thì truyền aria-label.

type FileTypeIconVariant = "default" | "gray" | "solid"
type FileTypeIconSize = "sm" | "md"
type FileTypeIconGlyph =
  | "image"
  | "folder"
  | "video"
  | "play"
  | "audio"
  | "pdf"
  | "document"
  | "spreadsheet"
  | "code"
type FileTypeIconColor =
  | "brand"
  | "red"
  | "orange"
  | "yellow"
  | "green"
  | "teal"
  | "blue"
  | "indigo"
  | "purple"
  | "fuchsia"
  | "pink"
  | "gray"

// Chữ trắng 9 đến 10 px trên nền màu: bậc 700 cho cam, xanh lá, vàng để đủ tương phản 4,5:1 (Figma solid dùng 600).
const COLOR: Record<FileTypeIconColor, string> = {
  brand: "text-(--color-bg-brand-solid) forced-colors:text-(--color-blue-600)",
  red: "text-(--color-red-600)",
  orange: "text-(--color-orange-700)",
  yellow: "text-(--color-yellow-700)",
  green: "text-(--color-green-700)",
  teal: "text-(--color-sky-700)",
  blue: "text-(--color-blue-600)",
  indigo: "text-(--color-indigo-600)",
  purple: "text-(--color-purple-600)",
  fuchsia: "text-(--color-fuchsia-600)",
  pink: "text-(--color-pink-600)",
  gray: "text-(--color-neutral-600)",
}

// Hình ở kiểu default nằm trên nền trang: nền tối dùng bậc 400 để đủ thấy (3:1).
const GLYPH_TONE: Record<FileTypeIconColor, string> = {
  brand:
    "text-[light-dark(var(--color-fg-brand-primary),var(--color-blue-400))]",
  red: "text-[light-dark(var(--color-red-600),var(--color-red-400))]",
  orange: "text-[light-dark(var(--color-orange-700),var(--color-orange-400))]",
  yellow: "text-[light-dark(var(--color-yellow-700),var(--color-yellow-400))]",
  green: "text-[light-dark(var(--color-green-700),var(--color-green-400))]",
  teal: "text-[light-dark(var(--color-sky-700),var(--color-sky-400))]",
  blue: "text-[light-dark(var(--color-blue-600),var(--color-blue-400))]",
  indigo: "text-[light-dark(var(--color-indigo-600),var(--color-indigo-400))]",
  purple: "text-[light-dark(var(--color-purple-600),var(--color-purple-400))]",
  fuchsia:
    "text-[light-dark(var(--color-fuchsia-600),var(--color-fuchsia-400))]",
  pink: "text-[light-dark(var(--color-pink-600),var(--color-pink-400))]",
  gray: "text-[light-dark(var(--color-neutral-600),var(--color-neutral-400))]",
}

// Màu theo loại tệp (Figma color=auto).
const FORMATS: [FileTypeIconColor, string][] = [
  ["brand", "img jpg jpeg png webp tiff gif svg eps avif heic fig"],
  ["red", "pdf"],
  ["blue", "doc docx psd mp4 avi mkv mpeg mov webm"],
  ["green", "csv xls xlsx"],
  ["orange", "ppt pptx ai"],
  ["fuchsia", "indd"],
  ["purple", "aep"],
  ["pink", "mp3 wav aac flac ogg m4a"],
  ["indigo", "html css rss sql xml js jsx ts tsx json java py md exe dmg"],
  ["gray", "txt rtf zip rar 7z gz"],
]
const FORMAT_COLOR = new Map(
  FORMATS.flatMap(([color, list]) =>
    list.split(" ").map((ext) => [ext, color] as const)
  )
)

const GLYPH_COLOR: Record<FileTypeIconGlyph, FileTypeIconColor> = {
  image: "brand",
  folder: "brand",
  video: "blue",
  play: "blue",
  audio: "pink",
  pdf: "red",
  document: "blue",
  spreadsheet: "green",
  code: "indigo",
}

// Nét của Figma "Icon wrap" 18 × 18 (nét 1,5); pdf là hình tô.
const GLYPH: Record<FileTypeIconGlyph, { x: number; y: number; d: string }> = {
  image: {
    x: 1.43,
    y: 2.25,
    d: "M12.06 4.5C13.31 4.5 14.31 3.49 14.31 2.25C14.31 1 13.31 0 12.06 0C10.82 0 9.81 1 9.81 2.25C9.81 3.49 10.82 4.5 12.06 4.5ZM5.08 5.17L0.62 11.61C0.19 12.22 -0.01 12.53 0 12.78C0.01 13 0.11 13.21 0.29 13.34C0.49 13.49 0.86 13.5 1.6 13.5L12.81 13.5L7.05 5.17C6.72 4.69 6.55 4.45 6.35 4.37C6.16 4.29 5.96 4.29 5.78 4.37C5.57 4.45 5.41 4.69 5.08 5.17ZM12.81 13.5L13.57 13.5C14.3 13.5 14.66 13.5 14.86 13.34C15.04 13.21 15.15 13.01 15.16 12.79C15.18 12.54 14.97 12.24 14.57 11.63L12.31 8.24C11.98 7.74 11.81 7.49 11.6 7.40C11.42 7.33 11.21 7.33 11.03 7.40C10.82 7.49 10.65 7.74 10.31 8.24L9.76 9.08",
  },
  folder: {
    x: 1.5,
    y: 2.25,
    d: "M0 3L11.39 3C12.66 3 13.29 3 13.77 3.24C14.19 3.46 14.53 3.8 14.75 4.22C14.99 4.7 15 5.33 15 6.60L15 9.89C15 11.16 14.99 11.79 14.75 12.27C14.53 12.69 14.19 13.03 13.77 13.25C13.29 13.49 12.66 13.5 11.39 13.5L3.6 13.5C2.33 13.5 1.7 13.49 1.22 13.25C0.8 13.03 0.46 12.69 0.24 12.27C0 11.79 0 11.16 0 9.89L0 3ZM8.25 3L7.41 1.32C7.17 0.84 7.05 0.6 6.87 0.42C6.71 0.27 6.52 0.15 6.31 0.08C6.07 0 5.8 0 5.26 0L2.4 0C1.55 0 1.13 0 0.81 0.16C0.53 0.3 0.3 0.53 0.16 0.81C0 1.13 0 1.55 0 2.40L0 3",
  },
  video: {
    x: 1.5,
    y: 1.5,
    d: "M0 3.59C0 2.33 0 1.7 0.24 1.22C0.46 0.8 0.8 0.46 1.22 0.24C1.7 0 2.33 0 3.59 0L11.39 0C12.66 0 13.29 0 13.77 0.24C14.19 0.46 14.53 0.8 14.75 1.22C14.99 1.7 14.99 2.33 14.99 3.59L14.99 11.39C14.99 12.66 14.99 13.29 14.75 13.77C14.53 14.19 14.19 14.53 13.77 14.75C13.29 14.99 12.66 14.99 11.39 14.99L3.59 14.99C2.33 14.99 1.7 14.99 1.22 14.75C0.8 14.53 0.46 14.19 0.24 13.77C0 13.29 0 12.66 0 11.39L0 3.59ZM0 7.49L14.99 7.49M0 3.74L3.74 3.74M11.24 3.74L14.99 3.74M0 11.24L3.74 11.24M11.24 11.24L14.99 11.24M3.74 14.99L3.74 0M11.24 14.99L11.24 0",
  },
  play: {
    x: 1.5,
    y: 1.5,
    d: "M7.49 14.99C11.64 14.99 14.99 11.64 14.99 7.49C14.99 3.35 11.64 0 7.49 0C3.35 0 0 3.35 0 7.49C0 11.64 3.35 14.99 7.49 14.99ZM5.62 5.22C5.62 4.86 5.62 4.68 5.69 4.58C5.76 4.5 5.86 4.44 5.97 4.43C6.09 4.42 6.24 4.52 6.54 4.71L10.08 6.99C10.35 7.16 10.48 7.24 10.52 7.35C10.56 7.44 10.56 7.55 10.52 7.64C10.48 7.75 10.35 7.83 10.08 8.00L6.54 10.28C6.24 10.47 6.09 10.57 5.97 10.56C5.86 10.55 5.76 10.49 5.69 10.41C5.62 10.31 5.62 10.13 5.62 9.77L5.62 5.22 Z",
  },
  audio: {
    x: 1.35,
    y: 2.4,
    d: "M4.5 11.10L4.5 2.37C4.5 2 4.49 1.82 4.56 1.68C4.62 1.55 4.71 1.44 4.83 1.36C4.96 1.27 5.14 1.24 5.5 1.18L12.1 0.08C12.58 0 12.82 -0.03 13.01 0.03C13.17 0.09 13.31 0.21 13.4 0.36C13.5 0.53 13.5 0.78 13.5 1.27L13.5 9.60M2.25 13.35C3.49 13.35 4.5 12.34 4.5 11.10C4.5 9.86 3.49 8.85 2.25 8.85C1 8.85 0 9.86 0 11.10C0 12.34 1 13.35 2.25 13.35ZM11.25 11.85C12.49 11.85 13.5 10.84 13.5 9.60C13.5 8.36 12.49 7.35 11.25 7.35C10 7.35 9 8.36 9 9.60C9 10.84 10 11.85 11.25 11.85 Z",
  },
  pdf: {
    x: 0,
    y: 0.26,
    d: "M14.7 10.08C13.58 10.08 12.18 10.27 11.72 10.34C9.81 8.36 9.27 7.23 9.15 6.93C9.32 6.5 9.89 4.89 9.97 2.82C10.01 1.79 9.79 1.01 9.32 0.52C8.85 0.03 8.28 0 8.12 0C7.54 0 6.58 0.28 6.58 2.23C6.58 3.91 7.37 5.7 7.58 6.16C6.44 9.49 5.21 11.77 4.95 12.24C0.35 13.97 0 15.64 0 16.12C0 16.97 0.6 17.48 1.62 17.48C4.09 17.48 6.34 13.33 6.71 12.61C8.47 11.91 10.82 11.48 11.41 11.38C13.13 13.01 15.11 13.44 15.93 13.44C16.55 13.44 17.99 13.44 17.99 11.95C17.99 10.57 16.22 10.08 14.7 10.08ZM14.58 11.06C15.92 11.06 16.27 11.5 16.27 11.73C16.27 11.88 16.22 12.36 15.5 12.36C14.86 12.36 13.75 11.98 12.66 11.18C13.12 11.12 13.79 11.06 14.58 11.06ZM8.05 0.94C8.17 0.94 8.25 0.98 8.31 1.07C8.7 1.61 8.39 3.35 8.01 4.71C7.65 3.54 7.38 1.75 7.76 1.12C7.83 1 7.92 0.94 8.05 0.94ZM7.4 11.36C7.88 10.39 8.42 8.96 8.72 8.16C9.31 9.15 10.1 10.07 10.56 10.56C9.13 10.86 8.05 11.16 7.4 11.36ZM0.95 16.25C0.92 16.21 0.92 16.13 0.94 16.03C0.99 15.83 1.38 14.84 4.16 13.60C3.76 14.23 3.14 15.12 2.45 15.79C1.97 16.24 1.6 16.47 1.34 16.47C1.25 16.47 1.12 16.44 0.95 16.25 Z",
  },
  document: {
    x: 0.9,
    y: 4.5,
    d: "M0 0L16.2 0M0 3.60L16.2 3.60M0 7.20L16.2 7.20M0 10.80L12.6 10.8",
  },
  spreadsheet: {
    x: 0.9,
    y: 4.5,
    d: "M0 5.40L16.2 5.40M0 5.40L0 0L5.4 0M0 5.40L0 10.80L5.4 10.80M16.2 5.40L16.2 10.80L5.4 10.80M16.2 5.40L16.2 0L5.4 0M5.4 0L5.4 10.8",
  },
  code: {
    x: 1.5,
    y: 2.25,
    d: "M11.24 10.5L14.99 6.75L11.24 3M3.74 3L0 6.75L3.74 10.5M8.99 0L5.99 13.5",
  },
}

/** Lấy đuôi từ tên tệp hoặc đuôi: "report.pdf", ".PDF", "pdf" đều ra "pdf". */
function getFileFormat(input: string) {
  return input.trim().split(".").pop()!.toLowerCase()
}

type FileTypeIconProps = Omit<
  React.ComponentProps<"span">,
  "children" | "color"
> & {
  /** Đuôi hoặc tên tệp, ví dụ "pdf", "report.pdf": hiện nhãn PDF, màu theo loại; đuôi lạ là màu xám, tối đa 4 chữ. */
  format?: string
  /** Hình thay cho nhãn chữ (Figma simple-*). Không có format và glyph thì là trang trống. */
  glyph?: FileTypeIconGlyph
  /** default: trang viền, nhãn màu · gray: trang xám · solid: trang màu. Mặc định default. */
  variant?: FileTypeIconVariant
  /** sm 32 (danh sách dày) · md 40. Mặc định md. */
  size?: FileTypeIconSize
  /** Đổi màu tự chọn theo loại tệp. variant gray không dùng màu. */
  color?: FileTypeIconColor
}

/** Icon loại tệp (Figma File type icon). */
function FileTypeIcon({
  format,
  glyph,
  variant = "default",
  size = "md",
  color,
  className,
  "aria-label": ariaLabel,
  ...props
}: FileTypeIconProps) {
  const ext = format ? getFileFormat(format) : ""
  const label = glyph ? "" : ext.slice(0, 4).toUpperCase()
  const tone =
    color ??
    (glyph
      ? GLYPH_COLOR[glyph]
      : ext
        ? (FORMAT_COLOR.get(ext) ?? "gray")
        : "brand")
  const outlined = variant === "default"
  // Trang rộng 32; kiểu default có nhãn thì trang lùi phải 3 để nhãn chờm ra mép trái (Figma).
  const page = outlined && label ? 7 : 4
  const mark = glyph ? GLYPH[glyph] : null
  // Hình 18 ở kiểu default, 16 ở gray và solid.
  const markBox = outlined
    ? { x: 11, y: 15, scale: 1 }
    : { x: 12, y: 16, scale: 16 / 18 }
  return (
    <span
      data-slot="file-type-icon"
      data-variant={variant}
      data-size={size}
      role={ariaLabel ? "img" : undefined}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : true}
      className={cn(
        // Tương phản cao: giữ màu theo loại tệp, viền trang theo màu hệ thống.
        "relative inline-block shrink-0 forced-color-adjust-none select-none",
        size === "sm" ? "size-8" : "size-10",
        COLOR[tone],
        className
      )}
      {...props}
    >
      <svg viewBox="0 0 40 40" fill="none" aria-hidden className="size-full">
        <g transform={`translate(${page} 0)`}>
          {outlined ? (
            <g strokeWidth="1.5" className="stroke-(--color-border-primary)">
              <path
                d="M4 .75h16.2L31.25 11.8V36A3.25 3.25 0 0 1 28 39.25H4A3.25 3.25 0 0 1 .75 36V4A3.25 3.25 0 0 1 4 .75Z"
                className="fill-(--color-bg-primary)"
              />
              <path d="M20 1v7a4 4 0 0 0 4 4h7" />
            </g>
          ) : (
            <>
              <path
                d="M0 4a4 4 0 0 1 4-4h16l12 12v24a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V4Z"
                className={
                  variant === "gray"
                    ? "fill-(--color-bg-tertiary)"
                    : "fill-current"
                }
              />
              <path
                d="m20 0 12 12h-8a4 4 0 0 1-4-4V0Z"
                className={
                  variant === "gray"
                    ? "fill-(--color-bg-quaternary)"
                    : "fill-(--color-white)"
                }
                opacity={variant === "solid" ? 0.3 : undefined}
              />
            </>
          )}
        </g>
        {mark ? (
          <g
            transform={`translate(${markBox.x} ${markBox.y}) scale(${markBox.scale}) translate(${mark.x} ${mark.y})`}
            className={cn(
              outlined && GLYPH_TONE[tone],
              variant === "gray" && "text-secondary",
              variant === "solid" && "text-(--color-white)"
            )}
          >
            <path
              d={mark.d}
              {...(glyph === "pdf"
                ? { fill: "currentColor", fillRule: "evenodd" as const }
                : {
                    stroke: "currentColor",
                    strokeWidth: 1.5,
                    strokeLinecap: "round" as const,
                    strokeLinejoin: "round" as const,
                  })}
            />
          </g>
        ) : null}
      </svg>
      {label ? (
        <span
          aria-hidden
          className={cn(
            "absolute font-bold whitespace-nowrap",
            outlined
              ? cn(
                  "bg-[currentColor]",
                  size === "sm"
                    ? "top-3.5 left-px rounded-[2px] px-[2.4px] py-[1.6px] text-[8px]/[10px]"
                    : "top-4.5 left-px rounded-[2px] px-[3px] py-xxs text-[10px]/[12px]"
                )
              : cn(
                  "inset-x-0 text-center",
                  size === "sm"
                    ? "top-[18px] text-[7px]/[9px]"
                    : "top-[23px] text-[9px]/[11px]",
                  variant === "gray" ? "text-secondary" : "text-(--color-white)"
                )
          )}
        >
          <span className={outlined ? "text-(--color-white)" : undefined}>
            {label}
          </span>
        </span>
      ) : null}
    </span>
  )
}

export { FileTypeIcon, getFileFormat }
export type {
  FileTypeIconColor,
  FileTypeIconGlyph,
  FileTypeIconProps,
  FileTypeIconSize,
  FileTypeIconVariant,
}
