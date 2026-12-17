import type { Metadata } from "next"
import { ArrowTurnLeftIcon, CopyIcon, DotsIcon, FacePlusIcon, HeartIcon, ThumbsUpIcon } from "@healing-icons/react"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { MESSAGE_SHADCN_MAP } from "@/lib/shadcn-map"
import { Avatar, AvatarFallback, AvatarImage } from "@/registry/healing/ui/avatar"
import { BubbleReaction, BubbleReactions } from "@/registry/healing/ui/bubble"
import { Message, MessageAction, MessageActions, MessageReply } from "@/registry/healing/ui/message"

export const metadata: Metadata = { title: "Message" }

const PROPS = [
  ["name", "tên người gửi (bắt buộc): Text sm Medium, text-secondary; là tên của article", ""],
  ["time, dateTime", "giờ gửi, Text xs text-tertiary, trong thẻ time", ""],
  ["sent", "tin mình gửi: không avatar, khung nền bg-primary, góc trên phải vuông", "false"],
  ["status", "unread · read · failed: icon cạnh giờ, chỉ tin gửi, có tên đọc (Đã gửi, Đã xem, Gửi lỗi)", ""],
  ["avatar", "Avatar md 32 bên trái, chỉ tin nhận", ""],
  ["typing", "đang soạn: khung ba chấm, ẩn giờ và nội dung", "false"],
  ["reactions", "hàng cảm xúc dưới khung (BubbleReactions)", ""],
  ["actions", "MessageActions hiện khi rê chuột hoặc focus vào tin, đè mép dưới phải khung", ""],
] as const
const PART_PROPS = [
  ["MessageReply", "blockquote trích tin được trả lời: viền trái 3 px border-brand, Text sm text-tertiary", ""],
  ["MessageActions", "cụm thao tác role toolbar (cần aria-label): nền bg-primary-alt, bo 8, shadow-xl", ""],
  ["MessageAction: icon, accessibleLabel", "nút 20, icon 16 fg-quaternary; tên đọc bắt buộc", ""],
] as const

const CODE = `import { Message, MessageAction, MessageActions, MessageReply } from "@/components/ui/message"

<div role="log" aria-label="Kênh thiết kế">
  <Message name="Minh Tú" time="09:41" avatar={<Avatar size="md">…</Avatar>}>
    Màn hình thanh toán xong chưa?
  </Message>
  <Message sent name="Bạn" time="09:42" status="read"
    actions={
      <MessageActions aria-label="Thao tác với tin">
        <MessageAction icon={<ArrowTurnLeftIcon />} accessibleLabel="Trả lời" />
      </MessageActions>
    }
  >
    <MessageReply>Màn hình thanh toán xong chưa?</MessageReply>
    Xong rồi, gửi link ngay
  </Message>
</div>`

const COMPOSITION = `Message (article, tên là name)
├── avatar (tin nhận)
├── header: name · time · status (tin gửi)
├── khung (children)
│   ├── MessageReply (trích tin được trả lời)
│   └── chữ, tệp, ảnh
├── MessageActions (hiện khi rê chuột, focus)
│   └── MessageAction
└── reactions (BubbleReactions)`

const COMPARE: readonly ComparisonItem[] = [
  ["message", "tin dạng dòng có tên, giờ, khung viền: kênh nhóm, hỗ trợ, bình luận."],
  ["bubble", "chat kiểu Messenger, iMessage: bong bóng gom chuỗi, không tên từng tin."],
  ["toast", "thông báo hệ thống tạm thời, không thuộc hội thoại."],
]

function Face({ src, initials }: { src: string; initials: string }) {
  return (
    <Avatar size="md">
      <AvatarImage src={src} alt="" />
      <AvatarFallback>{initials}</AvatarFallback>
    </Avatar>
  )
}

function Actions() {
  return (
    <MessageActions aria-label="Thao tác với tin">
      <MessageAction icon={<FacePlusIcon />} accessibleLabel="Thêm cảm xúc" />
      <MessageAction icon={<ArrowTurnLeftIcon />} accessibleLabel="Trả lời" />
      <MessageAction icon={<CopyIcon />} accessibleLabel="Sao chép" />
      <MessageAction icon={<DotsIcon />} accessibleLabel="Thêm" />
    </MessageActions>
  )
}

export default function MessagePage() {
  return (
    <ComponentDoc
      slug="message"
      status="Aligned"
      figmaNodeId="1242-996"
      description={
        <p>
          Tin nhắn dạng dòng: avatar, tên và giờ phía trên, nội dung trong khung viền. Dùng cho kênh nhóm, hỗ trợ khách hàng,
          luồng bình luận. Có trích tin được trả lời, trạng thái đã gửi, đã xem, cảm xúc và cụm thao tác hiện khi rê chuột.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Đặt các tin trong vùng role=&quot;log&quot; (aria-live polite). Mỗi tin là article có tên lấy từ name; giờ nằm trong thẻ time.</li>
          <li>Trạng thái gửi là icon có tên (Đã gửi, Đã xem, Gửi lỗi), không chỉ bằng màu.</li>
          <li>MessageActions hiện cả khi focus vào bên trong tin (Tab), không chỉ khi rê chuột; mỗi nút có tên.</li>
          <li>Đang soạn (typing) là role=&quot;status&quot; tên &quot;Đang soạn tin&quot;; ba chấm ngừng nháy khi bật giảm chuyển động.</li>
        </>
      }
      comparison={<ComparisonList current="message" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="thread" title="Luồng tin" note="Tin nhận: avatar 32 cách 12, khung bg-secondary góc trên trái vuông. Tin gửi: khung bg-primary góc trên phải vuông, trạng thái cạnh giờ. Rê chuột hoặc Tab vào tin để thấy cụm thao tác.">
            <div role="log" aria-label="Kênh thiết kế" className="flex w-full max-w-120 flex-col gap-3xl pb-2xl">
              <Message
                name="Minh Tú"
                time="09:41"
                avatar={<Face src="/examples/avatar-2.svg" initials="MT" />}
                actions={<Actions />}
                reactions={
                  <BubbleReactions>
                    <BubbleReaction accessibleLabel="Thích" count={2}>
                      <ThumbsUpIcon />
                    </BubbleReaction>
                    <BubbleReaction accessibleLabel="Yêu thích" count={1} selected>
                      <HeartIcon />
                    </BubbleReaction>
                  </BubbleReactions>
                }
              >
                Màn hình thanh toán xong chưa? Khách cần trước thứ sáu.
              </Message>
              <Message sent name="Bạn" time="09:42" status="read" actions={<Actions />}>
                <MessageReply>Màn hình thanh toán xong chưa?</MessageReply>
                Xong rồi, em gửi link bản thiết kế ngay.
              </Message>
              <Message name="Minh Tú" avatar={<Face src="/examples/avatar-2.svg" initials="MT" />} typing />
            </div>
          </Section>

          <Section level={3} id="status" title="Trạng thái gửi" note="unread: một dấu fg-quaternary. read: hai dấu fg-brand-secondary. failed: cảnh báo fg-error-primary.">
            <div className="flex w-full max-w-120 flex-col gap-xl">
              <Message sent name="Bạn" time="10:01" status="unread">Đã gửi, chưa xem</Message>
              <Message sent name="Bạn" time="10:02" status="read">Đã xem</Message>
              <Message sent name="Bạn" time="10:03" status="failed">Gửi lỗi, bấm để gửi lại</Message>
            </div>
          </Section>
        </>
      }
      api={[
        { name: "Message", rows: PROPS },
        { name: "MessageReply, MessageActions, MessageAction", rows: PART_PROPS },
      ]}
      shadcnMap={MESSAGE_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>shadcn không có Message cho chat người với người (AI Elements Message là hội thoại với trợ lý, ở Healing là Assistant message).</li>
        </>
      }
      figmaDiff={
        <>
          <li>Bảng mapping cũ ghi các phần con MessageAvatar, MessageContent, MessageHeader, MessageFooter; gộp thành prop (avatar, name, time, status, reactions, actions) vì phần nào cũng chỉ có một chỗ đặt.</li>
          <li>type message, message-reply, writing có ở đây (writing là typing). file, audio, video, image, link-minimal, link-preview: làm ở đợt sau, tạm đặt nội dung riêng vào children.</li>
          <li>actionsPanel là trạng thái thật (rê chuột, focus), không phải prop; Figma ẩn hàng cảm xúc khi hiện cụm thao tác, code đè cụm lên.</li>
          <li>Icon thao tác theo tên trong mô tả Figma (thêm cảm xúc, trả lời, sao chép, thêm); hình mẫu trong Figma là icon khác.</li>
        </>
      }
    />
  )
}
