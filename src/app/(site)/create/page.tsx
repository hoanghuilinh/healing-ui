import {
  Archivo,
  Bricolage_Grotesque,
  Fraunces,
  M_PLUS_2,
  Mona_Sans,
  Onest,
  TASA_Orbiter,
} from "next/font/google"

import { ThemeCreator } from "@/components/ThemeCreator"
import { pageMetadata } from "@/lib/page-metadata"
import { CONTAINER } from "@/lib/site"
import { cn } from "@/registry/healing/lib/utils"

export const metadata = pageMetadata(
  "/create",
  "Create",
  "Chọn màu, bo góc và font, xem trước ngay trên component thật, rồi chép mã chủ đề vào dự án."
)

// Font của các bộ data-font, chỉ dùng ở trang này: preload tắt để trình duyệt chỉ tải bộ đang chọn.
// Onest và TASA Orbiter chưa có chữ Việt trên Google Fonts. Allo không có trên Google Fonts nên không có ở đây.
const mPlus = M_PLUS_2({
  subsets: ["latin", "vietnamese"],
  variable: "--font-m-plus-2",
  preload: false,
})
const tasa = TASA_Orbiter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-tasa-orbiter",
  preload: false,
  // Next không có số đo của font này để chỉnh cỡ font tạm: không tắt thì mỗi lần build lại in một cảnh báo.
  adjustFontFallback: false,
})
const mona = Mona_Sans({
  subsets: ["latin", "vietnamese"],
  variable: "--font-mona-sans",
  preload: false,
})
const archivo = Archivo({
  subsets: ["latin", "vietnamese"],
  variable: "--font-archivo",
  preload: false,
})
const fraunces = Fraunces({
  subsets: ["latin", "vietnamese"],
  variable: "--font-fraunces",
  preload: false,
})
const onest = Onest({
  subsets: ["latin", "latin-ext"],
  variable: "--font-onest",
  preload: false,
})
const bricolage = Bricolage_Grotesque({
  subsets: ["latin", "vietnamese"],
  variable: "--font-bricolage-grotesque",
  preload: false,
})
const FONTS = [mPlus, tasa, mona, archivo, fraunces, onest, bricolage].map(
  (font) => font.variable
)

// Công cụ tạo theme (CLAUDE.md A12): chọn 5 trục chủ đề, xem trước, chép mã.
export default function CreatePage() {
  return (
    <div className={cn(CONTAINER, FONTS, "flex flex-col gap-6xl py-6xl")}>
      <header className="flex flex-col gap-md">
        <h1 className="text-display-sm font-semibold">Create</h1>
        <p className="max-w-(--paragraph-max-width) text-tertiary">
          Chọn màu, bo góc và font, xem trước ngay, rồi chép mã vào dự án. Đường
          link của trang giữ lựa chọn của bạn để gửi cho người khác.
        </p>
      </header>
      <ThemeCreator />
    </div>
  )
}
