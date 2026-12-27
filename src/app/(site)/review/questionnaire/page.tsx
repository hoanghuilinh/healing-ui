"use client"

import * as React from "react"

import { Button } from "@/registry/healing/ui/button"
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/registry/healing/ui/questionnaire"

/**
 * Bộ câu hỏi mở ra khi danh sách câu hỏi còn đang tải (items trống), rồi mới có câu.
 * tests/questionnaire.spec.ts chạy trên trang này.
 */
const QUESTIONS = [
  { name: "goal", title: "Bạn dùng để làm gì?", choices: ["Học", "Làm việc"] },
  { name: "team", title: "Nhóm mấy người?", choices: ["Một", "Hơn một"] },
]

export default function QuestionnaireReview() {
  const [questions, setQuestions] = React.useState<typeof QUESTIONS>([])
  const [sent, setSent] = React.useState("")
  return (
    <div className="flex max-w-120 flex-col items-start gap-4xl p-4xl">
      <h1 className="text-lg font-semibold">Questionnaire</h1>
      <Button
        size="sm"
        hierarchy="secondary"
        onClick={() => setQuestions(QUESTIONS)}
      >
        Tải câu hỏi
      </Button>
      <Questionnaire
        aria-label="Khảo sát"
        items={questions}
        onComplete={(answers) => setSent(JSON.stringify(answers))}
      >
        <QuestionnaireProgress />
        {questions.map(({ name, title, choices }) => (
          <QuestionnaireItem key={name} name={name}>
            <QuestionnaireTitle level={2}>{title}</QuestionnaireTitle>
            <QuestionnaireChoices>
              {choices.map((choice) => (
                <QuestionnaireChoice key={choice} value={choice}>
                  {choice}
                </QuestionnaireChoice>
              ))}
            </QuestionnaireChoices>
          </QuestionnaireItem>
        ))}
        <QuestionnaireActions>
          <QuestionnairePrevious />
          <QuestionnaireSkip />
          <QuestionnaireNext />
          <QuestionnaireSubmit />
        </QuestionnaireActions>
      </Questionnaire>
      <p data-testid="sent">{sent}</p>
    </div>
  )
}
