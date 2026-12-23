// Dữ liệu mẫu của hộp thư. Thay bằng dữ liệu của bạn, giữ nguyên kiểu: dòng xem trước và giờ trong danh sách suy từ tin cuối.

import { firstName } from "@/registry/healing/blocks/chat-01/components/names"

export type MediaItem = {
  /** Nội dung ảnh hoặc video, đọc bằng trình đọc màn hình. */
  alt: string
  kind?: "image" | "video"
  /** Không có src thì vẽ ô xám thay ảnh mẫu. */
  src?: string
}

export type StickerName = "like" | "love" | "laugh" | "party" | "fire"

export type MessageContent =
  | { type: "text"; text: string }
  | { type: "media"; items: readonly MediaItem[] }
  | { type: "file"; name: string; size: string; href?: string }
  | { type: "sticker"; sticker: StickerName }
  /** Không có duration là không ai nghe máy. */
  | { type: "call"; media: "audio" | "video"; duration?: string }

export type ChatMessage = {
  id: string
  /** Người gửi. Không có là tin của người đang dùng. */
  from?: string
  day: string
  time: string
  /** Người đang dùng đã thả tim. */
  loved?: boolean
} & MessageContent

export type Conversation = {
  id: string
  name: string
  /** Nhóm chat: những người còn lại trong nhóm. Tên người gửi hiện trên từng chuỗi tin. */
  members?: readonly string[]
  online?: boolean
  unread: number
  /** Đang có cuộc gọi: hiện trong danh sách và trên đầu hội thoại. */
  ongoingCall?: "audio" | "video"
  /** Người kia đã đọc tin cuối của mình. */
  read?: boolean
  messages: readonly ChatMessage[]
}

export const STICKERS: Record<StickerName, string> = {
  like: "Thumbs up",
  love: "Heart",
  laugh: "Laughing face",
  party: "Party popper",
  fire: "Fire",
}

/** Người chưa trò chuyện, hiện trong nút New message. */
export const CONTACTS = ["Ava Wright", "Kelly Williams", "Zahir Mays"]

const PHOTOS: readonly MediaItem[] = [
  { alt: "Guests arriving at the front entrance" },
  { alt: "Main stage before the doors opened" },
  { alt: "Olivia giving the opening talk" },
  { alt: "Product demo table with four phones" },
  { alt: "Audience during the questions" },
  { alt: "Team photo in front of the banner" },
  { alt: "Recap of the evening", kind: "video" },
]

export const CONVERSATIONS: readonly Conversation[] = [
  {
    id: "mai-tran",
    name: "Mai Tran",
    online: true,
    unread: 2,
    messages: [
      {
        id: "m1",
        day: "Yesterday",
        time: "17:20",
        type: "text",
        text: "Could we go over the invoice before Friday?",
      },
      {
        id: "m2",
        from: "Mai Tran",
        day: "Today",
        time: "10:38",
        type: "text",
        text: "Sure, I blocked an hour this afternoon.",
      },
      {
        id: "m3",
        from: "Mai Tran",
        day: "Today",
        time: "10:42",
        type: "text",
        text: "Are we still on for 3 PM?",
      },
    ],
  },
  {
    id: "phoenix-baker",
    name: "Phoenix Baker",
    online: true,
    unread: 0,
    read: true,
    messages: [
      {
        id: "p1",
        from: "Phoenix Baker",
        day: "Yesterday",
        time: "16:02",
        type: "text",
        text: "The photos from the launch event are ready.",
      },
      {
        id: "p2",
        from: "Phoenix Baker",
        day: "Yesterday",
        time: "16:02",
        type: "media",
        items: PHOTOS,
      },
      {
        id: "p3",
        day: "Yesterday",
        time: "16:10",
        type: "text",
        text: "These look great. Can I use the stage photo for the blog post?",
      },
      {
        id: "p4",
        from: "Phoenix Baker",
        day: "Yesterday",
        time: "16:11",
        type: "text",
        text: "Of course. The full-size files are in the shared folder.",
        loved: true,
      },
      {
        id: "p5",
        from: "Phoenix Baker",
        day: "Today",
        time: "09:10",
        type: "call",
        media: "audio",
      },
      {
        id: "p6",
        day: "Today",
        time: "09:24",
        type: "call",
        media: "audio",
        duration: "12 min",
      },
      {
        id: "p7",
        day: "Today",
        time: "10:15",
        type: "text",
        text: "Thanks for the call. I'll send you the draft this afternoon.",
      },
    ],
  },
  {
    id: "design-team",
    name: "Design team",
    members: ["Lana Steiner", "Demi Wilkinson"],
    unread: 0,
    ongoingCall: "video",
    messages: [
      {
        id: "d1",
        from: "Lana Steiner",
        day: "Today",
        time: "09:30",
        type: "text",
        text: "I pushed the new icon set to the library.",
      },
      {
        id: "d2",
        from: "Demi Wilkinson",
        day: "Today",
        time: "09:33",
        type: "text",
        text: "Looks good. Can we talk through the empty states?",
      },
      {
        id: "d3",
        from: "Lana Steiner",
        day: "Today",
        time: "09:48",
        type: "text",
        text: "Yes, starting a call now.",
      },
    ],
  },
  {
    id: "demi-wilkinson",
    name: "Demi Wilkinson",
    unread: 1,
    messages: [
      {
        id: "w1",
        day: "Yesterday",
        time: "11:05",
        type: "text",
        text: "Here is the brief for the new onboarding flow.",
      },
      {
        id: "w2",
        day: "Yesterday",
        time: "11:05",
        type: "file",
        name: "Onboarding brief.pdf",
        size: "1.2 MB",
      },
      {
        id: "w3",
        from: "Demi Wilkinson",
        day: "Today",
        time: "09:20",
        type: "call",
        media: "video",
      },
    ],
  },
  {
    id: "candice-wu",
    name: "Candice Wu",
    unread: 0,
    messages: [
      {
        id: "c1",
        from: "Candice Wu",
        day: "Yesterday",
        time: "14:30",
        type: "text",
        text: "Do you have time for a quick review?",
      },
      {
        id: "c2",
        from: "Candice Wu",
        day: "Yesterday",
        time: "14:45",
        type: "call",
        media: "video",
        duration: "34 min",
      },
    ],
  },
  {
    id: "natali-craig",
    name: "Natali Craig",
    online: true,
    unread: 0,
    read: true,
    messages: [
      {
        id: "n1",
        from: "Natali Craig",
        day: "Monday",
        time: "15:12",
        type: "text",
        text: "The workshop moved to Thursday at 10.",
      },
      {
        id: "n2",
        day: "Monday",
        time: "15:20",
        type: "text",
        text: "See you on Thursday.",
      },
    ],
  },
  {
    id: "drew-cano",
    name: "Drew Cano",
    unread: 0,
    messages: [
      {
        id: "r1",
        day: "Monday",
        time: "10:02",
        type: "text",
        text: "Try clearing the build cache first.",
      },
      {
        id: "r2",
        from: "Drew Cano",
        day: "Monday",
        time: "10:09",
        type: "text",
        text: "That fixed it, thank you.",
      },
      {
        id: "r3",
        from: "Drew Cano",
        day: "Monday",
        time: "10:09",
        type: "sticker",
        sticker: "like",
      },
    ],
  },
  {
    id: "orlando-diggs",
    name: "Orlando Diggs",
    unread: 0,
    messages: [
      {
        id: "o1",
        from: "Orlando Diggs",
        day: "Sunday",
        time: "18:40",
        type: "media",
        items: PHOTOS.slice(0, 3),
      },
    ],
  },
]

export type Preview = {
  /** Icon và màu của dòng xem trước (Figma Conversation item kind). */
  kind: "text" | "call" | "missed-call" | "ongoing-call"
  text: string
  time: string
}

const count = (n: number, one: string) => `${n} ${one}${n === 1 ? "" : "s"}`

function describe(message: ChatMessage) {
  switch (message.type) {
    case "text":
      return message.text
    case "media": {
      const videos = message.items.filter((i) => i.kind === "video").length
      if (videos === 0) return count(message.items.length, "photo")
      if (videos === message.items.length) return count(videos, "video")
      return count(message.items.length, "attachment")
    }
    case "file":
      return message.name
    case "sticker":
      return STICKERS[message.sticker]
    case "call": {
      const name = message.media === "audio" ? "Audio call" : "Video call"
      if (message.duration) return `${name} · ${message.duration}`
      return message.from ? "Missed call" : `${name} · No answer`
    }
  }
}

/** Dòng xem trước của một cuộc trò chuyện. */
export function previewOf(conversation: Conversation): Preview {
  const last = conversation.messages.at(-1)
  if (!last) return { kind: "text", text: "No messages yet", time: "" }
  const time = last.day === "Today" ? last.time : last.day
  if (conversation.ongoingCall) {
    return { kind: "ongoing-call", text: "Ongoing call…", time }
  }
  if (last.type === "call") {
    const missed = Boolean(last.from) && !last.duration
    return {
      kind: missed ? "missed-call" : "call",
      text: describe(last),
      time,
    }
  }
  const sender = last.from
    ? conversation.members
      ? `${firstName(last.from)}: `
      : ""
    : "You: "
  return { kind: "text", text: `${sender}${describe(last)}`, time }
}
