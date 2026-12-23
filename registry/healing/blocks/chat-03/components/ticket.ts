// Dữ liệu mẫu của một yêu cầu hỗ trợ. Thay bằng dữ liệu của bạn, giữ nguyên kiểu.

export type TicketFile = { name: string; size: string; href?: string }

export type TicketMessage = {
  id: string
  from: string
  /** Bên hỗ trợ gửi. */
  sent?: boolean
  /** Khách đã đọc câu trả lời. */
  read?: boolean
  time: string
  text: string
  /** Chữ của tin đang được trả lời. */
  quote?: string
  files?: readonly TicketFile[]
  liked?: boolean
}

export const TICKET = {
  number: "#4821",
  subject: "Wrong company name on our invoice",
  customer: "Phoenix Baker",
}

export const MESSAGES: readonly TicketMessage[] = [
  {
    id: "1",
    from: TICKET.customer,
    time: "Mon 09:12",
    text: "Hi, our October invoice still shows our old company name. Could you send us a corrected copy?",
    files: [{ name: "Invoice 1024.pdf", size: "128 KB" }],
  },
  {
    id: "2",
    from: "Lana Steiner",
    sent: true,
    read: true,
    time: "Mon 09:40",
    text: "Thanks for letting us know. What is the new legal name, exactly as it should appear on the invoice?",
  },
  {
    id: "3",
    from: TICKET.customer,
    time: "Today 08:55",
    quote:
      "What is the new legal name, exactly as it should appear on the invoice?",
    text: "It's Baker & Sons Studio Ltd. The address stays the same.",
  },
]

/** Tên đứng ở câu trả lời. Tên đầu là người đang dùng. */
export const SENDERS = ["Lana Steiner", "Support team"]

/** Câu trả lời mẫu trong nút Shortcuts, chèn vào chỗ con trỏ. */
export const SHORTCUTS = [
  {
    title: "Ask for details",
    text: "Could you send us a screenshot and the email address on the account?",
  },
  {
    title: "Invoice corrected",
    text: "We've corrected the invoice and sent a new copy to your billing email.",
  },
  {
    title: "Follow up tomorrow",
    text: "I'm checking this with our billing team and will get back to you by tomorrow.",
  },
]
