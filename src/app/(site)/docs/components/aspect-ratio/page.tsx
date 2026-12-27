import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { ASPECT_RATIO_SHADCN_MAP } from "@/lib/shadcn-map"
import { AspectRatio } from "@/registry/healing/ui/aspect-ratio"

export const metadata = docMetadata("/docs/components/aspect-ratio")

// Sáu tỉ lệ của Figma (property ratio).
const RATIOS = [
  ["anamorphic-2.39x1", 2.39, "2.39 / 1"],
  ["univisium-2x1", 2, "2 / 1"],
  ["widescreen-16x9", 16 / 9, "16 / 9"],
  ["landscape-3x2", 3 / 2, "3 / 2"],
  ["portrait-2x3", 2 / 3, "2 / 3"],
  ["square-1x1", 1, "1"],
] as const

const PROPS = [
  ["ratio", "tỉ lệ rộng / cao (số): 2.39, 2, 16 / 9, 3 / 2, 2 / 3, 1 như Figma, hoặc bất kỳ", "1"],
  ["rounded", "xl (bo 12 px, viền ảnh border-image phía ngoài như Figma) · none (không bo, không viền)", "xl"],
  ["children", "img, video, iframe: tự phủ kín khung (object-cover)", ""],
] as const

const CODE = `import { AspectRatio } from "@/components/ui/aspect-ratio"

<AspectRatio ratio={16 / 9}>
  <img src="/anh-bia.jpg" alt="Vịnh Hạ Long lúc bình minh" />
</AspectRatio>`

const COMPOSITION = `AspectRatio (div; ratio, rounded)
└── img · video · iframe (phủ kín khung)`

const COMPARE: readonly ComparisonItem[] = [
  ["aspect-ratio", "khung giữ tỉ lệ cho ảnh, video theo bề rộng."],
  ["avatar", "ảnh đại diện một người (tròn hoặc vuông, cỡ cố định)."],
  ["skeleton", "chỗ giữ ảnh khi đang tải: đặt Skeleton trong AspectRatio để không nhảy bố cục."],
]

export default function AspectRatioPage() {
  return (
    <ComponentDoc
      slug="aspect-ratio"
      status="Stable"
      figmaNodeId="15237-8467"
      description={
        <p>
          Khung giữ tỉ lệ rộng và cao cố định cho ảnh, video, bản đồ: bề rộng co giãn theo bố cục, chiều cao tự tính. Ảnh bên trong phủ
          kín khung, không méo. Giữ chỗ trước khi ảnh tải xong nên trang không bị nhảy.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Khung chỉ là bố cục, không có role. Ảnh nội dung bên trong cần alt; ảnh trang trí đặt alt=&quot;&quot;.</li>
          <li>Video có phụ đề và nút điều khiển; iframe có title.</li>
          <li>Ảnh cắt bằng object-cover: phần chính của ảnh nên ở giữa để không bị cắt mất thông tin.</li>
        </>
      }
      comparison={<ComparisonList current="aspect-ratio" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="ratio" title="Ratio" note="Sáu tỉ lệ của Figma; khung rộng theo cột, chiều cao tự tính.">
            <div className="grid grid-cols-2 items-start gap-2xl tablet:grid-cols-3">
              {RATIOS.map(([name, ratio, label]) => (
                <figure key={name} className="flex flex-col gap-sm">
                  <AspectRatio ratio={ratio}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/examples/landscape.svg" alt="" />
                  </AspectRatio>
                  <figcaption className="text-sm text-tertiary">
                    <bdi>{label}</bdi> ({name})
                  </figcaption>
                </figure>
              ))}
            </div>
          </Section>

          <Section level={3} id="video" title="Video 16:9" note="Khung bìa video, banner: 16 / 9, rộng tối đa theo nội dung.">
            <AspectRatio ratio={16 / 9} className="max-w-120">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/examples/landscape.svg" alt="Đồi xanh dưới bầu trời trong, mặt trời góc phải" />
            </AspectRatio>
          </Section>

          <Section level={3} id="rounded" title="Không bo góc" note="rounded none: khung nằm sát mép thẻ, thẻ đã bo góc và cắt phần tràn.">
            <div className="max-w-80 overflow-hidden rounded-xl border border-secondary">
              <AspectRatio ratio={3 / 2} rounded="none">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/examples/landscape.svg" alt="" />
              </AspectRatio>
              <p className="p-xl text-sm text-secondary">Ảnh bìa nằm sát mép trên của thẻ.</p>
            </div>
          </Section>
        </>
      }
      api={[{ name: "AspectRatio", rows: PROPS }]}
      shadcnDiff={
        <>
          <li>Thêm rounded (mặc định bo 12 px, cắt phần tràn) theo Figma; ảnh, video, iframe con trực tiếp tự phủ kín khung.</li>
        </>
      }
      shadcnMap={ASPECT_RATIO_SHADCN_MAP}
      figmaDiff={
        <>
          <li>ratio của Figma là sáu giá trị có tên (widescreen-16x9...); code nhận số bất kỳ (16 / 9) như shadcn và CSS aspect-ratio.</li>
        </>
      }
    />
  )
}
