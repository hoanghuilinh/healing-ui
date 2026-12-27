"use client"

import * as React from "react"
import { flushSync } from "react-dom"

import { plainDigits } from "@/registry/healing/lib/digits"
import { asWritten } from "@/registry/healing/lib/inline-text"
import { useLabels } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"
import { Button, type ButtonProps } from "@/registry/healing/ui/button"
import { Checkbox } from "@/registry/healing/ui/checkbox"
import { CheckboxGroup } from "@/registry/healing/ui/checkbox-group"
import { ChoiceCard } from "@/registry/healing/ui/choice-card"
import { Field, FieldLabel } from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"
import { Kbd } from "@/registry/healing/ui/kbd"
import { RadioGroup, RadioGroupItem } from "@/registry/healing/ui/radio-group"

// Không có hình Figma (docs/mapping/questionnaire.md). Phần con như shadcn Questionnaire, dựng bằng Choice card, Radio group,
// Checkbox group sẵn có nên không cần gói @shadcn/react.

const LABELS = {
  progress: (current: number, count: number) =>
    `Question ${current} of ${count}`,
  required: "Answer this question to continue.",
  previous: "Previous",
  skip: "Skip",
  next: "Next",
  submit: "Submit",
}

type QuestionnaireQuestion = {
  name: string
  /** Phải trả lời mới đi tiếp. */
  required?: boolean
  /** Chọn nhiều đáp án. */
  multiple?: boolean
}

/** Câu trả lời theo tên câu hỏi; chữ tự nhập đứng cuối mảng. Câu bỏ qua là mảng rỗng. */
type QuestionnaireAnswers = Record<string, string[]>

type Answer = { choices: string[]; text: string }
const EMPTY: Answer = { choices: [], text: "" }
const toList = (answer: Answer) =>
  answer.text.trim()
    ? [...answer.choices, answer.text.trim()]
    : [...answer.choices]

type RootValue = {
  items: readonly QuestionnaireQuestion[]
  index: number
  answers: Record<string, Answer>
  invalid: boolean
  shortcuts: boolean
  setAnswer: (name: string, answer: Answer) => void
  go: (index: number) => void
  skip: () => void
}
const RootContext = React.createContext<RootValue | null>(null)
const ItemContext = React.createContext<{
  question: QuestionnaireQuestion
  titleId: string
  descriptionId: string
  errorId: string
} | null>(null)

function useRequired<T>(context: React.Context<T | null>, part: string): T {
  const value = React.useContext(context)
  if (!value) throw new Error(`${part} must be used inside <Questionnaire>.`)
  return value
}

type QuestionnaireProps = Omit<
  React.ComponentProps<"form">,
  "onChange" | "defaultValue"
> & {
  /** Thứ tự và luật của các câu hỏi. Nội dung từng câu đặt trong QuestionnaireItem cùng name. Còn trống khi câu hỏi đang tải. */
  items: readonly QuestionnaireQuestion[]
  /** Câu đang hiện (có điều khiển), tính từ 0. */
  index?: number
  defaultIndex?: number
  onIndexChange?: (index: number) => void
  /** Đáp án chọn sẵn (value của QuestionnaireChoice). */
  defaultAnswers?: QuestionnaireAnswers
  /** Trả lời xong câu cuối. Không truyền thì form gửi như bình thường (FormData theo name). */
  onComplete?: (answers: QuestionnaireAnswers) => void
  /** Bấm phím 1 đến 9 để chọn đáp án. Mặc định false. */
  shortcuts?: boolean
}

/** Bộ câu hỏi từng bước: trợ lý hỏi lại, khảo sát ngắn. Giữ câu trả lời, kiểm câu bắt buộc, đi tới, đi lui, bỏ qua. */
function Questionnaire({
  items,
  index: indexProp,
  defaultIndex = 0,
  onIndexChange,
  defaultAnswers,
  onComplete,
  shortcuts = false,
  className,
  children,
  onSubmit,
  onKeyDown,
  ref,
  ...props
}: QuestionnaireProps) {
  const formRef = React.useRef<HTMLFormElement>(null)
  React.useImperativeHandle(ref, () => formRef.current!, [])
  const [indexState, setIndexState] = React.useState(defaultIndex)
  const index = Math.max(0, Math.min(indexProp ?? indexState, items.length - 1))
  const [answers, setAnswers] = React.useState<Record<string, Answer>>(() =>
    Object.fromEntries(
      Object.entries(defaultAnswers ?? {}).map(([name, choices]) => [
        name,
        { choices, text: "" },
      ])
    )
  )
  const [invalid, setInvalid] = React.useState(false)
  const question = items[index]
  const last = index === items.length - 1
  const answered =
    !!question && toList(answers[question.name] ?? EMPTY).length > 0

  // Đổi câu: focus vào câu hỏi mới để bàn phím và trình đọc màn hình đi theo. Lần đầu không giật focus.
  const shown = React.useRef(index)
  React.useEffect(() => {
    if (shown.current === index) return
    shown.current = index
    formRef.current
      ?.querySelector<HTMLElement>("[data-slot=questionnaire-title]")
      ?.focus()
  }, [index])

  const go = (next: number) => {
    setInvalid(false)
    if (indexProp === undefined) setIndexState(next)
    onIndexChange?.(next)
  }
  const setAnswer = (name: string, answer: Answer) => {
    setInvalid(false)
    setAnswers((current) => ({ ...current, [name]: answer }))
  }
  const skip = () => {
    if (!question) return
    // Bỏ qua thì xoá câu trả lời đang có; ở câu cuối là gửi luôn.
    flushSync(() => setAnswer(question.name, EMPTY))
    if (last) formRef.current?.requestSubmit()
    else go(index + 1)
  }

  return (
    <RootContext.Provider
      value={{
        items,
        index,
        answers,
        invalid,
        shortcuts,
        setAnswer,
        go,
        skip,
      }}
    >
      <form
        ref={formRef}
        noValidate
        data-slot="questionnaire"
        className={cn("flex w-full min-w-0 flex-col gap-2xl", className)}
        onSubmit={(event) => {
          // Câu hỏi còn đang tải: chưa có gì để gửi.
          if (!question) return event.preventDefault()
          if (question.required && !answered) {
            event.preventDefault()
            setInvalid(true)
            formRef.current
              ?.querySelector<HTMLElement>(
                "[data-slot=questionnaire-item] :is([role=radio],[role=checkbox],input:not([type=radio],[type=checkbox],[aria-hidden=true]))"
              )
              ?.focus()
            return
          }
          if (!last) {
            event.preventDefault()
            go(index + 1)
            return
          }
          if (onComplete) {
            event.preventDefault()
            onComplete(
              Object.fromEntries(
                items.map(({ name }) => [name, toList(answers[name] ?? EMPTY)])
              )
            )
          }
          onSubmit?.(event)
        }}
        onKeyDown={(event) => {
          // Radio, Checkbox của Base UI chặn Enter trước khi tới form: chỉ dừng khi chính onKeyDown truyền vào chặn.
          const handled = event.defaultPrevented
          onKeyDown?.(event)
          if (!handled && event.defaultPrevented) return
          if (event.nativeEvent.isComposing || event.keyCode === 229) return
          if (event.ctrlKey || event.metaKey || event.altKey) return
          const target = event.target as HTMLElement
          // Phím bấm trong khung nổi mở từ câu hỏi (Select, Popover) cũng tới đây.
          if (!event.currentTarget.contains(target)) return
          const typing = target.matches("input, textarea, [contenteditable]")
          const key = plainDigits(event.key)
          if (
            event.key === "Enter" &&
            target.matches("[role=radio], [role=checkbox]")
          ) {
            event.preventDefault()
            formRef.current?.requestSubmit()
          } else if (shortcuts && !typing && /^[1-9]$/.test(key)) {
            const choice = formRef.current?.querySelectorAll<HTMLElement>(
              "[data-slot=questionnaire-choice] :is([role=radio],[role=checkbox])"
            )[Number(key) - 1]
            if (!choice) return
            event.preventDefault()
            choice.focus()
            choice.click()
          }
        }}
        {...props}
      >
        {/* Mọi câu trả lời, kể cả câu không còn hiện, đi cùng form. */}
        {items.flatMap(({ name }) =>
          toList(answers[name] ?? EMPTY).map((value) => (
            <input
              key={`${name}-${value}`}
              type="hidden"
              name={name}
              value={value}
            />
          ))
        )}
        {children}
      </form>
    </RootContext.Provider>
  )
}

type QuestionnaireProgressProps = Omit<
  React.ComponentProps<"p">,
  "children"
> & {
  /** Mặc định "Question 1 of 3". */
  formatLabel?: (current: number, count: number) => string
}

/** Đang ở câu thứ mấy. */
function QuestionnaireProgress({
  formatLabel,
  className,
  ...props
}: QuestionnaireProgressProps) {
  const labels = useLabels("questionnaire", LABELS)
  const { index, items } = useRequired(RootContext, "QuestionnaireProgress")
  if (!items.length) return null
  return (
    <p
      data-slot="questionnaire-progress"
      className={cn(
        "text-sm font-medium text-tertiary tabular-nums",
        className
      )}
      {...props}
    >
      {(formatLabel ?? labels.progress)(index + 1, items.length)}
    </p>
  )
}

type QuestionnaireItemProps = React.ComponentProps<"div"> & {
  /** Trùng với name trong items. */
  name: string
}

/** Một câu hỏi; chỉ câu đang tới mới hiện. */
function QuestionnaireItem({
  name,
  className,
  ...props
}: QuestionnaireItemProps) {
  const { items, index } = useRequired(RootContext, "QuestionnaireItem")
  const id = React.useId()
  const question = items[index]
  if (question?.name !== name) return null
  return (
    <ItemContext.Provider
      value={{
        question,
        titleId: `${id}-title`,
        descriptionId: `${id}-description`,
        errorId: `${id}-error`,
      }}
    >
      <div
        data-slot="questionnaire-item"
        className={cn("flex min-w-0 flex-col gap-md", className)}
        {...props}
      />
    </ItemContext.Provider>
  )
}

// id của câu hỏi, giải thích, lỗi do component đặt: nhóm đáp án trỏ tới chúng bằng aria-labelledby, aria-describedby.
type QuestionnaireTitleProps = Omit<React.ComponentProps<"h3">, "id"> & {
  /** Cấp tiêu đề theo trang. Mặc định 3. */
  level?: 2 | 3 | 4
}

/** Câu hỏi; là tên của nhóm đáp án và nhận focus khi chuyển câu. */
function QuestionnaireTitle({
  level = 3,
  className,
  children,
  ...props
}: QuestionnaireTitleProps) {
  const { titleId } = useRequired(ItemContext, "QuestionnaireTitle")
  const Tag = `h${level}` as const
  return (
    <Tag
      id={titleId}
      tabIndex={-1}
      data-slot="questionnaire-title"
      className={cn(
        "text-lg font-semibold text-pretty text-primary outline-none",
        className
      )}
      {...props}
    >
      {asWritten(children)}
    </Tag>
  )
}

/** Giải thích thêm dưới câu hỏi. */
function QuestionnaireDescription({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"p">, "id">) {
  const { descriptionId } = useRequired(ItemContext, "QuestionnaireDescription")
  return (
    <p
      id={descriptionId}
      data-slot="questionnaire-description"
      className={cn("text-sm text-pretty text-tertiary", className)}
      {...props}
    >
      {asWritten(children)}
    </p>
  )
}

/** Nhóm đáp án: chọn một (radio) hoặc nhiều (checkbox) theo items. */
function QuestionnaireChoices({
  className,
  children,
}: {
  className?: string
  children?: React.ReactNode
}) {
  const { answers, invalid, setAnswer } = useRequired(
    RootContext,
    "QuestionnaireChoices"
  )
  const { question, titleId, descriptionId, errorId } = useRequired(
    ItemContext,
    "QuestionnaireChoices"
  )
  const answer = answers[question.name] ?? EMPTY
  const shared = {
    invalid,
    "aria-labelledby": titleId,
    "aria-describedby": invalid ? `${descriptionId} ${errorId}` : descriptionId,
    className: cn("w-full gap-md pt-md [counter-reset:choice]", className),
    children,
  }
  return question.multiple ? (
    <CheckboxGroup
      {...shared}
      value={answer.choices}
      onValueChange={(choices) =>
        setAnswer(question.name, { ...answer, choices })
      }
    />
  ) : (
    <RadioGroup
      {...shared}
      aria-required={question.required ? true : undefined}
      value={answer.choices[0] ?? null}
      // Chọn một: đáp án có sẵn và chữ tự nhập loại trừ nhau.
      onValueChange={(value) =>
        setAnswer(question.name, { choices: [String(value)], text: "" })
      }
    />
  )
}

type QuestionnaireChoiceProps = {
  value: string
  children: React.ReactNode
  /** Dòng phụ dưới đáp án. */
  description?: React.ReactNode
  disabled?: boolean
  className?: string
}

/** Một đáp án: thẻ bấm được cả vùng. */
function QuestionnaireChoice({
  value,
  children,
  description,
  disabled,
  className,
}: QuestionnaireChoiceProps) {
  const { shortcuts } = useRequired(RootContext, "QuestionnaireChoice")
  const { question } = useRequired(ItemContext, "QuestionnaireChoice")
  return (
    <ChoiceCard
      data-slot="questionnaire-choice"
      size="sm"
      disabled={disabled}
      className={cn("w-full p-xl [counter-increment:choice]", className)}
      control={
        question.multiple ? (
          <Checkbox value={value} />
        ) : (
          <RadioGroupItem value={value} />
        )
      }
      title={children}
      badge={
        // Số thứ tự do CSS counter vẽ: không phải truyền chỉ số cho từng đáp án.
        shortcuts ? (
          <Kbd
            aria-hidden="true"
            className="before:content-[counter(choice)]"
          />
        ) : undefined
      }
      description={description}
    />
  )
}

type QuestionnaireInputProps = Omit<
  React.ComponentProps<typeof Input>,
  "value" | "defaultValue" | "onValueChange" | "name" | "size"
> & {
  /** Nhãn hiện trên ô, ví dụ "Another answer". */
  label: string
}

/** Ô tự nhập câu trả lời khác. Câu chọn một: gõ chữ thì bỏ chọn đáp án có sẵn. */
function QuestionnaireInput({ label, ...props }: QuestionnaireInputProps) {
  const { answers, setAnswer } = useRequired(RootContext, "QuestionnaireInput")
  const { question } = useRequired(ItemContext, "QuestionnaireInput")
  const answer = answers[question.name] ?? EMPTY
  return (
    <Field className="pt-xs">
      <FieldLabel>{label}</FieldLabel>
      <Input
        size="sm"
        value={answer.text}
        onValueChange={(text) =>
          setAnswer(question.name, {
            choices: question.multiple || !text ? answer.choices : [],
            text,
          })
        }
        {...props}
      />
    </Field>
  )
}

/** Lỗi khi câu bắt buộc chưa trả lời. */
function QuestionnaireError({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"p">, "id">) {
  const labels = useLabels("questionnaire", LABELS)
  const { invalid } = useRequired(RootContext, "QuestionnaireError")
  const { errorId } = useRequired(ItemContext, "QuestionnaireError")
  if (!invalid) return null
  return (
    <p
      id={errorId}
      role="alert"
      data-slot="questionnaire-error"
      className={cn("text-sm text-error-primary", className)}
      {...props}
    >
      {children ?? labels.required}
    </p>
  )
}

/** Hàng nút: lùi bên trái, bỏ qua và đi tiếp bên phải. */
function QuestionnaireActions({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="questionnaire-actions"
      className={cn(
        // Chữ nút dài không vừa một hàng: nút đi tiếp lên hàng trên, lùi và bỏ qua ở hàng dưới.
        "flex w-full flex-wrap-reverse items-center justify-end gap-md",
        className
      )}
      {...props}
    />
  )
}

type ActionProps = {
  children?: React.ReactNode
  className?: string
  disabled?: boolean
  size?: ButtonProps["size"]
  hierarchy?: "primary" | "secondary" | "tertiary"
}

/** Về câu trước; ẩn ở câu đầu. */
function QuestionnairePrevious({ children, className, ...props }: ActionProps) {
  const labels = useLabels("questionnaire", LABELS)
  const { index, go } = useRequired(RootContext, "QuestionnairePrevious")
  if (index === 0) return null
  return (
    <Button
      size="sm"
      hierarchy="secondary"
      className={cn("order-1 me-auto", className)}
      {...props}
      type="button"
      onClick={() => go(index - 1)}
    >
      {children ?? labels.previous}
    </Button>
  )
}

/** Bỏ qua câu này; chỉ hiện ở câu không bắt buộc. */
function QuestionnaireSkip({ children, className, ...props }: ActionProps) {
  const labels = useLabels("questionnaire", LABELS)
  const { items, index, skip } = useRequired(RootContext, "QuestionnaireSkip")
  const question = items[index]
  if (!question || question.required) return null
  return (
    <Button
      size="sm"
      hierarchy="tertiary"
      className={cn("order-2", className)}
      {...props}
      type="button"
      onClick={skip}
    >
      {children ?? labels.skip}
    </Button>
  )
}

/** Sang câu sau; ẩn ở câu cuối. */
function QuestionnaireNext({ children, className, ...props }: ActionProps) {
  const labels = useLabels("questionnaire", LABELS)
  const { items, index } = useRequired(RootContext, "QuestionnaireNext")
  if (index >= items.length - 1) return null
  return (
    <Button
      size="sm"
      className={cn("order-3", className)}
      {...props}
      type="submit"
    >
      {children ?? labels.next}
    </Button>
  )
}

/** Gửi; chỉ hiện ở câu cuối. */
function QuestionnaireSubmit({ children, className, ...props }: ActionProps) {
  const labels = useLabels("questionnaire", LABELS)
  const { items, index } = useRequired(RootContext, "QuestionnaireSubmit")
  if (index !== items.length - 1) return null
  return (
    <Button
      size="sm"
      className={cn("order-3", className)}
      {...props}
      type="submit"
    >
      {children ?? labels.submit}
    </Button>
  )
}

export {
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
}
export type {
  QuestionnaireAnswers,
  QuestionnaireChoiceProps,
  QuestionnaireInputProps,
  QuestionnaireItemProps,
  QuestionnaireProgressProps,
  QuestionnaireProps,
  QuestionnaireQuestion,
}
