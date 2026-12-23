import { TeamActivity } from "@/registry/healing/blocks/activity-feed-01/components/team-activity"

export default function Page() {
  return (
    <div className="bg-primary px-2xl py-5xl tablet:px-3xl">
      <div className="mx-auto max-w-90">
        <TeamActivity />
      </div>
    </div>
  )
}
