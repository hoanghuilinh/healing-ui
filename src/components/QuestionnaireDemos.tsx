"use client"

import * as React from "react"

import { Button } from "@/registry/healing/ui/button"
import {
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
  type QuestionnaireAnswers,
} from "@/registry/healing/ui/questionnaire"

const ITEMS = [
  { name: "goal", required: true },
  { name: "platforms", multiple: true, required: true },
  { name: "deadline" },
] as const

/** Ba câu: chọn một có ô tự nhập, chọn nhiều, và câu bỏ qua được. */
export function QuestionnaireDemo({
  shortcuts = false,
}: {
  shortcuts?: boolean
}) {
  const [answers, setAnswers] = React.useState<QuestionnaireAnswers>()
  if (answers) {
    return (
      <div className="flex flex-col items-start gap-xl">
        <dl
          role="status"
          className="flex flex-col gap-xs text-sm text-secondary"
        >
          {Object.entries(answers).map(([name, value]) => (
            <div key={name} className="flex gap-xs">
              <dt className="font-medium">{name}:</dt>
              <dd>{value.length > 0 ? value.join(", ") : "Skipped"}</dd>
            </div>
          ))}
        </dl>
        <Button
          size="sm"
          hierarchy="secondary"
          onClick={() => setAnswers(undefined)}
        >
          Start again
        </Button>
      </div>
    )
  }
  return (
    <Questionnaire
      items={ITEMS}
      shortcuts={shortcuts}
      onComplete={setAnswers}
      className="max-w-(--width-md)"
    >
      <QuestionnaireProgress />
      <QuestionnaireItem name="goal">
        <QuestionnaireTitle>
          What should the first version do?
        </QuestionnaireTitle>
        <QuestionnaireDescription>
          Pick one. You can add more later.
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice
            value="book"
            description="Clients pick a time and get a reminder"
          >
            Book appointments
          </QuestionnaireChoice>
          <QuestionnaireChoice
            value="sell"
            description="A shop with cart and checkout"
          >
            Sell products
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireInput label="Something else" />
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="platforms">
        <QuestionnaireTitle>Where will people use it?</QuestionnaireTitle>
        <QuestionnaireDescription>
          Pick all that apply.
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="web">Web</QuestionnaireChoice>
          <QuestionnaireChoice value="phone">Phone</QuestionnaireChoice>
          <QuestionnaireChoice value="tablet">Tablet</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError>Pick at least one platform.</QuestionnaireError>
      </QuestionnaireItem>
      <QuestionnaireItem name="deadline">
        <QuestionnaireTitle>When do you need it?</QuestionnaireTitle>
        <QuestionnaireDescription>
          Skip this if there is no date yet.
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="month">This month</QuestionnaireChoice>
          <QuestionnaireChoice value="quarter">
            This quarter
          </QuestionnaireChoice>
        </QuestionnaireChoices>
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireSkip />
        <QuestionnaireNext />
        <QuestionnaireSubmit />
      </QuestionnaireActions>
    </Questionnaire>
  )
}
