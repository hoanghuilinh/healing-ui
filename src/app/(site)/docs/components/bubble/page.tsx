import HeartIcon from "@healing-icons/react/outline/heart"
import ThumbsUpIcon from "@healing-icons/react/outline/thumbs-up"

import { ReactionPickerDemo, ToggleReaction } from "@/components/BubbleDemos"
import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { BUBBLE_SHADCN_MAP } from "@/lib/shadcn-map"
import { Avatar, AvatarFallback, AvatarImage } from "@/registry/healing/ui/avatar"
import { AvatarGroup } from "@/registry/healing/ui/avatar-group"
import { Bubble, BubbleGroup, BubbleReaction, BubbleReactions } from "@/registry/healing/ui/bubble"

export const metadata = docMetadata("/docs/components/bubble")

const PROPS = [
  ["type", "text (chữ Text md, đệm 8 và 12) · media (không nền, không đệm, cắt góc nội dung) · typing (ba chấm đang soạn)", "text"],
  ["sent", "tin mình gửi: nền bg-brand-solid, chữ text-on-brand-solid, canh phải; trong BubbleGroup lấy theo nhóm", "false"],
  ["position", "single · first · middle · last: góc phía người gửi thu về radius-xs; trong BubbleGroup tự tính", "single"],
  ["time", "giờ dưới chữ, Text xs (text-tertiary; tin gửi text-primary_on-brand)", ""],
  ["reactions", "BubbleReactions đè lên mép dưới 8 px", ""],
] as const
const GROUP_PROPS = [
  ["sent", "cả nhóm là tin mình gửi; các Bubble cách nhau 2, tự đặt position", "false"],
  ["name", "tên người gửi phía trên (chat nhóm), Text xs Medium; cũng là tên nhóm (role group)", ""],
  ["aria-label", "tên nhóm khi không hiện name", ""],
  ["avatar", "Avatar xs ở đáy chuỗi, chỉ tin nhận; cách bong bóng 8", ""],
  ["status", "dòng dưới tin cuối: chữ \"Đã xem\" kèm AvatarGroup compact sm người đã xem", ""],
] as const
const REACTION_PROPS = [
  ["children", "cảm xúc: icon 16 hoặc ký tự", ""],
  ["accessibleLabel", "tên đọc (bắt buộc), ví dụ \"Thích\"; số đếm đọc kèm", ""],
  ["count", "số người đã thả (Text sm Medium)", ""],
  ["selected", "mình đã thả: nền bg-brand-primary, viền border-brand; aria-pressed", "false"],
  ["onClick", "thả hoặc bỏ cảm xúc", ""],
] as const
const PICKER_PROPS = [
  ["aria-label", "tên thanh (role toolbar)", "\"Pick a reaction\""],
  ["onAddReaction", "có thì hiện nút + cuối thanh (Icon button md tertiary) để mở bảng emoji đầy đủ", ""],
  ["addLabel", "tên nút +", "\"Add a reaction\""],
  ["BubbleReactionPickerItem: accessibleLabel", "tên cảm xúc (bắt buộc)", ""],
  ["BubbleReactionPickerItem: selected", "mình đã thả: nền bg-brand-primary; aria-pressed", "false"],
] as const

const CODE = `import ThumbsUpIcon from "@healing-icons/react/outline/thumbs-up"
import {
  Bubble,
  BubbleGroup,
  BubbleReaction,
  BubbleReactions,
} from "@/components/ui/bubble"

<BubbleGroup>
  <Bubble>Chào Linh</Bubble>
  <Bubble time="09:41">Màn hình thanh toán xong chưa?</Bubble>
</BubbleGroup>
<BubbleGroup sent>
  <Bubble
    reactions={
      <BubbleReactions>
        <BubbleReaction accessibleLabel="Thích" count={2} selected>
          <ThumbsUpIcon />
        </BubbleReaction>
      </BubbleReactions>
    }
  >
    Xong rồi, gửi link ngay
  </Bubble>
</BubbleGroup>`

const COMPOSITION = `BubbleGroup (một người, nhiều tin liên tiếp; name, avatar, status)
└── Bubble (type text · media · typing)
    ├── nội dung (chữ, ảnh, tệp đính kèm)
    ├── giờ (time)
    └── BubbleReactions
        └── BubbleReaction (nút, aria-pressed)

BubbleReactionPicker (role toolbar, nổi trên tin khi rê chuột hoặc nhấn giữ)
├── BubbleReactionPickerItem (nút, aria-pressed)
└── nút + (khi có onAddReaction)`

const COMPARE: readonly ComparisonItem[] = [
  ["bubble", "một tin trong cuộc trò chuyện giữa người với người: bong bóng, không tên phía trên."],
  ["toast", "thông báo hệ thống tạm thời ở góc màn hình, không phải tin nhắn."],
  ["card", "khối nội dung độc lập có viền; không thuộc dòng hội thoại."],
]

export default function BubblePage() {
  return (
    <ComponentDoc
      slug="bubble"
      status="Stable"
      figmaNodeId="18388-4346"
      description={
        <p>
          Bong bóng tin nhắn kiểu Messenger: tin người khác ở trái nền xám, tin mình ở phải nền brand. Nhiều tin liên tiếp của
          một người ghép bằng BubbleGroup, góc phía người gửi tự thu nhỏ. Có giờ trong bong bóng, ảnh, trạng thái đang soạn và
          hàng cảm xúc.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Danh sách tin đặt trong vùng có role=&quot;log&quot; (aria-live polite) để trình đọc báo tin mới; mỗi tin nên có tên người gửi ẩn (sr-only) nếu giao diện không hiện tên.</li>
          <li>BubbleGroup có name hoặc aria-label thì là role=&quot;group&quot; có tên; dòng trạng thái đọc bằng chữ (&quot;Đã xem&quot;), avatar người xem chỉ bổ sung.</li>
          <li>Đang soạn (typing) là role=&quot;status&quot; tên &quot;Typing&quot;; ba chấm là trang trí, ngừng nháy khi bật giảm chuyển động.</li>
          <li>BubbleReaction là nút có aria-pressed; tên gồm cảm xúc và số người (ví dụ &quot;Thích, 2&quot;).</li>
          <li>BubbleReactionPicker là role=&quot;toolbar&quot;: Tab vào một lần, ← → đi giữa các cảm xúc, Enter hoặc Space để thả; mỗi ô có tên và aria-pressed.</li>
          <li>Màu không là tín hiệu duy nhất: tin mình và tin người khác còn khác bên canh.</li>
          <li>Câu trong tin đọc và canh theo ngôn ngữ của chính nó: tin tiếng Ả Rập, Do Thái trong trang tiếng Việt vẫn từ phải sang trái.</li>
        </>
      }
      comparison={<ComparisonList current="bubble" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="conversation" title="Hội thoại" note="BubbleGroup (Figma Message group) tự đặt position: tin đầu thu góc dưới, giữa thu cả hai, cuối thu góc trên phía người gửi; cách nhau 2. name, avatar (đáy chuỗi), status (đã xem) tuỳ chọn.">
            <div data-slot="bubble-demo" role="log" aria-label="Tin nhắn với Minh Tú" className="flex w-full max-w-120 flex-col gap-xl">
              <BubbleGroup
                name="Minh Tú"
                avatar={
                  <Avatar size="xs">
                    <AvatarImage src="/examples/avatar-2.svg" alt="" />
                    <AvatarFallback>MT</AvatarFallback>
                  </Avatar>
                }
              >
                <Bubble>Chào Linh</Bubble>
                <Bubble>Màn hình thanh toán xong chưa?</Bubble>
                <Bubble time="09:41">Khách cần trước thứ sáu.</Bubble>
              </BubbleGroup>
              <BubbleGroup
                sent
                aria-label="Tin của bạn"
                status={
                  <>
                    <span>Đã xem</span>
                    <AvatarGroup variant="compact" size="sm" aria-label="Minh Tú đã xem">
                      <Avatar>
                        <AvatarImage src="/examples/avatar-2.svg" alt="Minh Tú" />
                        <AvatarFallback>MT</AvatarFallback>
                      </Avatar>
                    </AvatarGroup>
                  </>
                }
              >
                <Bubble>Xong rồi nhé</Bubble>
                <Bubble
                  time="09:42"
                  reactions={
                    <BubbleReactions>
                      <ToggleReaction accessibleLabel="Thích" count={2} defaultSelected>
                        <ThumbsUpIcon />
                      </ToggleReaction>
                      <ToggleReaction accessibleLabel="Yêu thích" count={1}>
                        <HeartIcon />
                      </ToggleReaction>
                    </BubbleReactions>
                  }
                >
                  Gửi link bản thiết kế ngay
                </Bubble>
              </BubbleGroup>
              <Bubble type="typing" />
            </div>
          </Section>

          <Section level={3} id="media" title="Media" note="type media: không nền, không đệm, nội dung cắt theo góc bong bóng (ảnh, lưới ảnh).">
            <div className="flex w-full max-w-120 flex-col gap-xl">
              <Bubble type="media" sent>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/examples/landscape.svg" alt="Ảnh phong cảnh" width={240} height={160} className="block h-40 w-60 object-cover" />
              </Bubble>
            </div>
          </Section>

          <Section level={3} id="reaction" title="Reaction" note="Viên cao 24, đệm 8 và 4, viền 1 px. selected: nền bg-brand-primary, viền border-brand, số text-brand-secondary.">
            <BubbleReactions>
              <BubbleReaction accessibleLabel="Thích">
                <ThumbsUpIcon />
              </BubbleReaction>
              <BubbleReaction accessibleLabel="Thích" count={2}>
                <ThumbsUpIcon />
              </BubbleReaction>
              <BubbleReaction accessibleLabel="Yêu thích" count={5} selected>
                <HeartIcon />
              </BubbleReaction>
            </BubbleReactions>
          </Section>

          <Section level={3} id="reaction-picker" title="Reaction picker" note="Viên cao 48, đệm 4, khe 2, viền border-secondary, shadow-lg. Ô cảm xúc 40 (icon 24), hover bg-primary-hover, đã thả bg-brand-primary. Tab vào một lần, ← → đi giữa các ô.">
            <ReactionPickerDemo />
          </Section>
        </>
      }
      api={[
        { name: "Bubble", rows: PROPS },
        { name: "BubbleGroup", rows: GROUP_PROPS },
        { name: "BubbleReactions, BubbleReaction", rows: REACTION_PROPS },
        { name: "BubbleReactionPicker, BubbleReactionPickerItem", rows: PICKER_PROPS },
      ]}
      shadcnMap={BUBBLE_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>shadcn Bubble là khung chữ có 7 variant; Healing chỉ có hai màu theo người gửi (sent) như Figma, nên tin của một người luôn cùng màu.</li>
          <li>BubbleGroup lo cả tên, avatar, trạng thái đã xem và góc bo theo vị trí trong chuỗi; shadcn để tên và avatar cho Message.</li>
          <li>Thêm nút cảm xúc có số đếm (BubbleReaction) và thanh chọn cảm xúc (BubbleReactionPicker).</li>
        </>
      }
      figmaDiff={
        <>
          <li>Slot content (tệp đính kèm phía trên chữ) là children của Bubble; slot reactions là prop reactions.</li>
          <li>Reaction button là BubbleReaction, Reaction picker là BubbleReactionPicker (phần con của Bubble).</li>
          <li>Reaction picker: nút + hiện khi có onAddReaction (Figma showAddButton); vị trí nổi (Popover, Menu) do nơi dùng quyết.</li>
          <li>Ví dụ dùng icon thay emoji; nội dung người dùng gửi có thể là emoji.</li>
          <li>position tự tính trong BubbleGroup; vẫn đặt tay được.</li>
          <li>Message group là BubbleGroup (cùng vai trò, thêm name, avatar, status); không tách component riêng.</li>
        </>
      }
    />
  )
}
