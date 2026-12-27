import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { QuestionnaireDemo } from "@/components/QuestionnaireDemos"
import { docMetadata } from "@/lib/page-metadata"
import { QUESTIONNAIRE_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata = docMetadata("/docs/components/questionnaire")

const ROOT = [
  [
    "items",
    "{ name, required?, multiple? }[]: thứ tự và luật của các câu",
    "bắt buộc",
  ],
  ["index, defaultIndex, onIndexChange", "câu đang hiện, tính từ 0", "0"],
  [
    "defaultAnswers",
    "Record<name, string[]>: giá trị của các đáp án chọn sẵn",
    "",
  ],
  [
    "onComplete",
    "(answers) => void, gọi khi xong câu cuối; không truyền thì form gửi như thường (FormData)",
    "",
  ],
  ["shortcuts", "phím 1 đến 9 chọn đáp án", "false"],
] as const
const CHOICE = [
  ["value", "giá trị gửi đi", "bắt buộc"],
  ["description", "dòng phụ", ""],
  ["disabled", "khoá đáp án", "false"],
] as const
const OTHER = [
  ["QuestionnaireProgress", "formatLabel(current, count)", '"Question 1 of 3"'],
  ["QuestionnaireItem", "name trùng items; chỉ câu đang tới hiện", ""],
  ["QuestionnaireTitle", "level 2 · 3 · 4", "3"],
  ["QuestionnaireInput", "label (bắt buộc) và props của Input", ""],
  [
    "QuestionnaireError",
    "chỉ hiện khi câu bắt buộc còn trống",
    '"Answer this question to continue."',
  ],
  [
    "QuestionnairePrevious, Skip, Next, Submit",
    "tự ẩn, hiện theo câu; children đổi chữ",
    '"Previous", "Skip", "Next", "Submit"',
  ],
] as const

const CODE = `import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire"

const items = [
  { name: "goal", required: true },
  { name: "platforms", multiple: true },
]

<Questionnaire items={items} onComplete={(answers) => console.log(answers)}>
  <QuestionnaireProgress />
  <QuestionnaireItem name="goal">
    <QuestionnaireTitle>What should the first version do?</QuestionnaireTitle>
    <QuestionnaireDescription>
      Pick one. You can add more later.
    </QuestionnaireDescription>
    <QuestionnaireChoices>
      <QuestionnaireChoice value="book">Book appointments</QuestionnaireChoice>
      <QuestionnaireChoice value="sell">Sell products</QuestionnaireChoice>
    </QuestionnaireChoices>
    <QuestionnaireInput label="Something else" />
    <QuestionnaireError />
  </QuestionnaireItem>
  <QuestionnaireItem name="platforms">
    <QuestionnaireTitle>Where will people use it?</QuestionnaireTitle>
    <QuestionnaireChoices>
      <QuestionnaireChoice value="web">Web</QuestionnaireChoice>
      <QuestionnaireChoice value="phone">Phone</QuestionnaireChoice>
    </QuestionnaireChoices>
  </QuestionnaireItem>
  <QuestionnaireActions>
    <QuestionnairePrevious />
    <QuestionnaireSkip />
    <QuestionnaireNext />
    <QuestionnaireSubmit />
  </QuestionnaireActions>
</Questionnaire>`

const COMPOSITION = `Questionnaire (form)
├── QuestionnaireProgress
├── QuestionnaireItem (mỗi câu một cái)
│   ├── QuestionnaireTitle
│   ├── QuestionnaireDescription
│   ├── QuestionnaireChoices (radiogroup hoặc nhóm checkbox)
│   │   └── QuestionnaireChoice
│   ├── QuestionnaireInput
│   └── QuestionnaireError
└── QuestionnaireActions
    ├── QuestionnairePrevious
    ├── QuestionnaireSkip
    └── QuestionnaireNext, QuestionnaireSubmit`

const COMPARE: readonly ComparisonItem[] = [
  ["choice-card", "một câu hỏi trong form thường, mọi câu hiện cùng lúc."],
  ["steps", "chỉ hiển thị tiến trình, không giữ câu trả lời."],
  ["confirmation", "một câu có hoặc không trước khi công cụ chạy."],
]

export default function QuestionnairePage() {
  return (
    <ComponentDoc
      slug="questionnaire"
      status="Stable"
      description={
        <p>
          Bộ câu hỏi từng bước, mỗi lần một câu: trợ lý AI hỏi lại cho rõ, khảo
          sát ngắn. Chọn một, chọn nhiều, tự nhập, bỏ qua, quay lại mà không mất
          câu trả lời.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>
            Đáp án là radiogroup hoặc nhóm checkbox có tên là câu hỏi và mô tả
            nối bằng aria-describedby.
          </li>
          <li>
            Đổi câu thì focus chuyển vào câu hỏi mới, trình đọc màn hình đọc
            ngay; lần tải đầu không giành focus.
          </li>
          <li>
            Mũi tên đổi đáp án (chọn một), Space chọn, Enter sang câu sau. Phím
            số chỉ bật khi đặt shortcuts và không chạy khi đang gõ chữ.
          </li>
          <li>
            Thiếu câu bắt buộc: lỗi có role alert, nối vào nhóm, focus về đáp án
            đầu tiên.
          </li>
          <li>Mỗi đáp án là thẻ bấm được cả vùng, cao tối thiểu 44.</li>
        </>
      }
      comparison={<ComparisonList current="questionnaire" items={COMPARE} />}
      examples={
        <>
          <Section
            level={3}
            id="demo"
            title="Demo"
            note="Câu 1 bắt buộc và có ô tự nhập, câu 2 chọn nhiều, câu 3 bỏ qua được."
          >
            <QuestionnaireDemo />
          </Section>
          <Section
            level={3}
            id="shortcuts"
            title="Phím số"
            note="shortcuts: bấm 1, 2, 3 khi focus trong bộ câu hỏi; số hiện cạnh đáp án."
          >
            <QuestionnaireDemo shortcuts />
          </Section>
        </>
      }
      api={[
        { name: "Questionnaire", rows: ROOT },
        { name: "QuestionnaireChoice", rows: CHOICE },
        { name: "Các phần khác", rows: OTHER },
      ]}
      shadcnMap={QUESTIONNAIRE_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>
            Không cần gói @shadcn/react: dựng từ Choice card, Radio group,
            Checkbox group có sẵn nên lỗi, khoá, vòng focus giống form.
          </li>
          <li>
            Phím tắt là số 1 đến 9, không có chữ cái, để không trùng phím gõ tìm
            của trình đọc màn hình.
          </li>
        </>
      }
    />
  )
}
