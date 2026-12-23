import { LAUNCH } from "@/registry/healing/blocks/assistant-02/components/launch"
import { Typeset } from "@/registry/healing/ui/typeset"

export function LaunchPlan() {
  return (
    <div className="px-2xl py-5xl tablet:px-4xl tablet:py-7xl">
      <Typeset size="sm" render={<article />} className="mx-auto">
        <h1>{LAUNCH.title}</h1>
        <p>
          Goes live on <strong>{LAUNCH.when}</strong>.
        </p>
        <h2>Goal</h2>
        <p>{LAUNCH.goal}</p>
        <h2>Before launch</h2>
        <ul>
          {LAUNCH.todo.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <h2>What changes for teams</h2>
        <p>{LAUNCH.change}</p>
        <h2>Open questions</h2>
        <ol>
          {LAUNCH.questions.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </Typeset>
    </div>
  )
}
