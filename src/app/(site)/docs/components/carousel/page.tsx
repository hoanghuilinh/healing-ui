import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { CAROUSEL_SHADCN_MAP } from "@/lib/shadcn-map"
import {
  Carousel,
  CarouselContent,
  CarouselIndicators,
  CarouselItem,
  CarouselNext,
  CarouselPlayPause,
  CarouselPrevious,
} from "@/registry/healing/ui/carousel"

export const metadata = docMetadata("/docs/components/carousel")

const ROOT_PROPS = [
  ["aria-label", "tên vùng (bắt buộc), ví dụ \"Ảnh sản phẩm\"", ""],
  ["size", "md · lg: nút 36, 44 px; chấm 6, 8 px", "md"],
  ["orientation", "horizontal · vertical (dọc: đặt chiều cao cho CarouselContent, phím ↑ ↓)", "horizontal"],
  ["autoPlay", "true (5 giây) · số mili giây: tự chuyển, hết thì về đầu; dừng khi rê chuột, chạm giữ, focus; không chạy khi giảm chuyển động", "false"],
  ["loop", "hết slide thì quay về đầu", "false"],
  ["startIndex", "slide mở đầu, đếm từ 0; ví dụ mở trình xem ảnh ở đúng ảnh vừa bấm", "0"],
  ["labels", "tên nút Trước, Sau, tên slide (\"1 of 5\"), tên chấm, nút tự chạy (play, pause)", "theo LabelsProvider, rồi tiếng Anh"],
  ["onSelect, setApi", "nghe vị trí đang xem; nhận API scrollTo, scrollPrevious, scrollNext", ""],
] as const

const CONTENT_PROPS = [["className", "đặt khoảng cách giữa slide (gap) cho nhóm slide bên trong", ""]] as const

const ITEM_PROPS = [
  ["className", "basis-full (mặc định) · basis-1/2 · basis-1/3: số slide thấy cùng lúc", "basis-full"],
  ["aria-label", "tên riêng; bỏ trống thì tự đặt \"2 of 5\"", ""],
] as const

const ARROW_PROPS = [["children", "đổi icon; tên đọc lấy từ labels", "chevron"]] as const

const PLAY_PROPS = [["(không có prop riêng)", "tên đổi theo trạng thái: labels.pause khi đang chạy, labels.play khi dừng", ""]] as const

const INDICATOR_PROPS = [
  ["variant", "dot · line (Figma style)", "dot"],
  ["framed", "khung nổi trên ảnh, ở đáy vùng hiển thị (Figma framed, Carousel image)", "false"],
  ["surface", "default · on-brand (nền bg-brand-section: chấm đang xem trắng, chấm khác trắng 60%)", "default"],
] as const

const CODE = `import {
  Carousel,
  CarouselContent,
  CarouselIndicators,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

<Carousel aria-label="Ảnh sản phẩm">
  <CarouselContent>
    <CarouselItem>…</CarouselItem>
    <CarouselItem>…</CarouselItem>
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
  <CarouselIndicators />
</Carousel>`

const COMPOSITION = `Carousel (aria-label, size, orientation, autoPlay, loop) ← region "carousel"
├── CarouselContent                      ← vùng hiển thị, cuộn có điểm dừng
│   └── CarouselItem                     ← group "slide", "1 of 5"
├── CarouselPlayPause                    ← nút tự chạy (khi autoPlay), đặt đầu tiên
├── CarouselPrevious · CarouselNext      ← nút tròn nổi hai bên (dọc: trên, dưới)
└── CarouselIndicators (variant, framed, surface) ← chấm chuyển slide`

const COMPARE: readonly ComparisonItem[] = [
  ["carousel", "trưng bày 3 đến 8 nội dung cùng loại theo chiều ngang khi chỗ hạn chế."],
  ["tabs", "chuyển giữa các phần nội dung có tên, người dùng cần thấy nhãn từng phần."],
  ["steps", "quy trình nhiều bước có thứ tự và trạng thái hoàn thành."],
]

const SLIDES = [
  ["Trị liệu bằng âm thanh", "bg-brand-primary text-brand-secondary"],
  ["Thiền buổi sáng", "bg-success-primary text-success-primary"],
  ["Yoga phục hồi", "bg-warning-primary text-warning-primary"],
  ["Ngủ sâu", "bg-error-primary text-error-primary"],
  ["Hít thở 4-7-8", "bg-secondary text-secondary"],
] as const

const QUOTES = [
  ["Sau hai tuần, mình ngủ sâu hơn và dậy không còn mệt.", "Mai Anh"],
  ["Mười phút mỗi sáng là đủ để mình bắt đầu ngày mới nhẹ nhàng.", "Quốc Bảo"],
  ["Bài thở ngắn, làm được ngay ở văn phòng.", "Thu Hà"],
] as const

function Slide({ title, tone, tall = true, fill = false }: { title: string; tone: string; tall?: boolean; fill?: boolean }) {
  return (
    <div className={`flex ${fill ? "h-full" : tall ? "aspect-[16/10]" : "aspect-square"} items-center justify-center p-4xl ${tone}`}>
      <p className="text-center text-lg font-semibold">{title}</p>
    </div>
  )
}

export default function CarouselPage() {
  return (
    <ComponentDoc
      slug="carousel"
      status="Stable"
      figmaNodeId="17010:24574"
      description={
        <p>
          Khung trình chiếu nhiều slide lướt ngang, có nút Trước, Sau và chấm chuyển slide. Vuốt, cuộn bằng bàn di hoặc phím ← →
          khi focus trong carousel. Lướt ngang hoặc dọc; mặc định không tự chạy, bật autoPlay thì kèm nút dừng. Tên khác: Slider ảnh, Slideshow.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Vùng là region aria-roledescription=&quot;carousel&quot; có tên (aria-label); mỗi slide là group aria-roledescription=&quot;slide&quot; tên &quot;2 of 5&quot;.</li>
          <li>Nút Trước, Sau có tên (&quot;Previous slide&quot;, &quot;Next slide&quot;); ở đầu, cuối thì mờ đi bằng aria-disabled nên focus không bị mất. Không còn gì để chuyển thì không có nút nào, nên không thừa điểm dừng Tab.</li>
          <li>Chấm là nút &quot;Go to slide 2&quot;, chấm đang xem có aria-current; vùng bấm 24 × 24. Vùng hiển thị nhận focus, ← → để chuyển. Bấm nút hoặc chấm thì vùng aria-live đọc &quot;2 of 5&quot;.</li>
          <li>Mặc định không tự chạy. autoPlay theo APG Auto-rotating carousel: nút CarouselPlayPause đứng đầu thứ tự Tab (WCAG 2.2.2), dừng khi rê chuột, đặt ngón tay lên khung hoặc focus vào trong, vùng aria-live tắt (off) khi đang chạy để không đọc liên tục; bật giảm chuyển động thì không tự chạy.</li>
          <li>Vuốt có nút thay thế (2.5.7). Giảm chuyển động thì chuyển ngay, không trượt. Dọc dùng ↑ ↓.</li>
        </>
      }
      comparison={<ComparisonList current="carousel" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="both" title="Nút và chấm" note="Figma controls=both: vùng hiển thị bo radius-xl, nền bg-tertiary; nút tròn 36 cách mép 16; chấm cách 16 bên dưới.">
            <Carousel aria-label="Chủ đề nổi bật" className="max-w-160">
              <CarouselContent>
                {SLIDES.map(([title, tone]) => (
                  <CarouselItem key={title}>
                    <Slide title={title} tone={tone} />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
              <CarouselIndicators />
            </Carousel>
          </Section>

          <Section level={3} id="framed" title="Chấm trên ảnh, cỡ lg" note="Figma Carousel image: chấm trong khung nổi ở đáy ảnh; size lg (nút 44, chấm 8); loop.">
            <Carousel aria-label="Ảnh khu nghỉ dưỡng" size="lg" loop className="max-w-160">
              <CarouselContent>
                {SLIDES.slice(0, 4).map(([title, tone]) => (
                  <CarouselItem key={title}>
                    <Slide title={title} tone={tone} />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
              <CarouselIndicators framed />
            </Carousel>
          </Section>

          <Section level={3} id="multiple" title="Nhiều slide cùng lúc" note="CarouselItem basis-1/2, từ 768 px basis-1/3; khoảng cách giữa slide đặt bằng gap ở CarouselContent. Chấm kiểu line.">
            <Carousel aria-label="Bài tập gợi ý" className="max-w-160">
              <CarouselContent className="gap-xl">
                {SLIDES.map(([title, tone]) => (
                  <CarouselItem key={title} className="basis-[calc((100%-var(--spacing-xl))/2)] tablet:basis-[calc((100%-2*var(--spacing-xl))/3)]">
                    <Slide title={title} tone={tone} tall={false} />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
              <CarouselIndicators variant="line" />
            </Carousel>
          </Section>

          <Section level={3} id="on-brand" title="Trên nền brand" note="surface=&quot;on-brand&quot; cho chấm đặt trên bg-brand-section: chấm đang xem trắng, chấm khác trắng 60%, giống nhau ở giao diện sáng và tối.">
            <div className="w-full max-w-160 rounded-2xl bg-brand-section p-4xl">
              <Carousel size="lg" aria-label="Cảm nhận của học viên" className="[&_[data-slot=carousel-content]]:bg-transparent">
                <CarouselContent>
                  {QUOTES.map(([quote, name]) => (
                    <CarouselItem key={name}>
                      <figure className="flex flex-col gap-md text-center">
                        <blockquote className="text-lg font-medium text-primary-on-brand">
                          <p>{quote}</p>
                        </blockquote>
                        <figcaption className="text-sm text-tertiary-on-brand">{name}</figcaption>
                      </figure>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselIndicators surface="on-brand" />
              </Carousel>
            </div>
          </Section>

          <Section level={3} id="vertical" title="Dọc" note="orientation=&quot;vertical&quot;: đặt chiều cao cho CarouselContent; nút tròn nằm trên, dưới; phím ↑ ↓.">
            <Carousel aria-label="Tin nổi bật" orientation="vertical" className="max-w-120">
              <CarouselContent className="h-60">
                {SLIDES.slice(0, 4).map(([title, tone]) => (
                  <CarouselItem key={title}>
                    <Slide title={title} tone={tone} fill />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </Section>

          <Section level={3} id="autoplay" title="Tự chạy" note="autoPlay={6000}: 6 giây một slide, hết thì về đầu. CarouselPlayPause đặt trước CarouselContent; dừng khi rê chuột, đang vuốt hoặc focus vào trong; không chạy khi bật giảm chuyển động.">
            <Carousel aria-label="Khuyến mãi" autoPlay={6000} className="max-w-160">
              <CarouselPlayPause />
              <CarouselContent>
                {SLIDES.slice(0, 4).map(([title, tone]) => (
                  <CarouselItem key={title}>
                    <Slide title={title} tone={tone} />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
              <CarouselIndicators framed />
            </Carousel>
          </Section>
        </>
      }
      api={[
        { name: "Carousel", rows: ROOT_PROPS },
        { name: "CarouselContent", rows: CONTENT_PROPS },
        { name: "CarouselItem", rows: ITEM_PROPS },
        { name: "CarouselPrevious, CarouselNext", rows: ARROW_PROPS },
        { name: "CarouselIndicators", rows: INDICATOR_PROPS },
        { name: "CarouselPlayPause", rows: PLAY_PROPS },
      ]}
      shadcnMap={CAROUSEL_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>shadcn dùng Embla; Healing cuộn bằng CSS scroll-snap, không thêm thư viện. <code>orientation</code> giữ như shadcn; tự chạy là prop <code>autoPlay</code> kèm nút CarouselPlayPause thay cho plugin Embla Autoplay.</li>
          <li><code>opts</code> thay bằng prop <code>loop</code>; <code>setApi</code> trả API gọn (selected, count, scrollTo, scrollPrevious, scrollNext).</li>
          <li>Nút Trước, Sau nằm trong vùng hiển thị (Figma), không ra ngoài như shadcn; thêm CarouselIndicators và size.</li>
          <li>Chưa có slide, chỉ một slide, hoặc khung đủ rộng để thấy hết các slide thì nút Trước, Sau, Tự chạy và chấm tự ẩn; shadcn giữ hai nút ở dạng khoá.</li>
          <li>Tabs, Radio, Menu đặt trong slide được dùng phím mũi tên trước; shadcn luôn đổi slide.</li>
          <li>Khi in, mọi slide hiện ra và xếp xuống dòng, không có nút và chấm; shadcn chỉ in phần đang thấy.</li>
        </>
      }
      figmaDiff={
        <>
          <li>Carousel image (set cũ) là Carousel có <code>CarouselIndicators framed</code>; không làm component riêng.</li>
          <li>Pagination dot group, Pagination dot indicator gộp thành CarouselIndicators. Trên nền brand, Figma đổi màu chấm ngay trên bản đặt vào section; code có prop surface.</li>
          <li>Figma chưa có trạng thái nút ở đầu, cuối: code làm mờ 50%.</li>
          <li>Mỗi chấm là nút 24 × 24 (WCAG 2.5.8, như ghi chú A11y của Figma), nên chấm md cách nhau 18 px thay vì 12.</li>
          <li>Vùng hiển thị nhận focus (Tab) để cuộn bằng phím trên Safari; Figma chưa có trạng thái focus của vùng này.</li>
          <li>Figma chưa có bản dọc và nút tự chạy (CarouselPlayPause): code dùng lại hình nút mũi tên, icon Media pause, Media play.</li>
        </>
      }
    />
  )
}
