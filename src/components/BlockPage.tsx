import type { Metadata } from "next"

import { PageDirection } from "@/components/PageDirection"
import { BLOCKS, isFullPage } from "@/lib/blocks"

const find = (name: string) => BLOCKS.find((block) => block.name === name)!

export const blockMetadata = (name: string): Metadata => ({
  title: find(name).title,
  robots: { index: false },
})

/**
 * Trang xem riêng một block, không có thanh trên của site: iframe trong /blocks và nút "Mở riêng". Các trang dùng khung này do
 * scripts/block-views.ts sinh ra.
 */
export function BlockPage({
  name,
  children,
}: {
  name: string
  children: React.ReactNode
}) {
  return (
    <PageDirection>
      {/* Đổi chiều trước khi vẽ, nên mở link có ?dir=rtl không thấy trang lật qua lại. */}
      <script
        dangerouslySetInnerHTML={{
          __html:
            'if(new URLSearchParams(location.search).get("dir")==="rtl")document.documentElement.dir="rtl"',
        }}
      />
      {/* Khung xem trên trang /blocks và script blocks:heights đo chiều cao của khung bọc này. */}
      <div id="block">
        {isFullPage(find(name)) ? children : <main>{children}</main>}
      </div>
    </PageDirection>
  )
}
