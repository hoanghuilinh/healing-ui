import ArrowTurnLeftIcon from "@healing-icons/react/outline/arrow-turn-left"
import CopyIcon from "@healing-icons/react/outline/copy"
import DotsIcon from "@healing-icons/react/outline/dots"
import FacePlusIcon from "@healing-icons/react/outline/face-plus"
import FileContentIcon from "@healing-icons/react/outline/file-content"
import HeartIcon from "@healing-icons/react/outline/heart"
import ThumbsUpIcon from "@healing-icons/react/outline/thumbs-up"

import { AudioDemo } from "@/components/MessageDemos"
import { VideoDemo } from "@/components/VideoPlayerDemos"
import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { MESSAGE_SHADCN_MAP } from "@/lib/shadcn-map"
import { Avatar, AvatarFallback, AvatarImage } from "@/registry/healing/ui/avatar"
import { BubbleReaction, BubbleReactions } from "@/registry/healing/ui/bubble"
import {
  Message,
  MessageAction,
  MessageActions,
  MessageFile,
  MessageImage,
  MessageLink,
  MessageLinkCard,
  MessageLinkPreview,
  MessageReply,
  MessageVideo,
} from "@/registry/healing/ui/message"

export const metadata = docMetadata("/docs/components/message")

const PROPS = [
  ["name", "tên người gửi (bắt buộc): Text sm Medium, text-secondary; là tên của article", ""],
  ["time, dateTime", "giờ gửi, Text xs text-tertiary, trong thẻ time", ""],
  ["sent", "tin mình gửi: không avatar, khung nền bg-primary, góc trên phải vuông", "false"],
  ["status", "unread · read · failed: icon cạnh giờ, chỉ tin gửi, có tên đọc (Sent, Read, Not delivered)", ""],
  ["avatar", "Avatar md 32 bên trái, chỉ tin nhận", ""],
  ["type", "message · file · audio · video · image · link-minimal · link-preview: kiểu khung theo Figma (file, audio nền bg-primary đệm 12; video, image không khung; link đệm 12)", "message"],
  ["typing", "đang soạn (Figma type writing): khung ba chấm, ẩn giờ và nội dung", "false"],
  ["reactions", "hàng cảm xúc dưới khung (BubbleReactions)", ""],
  ["actions", "MessageActions hiện khi rê chuột, focus hoặc chạm vào tin, đè mép dưới phải khung", ""],
] as const
const PART_PROPS = [
  ["MessageReply", "blockquote trích tin được trả lời: viền trái 3 px border-brand, Text sm text-tertiary", ""],
  ["MessageActions", "cụm thao tác role toolbar (cần aria-label), Tab vào một lần, ← → đi giữa các nút: nền bg-primary-alt, bo 8, shadow-xl", ""],
  ["MessageAction: icon, accessibleLabel", "nút 20, icon 16 fg-quaternary; tên đọc bắt buộc. Màn cảm ứng: vùng bấm 32, các nút cách nhau 12", ""],
  ["MessageFile: icon, fileName, fileSize", "tệp đính kèm: icon 40 cách 12, tên Text sm Medium, dung lượng", ""],
  ["MessageAudio: duration, playing, onPlayingChange, playLabel", "tin thoại: nút phát 32 (aria-pressed), sóng âm trang trí, thời lượng", ""],
  ["MessageImage: children, fileName, fileSize", "ảnh 4:3 bo 6 (figure), tên và dung lượng dưới ảnh", ""],
  ["MessageVideo", "khung 16:9 bo 8 cho VideoPlayer size sm, hoặc thẻ video có controls và phụ đề", ""],
  ["MessageLinkCard: title, description", "thẻ tóm tắt liên kết: icon link, tiêu đề, mô tả", ""],
  ["MessageLinkPreview", "ảnh xem trước 1.91:1 (Open graph)", ""],
  ["MessageLink", "đường dẫn Text md text-brand-secondary", ""],
] as const

const CODE = `import ArrowTurnLeftIcon from "@healing-icons/react/outline/arrow-turn-left"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Message,
  MessageAction,
  MessageActions,
  MessageReply,
} from "@/components/ui/message"

<div role="log" aria-label="Kênh thiết kế">
  <Message
    name="Minh Tú"
    time="09:41"
    avatar={
      <Avatar size="md">
        <AvatarFallback>MT</AvatarFallback>
      </Avatar>
    }
  >
    Màn hình thanh toán xong chưa?
  </Message>
  <Message
    sent
    name="Bạn"
    time="09:42"
    status="read"
    actions={
      <MessageActions aria-label="Thao tác với tin">
        <MessageAction
          icon={<ArrowTurnLeftIcon className="rtl:-scale-x-100" />}
          accessibleLabel="Trả lời"
        />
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
│   ├── chữ
│   └── MessageFile · MessageAudio · MessageImage · MessageVideo · MessageLinkCard · MessageLinkPreview · MessageLink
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
      <MessageAction icon={<ArrowTurnLeftIcon className="rtl:-scale-x-100" />} accessibleLabel="Trả lời" />
      <MessageAction icon={<CopyIcon />} accessibleLabel="Sao chép" />
      <MessageAction icon={<DotsIcon />} accessibleLabel="Thêm" />
    </MessageActions>
  )
}

export default function MessagePage() {
  return (
    <ComponentDoc
      slug="message"
      status="Stable"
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
          <li>Trạng thái gửi là icon có tên (Sent, Read, Not delivered), không chỉ bằng màu.</li>
          <li>MessageActions hiện khi rê chuột, khi Tab vào trong tin, và khi chạm vào tin; chạm lần nữa hoặc chạm chỗ khác thì ẩn. Link, nút, ô nhập trong tin vẫn làm việc của nó. Mỗi nút có tên.</li>
          <li>Cụm thao tác là role=&quot;toolbar&quot;: Tab vào nút đầu, ← → đi giữa các nút (hết hàng thì quay vòng), Home, End tới hai đầu, Tab lần nữa là sang tin kế.</li>
          <li>Đang soạn (typing) là role=&quot;status&quot; tên &quot;Typing&quot;; ba chấm ngừng nháy khi bật giảm chuyển động.</li>
          <li>Tên người gửi, câu trong tin và câu trích đọc theo ngôn ngữ của chính nó: tin tiếng Ả Rập, Do Thái trong trang tiếng Việt vẫn từ phải sang trái.</li>
        </>
      }
      comparison={<ComparisonList current="message" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="thread" title="Luồng tin" note="Tin nhận: avatar 32 cách 12, khung bg-secondary góc trên trái vuông. Tin gửi: khung bg-primary góc trên phải vuông, trạng thái cạnh giờ. Rê chuột, Tab hoặc chạm vào tin để thấy cụm thao tác.">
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

          <Section level={3} id="attachments" title="Tệp, thoại, ảnh, video" note="file, audio: khung nền bg-primary đệm 12 ở cả tin nhận. image, video: không khung, ảnh 4:3 bo 6, video 16:9 bo 8.">
            <div className="flex w-full max-w-120 flex-col gap-3xl">
              <Message type="file" name="Minh Tú" time="10:10" avatar={<Face src="/examples/avatar-2.svg" initials="MT" />}>
                <MessageFile icon={<FileContentIcon className="text-fg-error-primary" />} fileName="Bao-gia-thang-12.pdf" fileSize="1,2 MB" />
              </Message>
              <Message type="audio" sent name="Bạn" time="10:11" status="unread">
                <AudioDemo />
              </Message>
              <Message type="image" name="Minh Tú" time="10:12" avatar={<Face src="/examples/avatar-2.svg" initials="MT" />}>
                <MessageImage fileName="phong-canh.png" fileSize="240 KB">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/examples/landscape.svg" alt="Ảnh phong cảnh núi và mặt trời" />
                </MessageImage>
              </Message>
              <Message type="video" sent name="Bạn" time="10:13" status="read">
                <MessageVideo>
                  <VideoDemo size="sm" label="Một ngày trên đồi" />
                </MessageVideo>
              </Message>
            </div>
          </Section>

          <Section level={3} id="links" title="Liên kết" note="link-minimal: thẻ tóm tắt (icon link, tiêu đề, mô tả) và đường dẫn. link-preview: ảnh xem trước 1.91:1 và đường dẫn. Khung đệm 12.">
            <div className="flex w-full max-w-120 flex-col gap-3xl">
              <Message type="link-minimal" name="Minh Tú" time="10:20" avatar={<Face src="/examples/avatar-2.svg" initials="MT" />}>
                <MessageLinkCard title="Healing UI" description="Thư viện component dựng từ design system Figma" />
                <MessageLink href="https://healing-ui.vercel.app">https://healing-ui.vercel.app</MessageLink>
              </Message>
              <Message type="link-preview" sent name="Bạn" time="10:21" status="read">
                <MessageLinkPreview>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/examples/landscape.svg" alt="" />
                </MessageLinkPreview>
                <MessageLink href="https://healing-ui.vercel.app/docs/components">https://healing-ui.vercel.app/docs/components</MessageLink>
              </Message>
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
          <li>shadcn Message là hàng sắp chỗ (avatar, đầu, chân) bọc quanh Bubble. Healing Message là tin dạng dòng có khung riêng theo Figma; tên, giờ, trạng thái gửi là prop.</li>
          <li>Chat dạng bong bóng dùng BubbleGroup của Bubble; trò chuyện với trợ lý dùng Assistant message.</li>
          <li>Thao tác (actions) hiện khi rê chuột, focus hoặc chạm vào tin để danh sách tin đỡ rối; shadcn đặt nút vào MessageFooter, luôn hiện.</li>
        </>
      }
      figmaDiff={
        <>
          <li>avatar, name, time, status, reactions, actions là prop, không tách phần con (MessageAvatar, MessageHeader…), vì phần nào cũng chỉ có một chỗ đặt.</li>
          <li>Đủ 9 type: message-reply là MessageReply trong children, writing là typing; các type còn lại là prop type kèm phần con tương ứng (MessageFile, MessageAudio, MessageImage, MessageVideo, MessageLinkCard, MessageLinkPreview, MessageLink).</li>
          <li>MessageVideo chỉ là khung; đặt VideoPlayer size sm (như Figma), hoặc thẻ video có controls và phụ đề, vào trong.</li>
          <li>Sóng âm của MessageAudio là trang trí cố định, không vẽ từ tệp âm thanh.</li>
          <li>actionsPanel là trạng thái thật (rê chuột, focus), không phải prop; Figma ẩn hàng cảm xúc khi hiện cụm thao tác, code đè cụm lên.</li>
          <li>Icon thao tác theo tên trong mô tả Figma (thêm cảm xúc, trả lời, sao chép, thêm); hình mẫu trong Figma là icon khác.</li>
        </>
      }
    />
  )
}
