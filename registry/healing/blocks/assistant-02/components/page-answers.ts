import {
  streamAnswer,
  type SampleAnswers,
} from "@/registry/healing/blocks/assistant-01/components/stream-answer"
import { LAUNCH } from "@/registry/healing/blocks/assistant-02/components/launch"

// Trả lời dựa trên trang đang mở. Khi nối máy chủ thật, gửi kèm nội dung hoặc địa chỉ trang trong lời gọi.

const list = (items: readonly string[]) =>
  items.map((item, i) => `${i + 1}. ${item}`).join("\n")

const ANSWERS: SampleAnswers = [
  [
    /\bsummar/i,
    `${LAUNCH.title} is planned for ${LAUNCH.when}.\n\n${LAUNCH.goal}\n\nThere are ${LAUNCH.todo.length} tasks left and ${LAUNCH.questions.length} open questions.`,
  ],
  [
    /\bquestions?\b/i,
    `These are still open:\n\n${list(LAUNCH.questions)}\n\nThe first one needs an owner before ${LAUNCH.when}.`,
  ],
  [
    /\b(draft|write)\b/i,
    `Hi everyone,\n\nThe new dashboard goes live on ${LAUNCH.when}. ${LAUNCH.change}\n\nReply here if you need a hand.`,
  ],
  [
    /\b(tasks?|left|todo|before)\b/i,
    `Before launch, the team still has to:\n\n${list(LAUNCH.todo)}`,
  ],
]

export const answerAboutPage = (prompt: string, signal: AbortSignal) =>
  streamAnswer(prompt, signal, ANSWERS)
