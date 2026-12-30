import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { CompanyLogoDemo, ProfilePhotoDemo, StatusDemo } from "@/components/ImageUploadDemos"
import { docMetadata } from "@/lib/page-metadata"
import { IMAGE_UPLOAD_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata = docMetadata("/docs/components/image-upload")

const PROPS = [
  ["alignment", "vertical (ảnh căn đầu khối chữ) · horizontal (căn giữa dọc)", "vertical"],
  ["title, description", "tiêu đề Text md Semibold, mô tả Text sm text-tertiary", ""],
  ["src, alt", "ảnh hiện tại; không có thì hình người giữ chỗ", ""],
  ["shape", "circle (ảnh đại diện) · rounded (logo)", "circle"],
  ["uploading", "nút Upload loading, aria-busy trên ảnh, đọc Uploading...", "false"],
  ["error", "dòng lỗi có icon, role alert, nối aria-describedby với nút Upload", ""],
  ["onFileSelect", "(file: File) khi chọn tệp; ứng dụng tự kiểm dung lượng, kích thước", ""],
  ["onRemove", "có thì hiện nút Remove khi đã có ảnh", ""],
  ["accept", "kiểu tệp nhận", '"image/*"'],
  ["uploadLabel, removeLabel, uploadingLabel", "chữ trên nút; lỗi mạng đổi uploadLabel thành Try again", '"Upload", "Remove", "Uploading..."'],
  ["disabled", "khoá hai nút", "false"],
  ["aria-label", "tên của cả nhóm khi không có title", ""],
] as const

const CODE = `"use client"

import * as React from "react"
import { ImageUpload } from "@/components/ui/image-upload"

export function ProfilePhoto() {
  const [src, setSrc] = React.useState<string>()

  return (
    <ImageUpload
      title="Ảnh đại diện"
      description="PNG, JPG hoặc SVG, tối đa 2 MB."
      src={src}
      alt="Ảnh đại diện hiện tại"
      onFileSelect={(file) => setSrc(URL.createObjectURL(file))}
      onRemove={() => setSrc(undefined)}
    />
  )
}`

const COMPOSITION = `ImageUpload (alignment, status qua src, uploading, error)
├── Avatar 3xl (ảnh hoặc hình giữ chỗ)
└── khối chữ
    ├── title, description
    ├── dòng lỗi
    └── nút Upload · Remove`

const COMPARE: readonly ComparisonItem[] = [
  ["image-upload", "một ảnh có xem trước: ảnh đại diện, logo."],
  ["file-upload", "nhiều tệp bất kỳ, kéo thả vào vùng tải, danh sách tiến độ từng tệp."],
  ["avatar", "chỉ hiện ảnh, không đổi được."],
]

export default function ImageUploadPage() {
  return (
    <ComponentDoc
      slug="image-upload"
      status="Stable"
      figmaNodeId="13781-94629"
      description={<p>Tải ảnh đại diện hoặc logo: ảnh xem trước bên trái, tiêu đề, mô tả và nút Upload, Remove bên phải.</p>}
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Cả khối là role group, tên từ title. Nút Upload mở hộp chọn tệp (input file ẩn); Tab đi qua Upload rồi Remove. Trong Field, nút Upload nhận nhãn, gợi ý và lỗi.</li>
          <li>Ảnh có alt; ảnh chỉ để trang trí cạnh tiêu đề thì để alt rỗng.</li>
          <li>Đang tải: aria-busy trên ảnh, vùng aria-live đọc &quot;Uploading...&quot;.</li>
          <li>Lỗi: icon kèm chữ, role alert, nối aria-describedby với nút Upload. Chữ lỗi nêu nguyên nhân và cách sửa.</li>
        </>
      }
      comparison={<ComparisonList current="image-upload" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="profile-photo" title="Ảnh đại diện" note="Ảnh lớn hơn 2 MB báo lỗi; tải giả lập 1,5 giây.">
            <ProfilePhotoDemo />
          </Section>
          <Section level={3} id="company-logo" title="Logo công ty" note="alignment horizontal, shape rounded, không có chữ.">
            <CompanyLogoDemo />
          </Section>
          <Section level={3} id="status" title="Trạng thái" note="empty, uploading, uploaded, error như Figma.">
            <StatusDemo />
          </Section>
        </>
      }
      api={[{ name: "ImageUpload", rows: PROPS }]}
      shadcnMap={IMAGE_UPLOAD_SHADCN_MAP}
      shadcnDiff={<li>shadcn không có. Tên theo Figma Image upload.</li>}
      figmaDiff={
        <>
          <li>status là kết quả của src, uploading, error (không là prop riêng).</li>
          <li>showTitle, showDescription là có hay không có title, description.</li>
        </>
      }
    />
  )
}
