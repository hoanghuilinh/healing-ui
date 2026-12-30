import NextLink from "next/link"
import ArrowUpRightIcon from "@healing-icons/react/outline/arrow-up-right"
import ChevronRightIcon from "@healing-icons/react/outline/chevron-right"
import PencilIcon from "@healing-icons/react/outline/pencil"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { LINK_SHADCN_MAP } from "@/lib/shadcn-map"
import { Link } from "@/registry/healing/ui/link"

export const metadata = docMetadata("/docs/components/link")

const LINK_PROPS = [
  ["href", "đích của liên kết; có href là thẻ a. Không có href (và không có render) là button type=\"button\" có hình Link", "không có"],
  ["size", "xs · sm · md: Text xs, sm, md Semibold; icon 16, 20, 20 px; cách icon 4, 4, 6 px", "sm"],
  ["hierarchy", "color (brand) · gray (liên kết phụ, footer) · white (trên nền màu đậm)", "color"],
  ["iconLeading", "icon trước chữ (ReactNode, icon HL)", "không có"],
  ["iconTrailing", "icon sau chữ", "không có"],
  ["disabled", "khoá: thẻ a bỏ href, có aria-disabled; button có disabled. Chữ text-disabled (white mờ 50%)", "false"],
  ["target, rel", "target=\"_blank\" tự thêm rel=\"noopener noreferrer\" và chữ đọc ẩn \"(opens in a new tab)\"", "không có"],
  ["newTabLabel", "chữ đọc thêm khi mở tab mới; \"\" để tắt", "\"(opens in a new tab)\""],
  ["render", "phần tử thay thẻ a, ví dụ Next Link: render={<NextLink href=\"/docs\" />}", "không có"],
] as const

const CODE = `import NextLink from "next/link"
import { Link } from "@/components/ui/link"

<Link href="/pricing">Xem bảng giá</Link>

// Dùng với Next Link
<Link render={<NextLink href="/docs" />}>Tài liệu</Link>

// Không có href: nút có hình Link
<Link onClick={() => console.log("Sửa")}>Edit</Link>`

const COMPARE: readonly ComparisonItem[] = [
  ["link", "điều hướng: sang trang, vị trí khác hoặc tải tệp. Luôn gạch chân."],
  ["button", "hành động: gửi form, mở dialog, xoá. Hành động nhẹ dùng Button tertiary."],
  ["breadcrumb", "chuỗi liên kết chỉ vị trí trang trong cấu trúc site."],
]

export default function LinkPage() {
  return (
    <ComponentDoc
      slug="link"
      status="Stable"
      figmaNodeId="15668-268"
      description={
        <p>
          Liên kết văn bản để điều hướng sang trang hoặc vị trí khác, trong câu hoặc đứng riêng. Luôn gạch chân để
          nhận ra không cần dựa vào màu.
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <li>Có href là thẻ a (role link): Enter mở. Không có href là button: Enter, Space chạy hành động.</li>
          <li>Tên nói rõ đích. &quot;Xem thêm&quot; lặp lại nhiều lần thì thêm aria-label đủ ngữ cảnh.</li>
          <li>target=&quot;_blank&quot; tự đọc thêm &quot;(opens in a new tab)&quot; và có rel=&quot;noopener noreferrer&quot;.</li>
          <li>Khoá: liên kết không còn href nên không đi đâu được, trình đọc báo bị khoá (aria-disabled). Nên ghi lý do gần đó.</li>
          <li>Vòng focus chỉ khi dùng phím (focus-visible); white dùng focus-ring-inverse trên nền đậm.</li>
          <li>Vùng bấm nhỏ hơn 24 px: chỉ dùng trong câu, hoặc cách phần tử bấm khác đủ xa (WCAG 2.5.8).</li>
        </>
      }
      comparison={<ComparisonList current="link" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="hierarchy" title="Hierarchy" note="color (mặc định): liên kết chính · gray: liên kết phụ, footer, metadata · white: trên nền màu đậm.">
            <div className="flex flex-wrap items-center gap-xl">
              <Link href="#hierarchy">Liên kết</Link>
              <Link href="#hierarchy" hierarchy="gray">
                Liên kết phụ
              </Link>
              <span className="rounded-md bg-brand-solid px-xl py-md">
                <Link href="#hierarchy" hierarchy="white">
                  Trên nền đậm
                </Link>
              </span>
            </div>
          </Section>

          <Section level={3} id="size" title="Size" note="xs: Text xs · sm (mặc định): Text sm · md: Text md. Trong đoạn văn chọn size bằng cỡ chữ của đoạn.">
            <div className="flex flex-wrap items-center gap-xl">
              <Link href="#size" size="xs">
                Link xs
              </Link>
              <Link href="#size" size="sm">
                Link sm
              </Link>
              <Link href="#size" size="md">
                Link md
              </Link>
            </div>
          </Section>

          <Section level={3} id="icon" title="Có icon" note="iconLeading, iconTrailing. Icon cùng màu chữ; riêng gray thì nhạt hơn chữ một bậc.">
            <div className="flex flex-wrap items-center gap-xl">
              <Link href="#icon" iconTrailing={<ChevronRightIcon className="rtl:-scale-x-100" />}>
                Xem tất cả
              </Link>
              <Link href="https://www.figma.com" target="_blank" iconTrailing={<ArrowUpRightIcon className="rtl:-scale-x-100" />}>
                Mở Figma
              </Link>
              <Link href="#icon" hierarchy="gray" size="xs" iconLeading={<ChevronRightIcon className="rtl:-scale-x-100" />}>
                Chi tiết
              </Link>
            </div>
          </Section>

          <Section level={3} id="inline" title="Trong câu" note="Link sm trong đoạn văn Text sm.">
            <p className="max-w-prose text-sm text-tertiary">
              Bằng cách tiếp tục, bạn đồng ý với{" "}
              <Link href="#inline" className="inline">
                Điều khoản sử dụng
              </Link>{" "}
              và{" "}
              <Link href="#inline" className="inline">
                Chính sách quyền riêng tư
              </Link>
              .
            </p>
          </Section>

          <Section level={3} id="button" title="Hành động trong khung chật" note="Không có href: là button có hình Link (Figma isButton), cho Edit, Dismiss, Set as default.">
            <div className="flex items-center justify-between gap-xl rounded-lg border border-secondary p-xl text-sm text-secondary tablet:max-w-96">
              <span>Địa chỉ giao hàng mặc định</span>
              <Link iconLeading={<PencilIcon />} hierarchy="gray">
                Sửa
              </Link>
            </div>
          </Section>

          <Section level={3} id="disabled" title="Khoá" note="Chữ text-disabled; white mờ 50%. Ghi lý do ngay gần đó.">
            <div className="flex flex-wrap items-center gap-xl">
              <Link href="#disabled" disabled>
                Tải hoá đơn
              </Link>
              <Link disabled hierarchy="gray">
                Đặt làm mặc định
              </Link>
            </div>
          </Section>

          <Section level={3} id="next-link" title="Với Next Link" note="render nhận phần tử thay thẻ a; class và icon giữ nguyên.">
            <Link render={<NextLink href="/docs/components/button" />} iconTrailing={<ChevronRightIcon className="rtl:-scale-x-100" />}>
              Trang Button
            </Link>
          </Section>
        </>
      }
      api={[{ name: "Link", rows: LINK_PROPS }]}
      shadcnDiff={
        <>
          <li>shadcn không có Link riêng: dùng thẻ a có class hoặc Button variant=&quot;link&quot;. Healing có Link theo Figma (Button không có hierarchy link).</li>
          <li>Luôn gạch chân, không chỉ khi rê chuột như Button link của shadcn.</li>
        </>
      }
      shadcnMap={LINK_SHADCN_MAP}
      figmaDiff={
        <>
          <li>isButton là cách dùng: không có href thì thành button. Không có prop state: hover, focus là trạng thái thật.</li>
          <li>size mặc định sm (Figma mặc định xs vì kéo từ Assets ra là cỡ nhỏ nhất).</li>
          <li>Thêm: mở tab mới tự đọc &quot;(opens in a new tab)&quot;, render cho Next Link.</li>
        </>
      }
    />
  )
}
