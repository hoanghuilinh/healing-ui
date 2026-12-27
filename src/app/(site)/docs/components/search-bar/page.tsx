import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { FilterDemo, StatesDemo } from "@/components/SearchBarDemos"
import { docMetadata } from "@/lib/page-metadata"
import { SEARCH_BAR_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata = docMetadata("/docs/components/search-bar")

const PROPS = [
  ["platform", "ios (cao 36, bo 10, nút Cancel) · android (cao 56, bo tròn, mũi tên quay lại)", "ios"],
  ["value, defaultValue, onValueChange", "chữ đang tìm", ""],
  ["active, onActiveChange", "đang gõ (Figma state=focused); bỏ trống thì theo focus", ""],
  ["onCancel", "bấm Cancel hoặc mũi tên; luôn xoá chữ và bỏ focus trước", ""],
  ["onVoiceInput", "có thì hiện nút mic khi không gõ", ""],
  ["placeholder", "chữ mờ, cũng là tên đọc của ô khi không có Label, aria-label", '"Search"'],
  ["disabled", "khoá ô gõ và nút mic, mờ 50%", "false"],
  ["cancelLabel, backLabel, clearLabel, voiceLabel", "chữ và tên đọc các nút", '"Cancel", "Back", "Clear search", "Voice input"'],
  ["searchLabel", "tên vùng role search", ""],
  ["className, inputClassName", "lớp cho khung ngoài, ô nhập", ""],
] as const

const CODE = `"use client"

import * as React from "react"
import { SearchBar } from "@/components/ui/search-bar"

export function ProductSearch() {
  const [query, setQuery] = React.useState("")

  return <SearchBar value={query} onValueChange={setQuery} />
}`

const COMPOSITION = `SearchBar (role search: platform, active)
├── khung ô (bg-tertiary)
│   ├── kính lúp · mũi tên quay lại (Android khi gõ)
│   ├── input type=search
│   └── mic (khi không gõ) · nút xoá (khi gõ và có chữ)
└── nút Cancel (iOS khi gõ)`

const COMPARE: readonly ComparisonItem[] = [
  ["search-bar", "tìm kiếm toàn màn hình trên mobile, ở đầu trang dưới thanh tiêu đề."],
  ["input", 'ô tìm kiếm trong form hoặc trên web: Input type="search" trong Input group.'],
  ["command-menu", "tìm và chạy lệnh trong hộp thoại (Cmd+K)."],
]

export default function SearchBarPage() {
  return (
    <ComponentDoc
      slug="search-bar"
      status="Stable"
      figmaNodeId="16521-36047"
      description={<p>Thanh tìm kiếm đầu màn hình mobile theo iOS và Android: kính lúp, ô nhập, mic; khi gõ có nút xoá và nút Cancel (iOS) hoặc mũi tên quay lại (Android).</p>}
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Khung là landmark role search (đặt tên bằng searchLabel khi trang có nhiều vùng tìm); ô là input type=search (role searchbox), tên từ nhãn của Field, Label htmlFor hoặc aria-label; không có thì là placeholder.</li>
          <li>Các nút icon có tên: Back, Clear search, Voice input; vùng bấm nới 8 px mỗi phía. Cancel là button chữ.</li>
          <li>Escape xoá chữ; bấm nút xoá giữ focus trong ô. Bấm Cancel hay nút quay lại thì focus ở khung tìm kiếm, bàn phím ảo đóng, Tab là vào lại ô.</li>
          <li>Kết quả lọc nên đặt trong vùng aria-live để người dùng trình đọc màn hình biết số kết quả thay đổi.</li>
        </>
      }
      comparison={<ComparisonList current="search-bar" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="ios" title="iOS" note="Bấm vào ô: hiện Cancel, mic đổi thành nút xoá khi có chữ.">
            <FilterDemo platform="ios" />
          </Section>
          <Section level={3} id="android" title="Android" note="Bấm vào ô: kính lúp đổi thành mũi tên quay lại.">
            <FilterDemo platform="android" />
          </Section>
          <Section level={3} id="states" title="Trạng thái" note="placeholder, filled, focused (đặt tĩnh bằng active).">
            <StatesDemo />
          </Section>
        </>
      }
      api={[{ name: "SearchBar", rows: PROPS }]}
      shadcnMap={SEARCH_BAR_SHADCN_MAP}
      shadcnDiff={<li>shadcn không có (dùng Input hoặc InputGroup với icon). Tên theo Figma, HIG, M3.</li>}
      figmaDiff={
        <>
          <li>state là active và focus thật; placeholder, filled là ô rỗng hoặc có chữ.</li>
          <li>Mic chỉ hiện khi có onVoiceInput (không có thì nút không làm gì).</li>
          <li>Là component riêng, không phải Input type=search, vì khác API (Cancel, mũi tên, mic, nút xoá).</li>
        </>
      }
    />
  )
}
