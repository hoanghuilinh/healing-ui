import { ActivityByDay } from "@/registry/healing/blocks/activity-feed-02/components/activity-by-day"

export default function Page() {
  return (
    <div className="bg-primary px-2xl py-5xl tablet:px-3xl">
      <div className="mx-auto max-w-90">
        <ActivityByDay />
      </div>
    </div>
  )
}
