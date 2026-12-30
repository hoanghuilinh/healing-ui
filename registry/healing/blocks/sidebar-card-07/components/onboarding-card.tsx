import CircleCheckIcon from "@healing-icons/react/outline/circle-check"
import CircleDashedIcon from "@healing-icons/react/outline/circle-dashed"

import { FeaturedCard } from "@/registry/healing/blocks/sidebar-card-01/components/featured-card"
import { Button } from "@/registry/healing/ui/button"
import { Progress } from "@/registry/healing/ui/progress"

const STEPS = [
  { title: "Create your account", done: true },
  { title: "Invite your team", done: true },
  { title: "Connect a data source", done: true },
  { title: "Publish a project", done: false },
]

// Figma .Nav featured card type=onboarding-steps. Số bước, thanh tiến độ và dấu tích cùng tính từ STEPS.
export function OnboardingCard() {
  const done = STEPS.filter((step) => step.done).length
  return (
    <FeaturedCard
      outline
      dismissible={false}
      title="Get started"
      aside={
        <span className="ms-auto text-quaternary">
          {done} of {STEPS.length} done
        </span>
      }
    >
      <Progress
        size="md"
        aria-label="Setup progress"
        value={(done / STEPS.length) * 100}
        className="-mt-xs"
      />
      <ul className="flex list-none flex-col gap-md p-0 text-sm font-medium text-tertiary">
        {STEPS.map((step) => (
          <li key={step.title} className="flex gap-sm">
            {step.done ? (
              <CircleCheckIcon className="size-5 shrink-0 text-(--color-check-icon-fg-brand)" />
            ) : (
              <CircleDashedIcon className="size-5 shrink-0 text-fg-quaternary" />
            )}
            <span className="min-w-0 flex-1">
              <span className="sr-only">
                {step.done ? "Done: " : "To do: "}
              </span>
              {step.title}
            </span>
          </li>
        ))}
      </ul>
      <Button
        size="sm"
        hierarchy="secondary"
        render={<a href="#/get-started" />}
        className="w-full"
      >
        Continue setup
      </Button>
    </FeaturedCard>
  )
}
