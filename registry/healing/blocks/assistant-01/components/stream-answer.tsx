export type SampleAnswers = readonly (readonly [RegExp, string])[]

// Câu trả lời mẫu, đến từng từ một. Thay bằng lời gọi tới máy chủ của bạn (fetch rồi đọc dần response.body), giữ nguyên signal
// để nút Dừng hoạt động.
const ANSWERS: SampleAnswers = [
  [
    /\bwrite\b/i,
    "Here's a first draft:\n\nHi everyone, the new dashboard goes live on Thursday at 10:00. Please check your saved filters before then, since the old ones won't carry over.\n\nShould I make it shorter, or a bit more formal?",
  ],
  [
    /\b(teach|learn|explain)\b/i,
    "Let's start with the main idea, then build on it.\n\nA design token is a named value, such as a color or a spacing step, that designers and developers share. Change the value once and every screen follows.\n\nWould you like to see one in code next?",
  ],
  [
    /\bimage\b/i,
    "There is one main subject in the center, with a soft background behind it.\n\nTell me what to look for, such as text, colors or contrast, and I'll go into more detail.",
  ],
  [
    /\bsummar/i,
    "Sure. Paste the text here and I'll pull out the main points, the decisions and the questions that are still open.",
  ],
]

const FALLBACK =
  "This is a sample answer. Connect your own model to get real ones, and the rest of this screen stays the same."

const wait = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    const id = window.setTimeout(resolve, ms)
    signal.addEventListener(
      "abort",
      () => {
        window.clearTimeout(id)
        reject(signal.reason as Error)
      },
      { once: true }
    )
  })

export async function* streamAnswer(
  prompt: string,
  signal: AbortSignal,
  answers = ANSWERS
): AsyncGenerator<string> {
  await wait(800, signal)
  if (!navigator.onLine) throw new Error("You're offline.")
  const answer = answers.find(([topic]) => topic.test(prompt))?.[1] ?? FALLBACK
  for (const word of answer.split(/(?<=\s)/)) {
    yield word
    await wait(40, signal)
  }
}
