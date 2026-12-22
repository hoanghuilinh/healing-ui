import { ChartCard } from "@/registry/healing/ui/chart-card"
import { ScatterChart } from "@/registry/healing/ui/scatter-chart"

const CAMPAIGNS = (
  [
    ["Spring sale", "search", 4200, 310, 9800],
    ["Brand terms", "search", 1800, 240, 5200],
    ["Competitors", "search", 3600, 190, 6100],
    ["New arrivals", "search", 2700, 205, 5900],
    ["Holiday", "search", 5400, 405, 12400],
    ["Short videos", "social", 3900, 150, 14200],
    ["Creators", "social", 2900, 172, 8800],
    ["Retargeting", "social", 1500, 128, 3900],
    ["Giveaway", "social", 2200, 96, 9700],
    ["Welcome series", "email", 400, 142, 2600],
    ["Weekly news", "email", 700, 118, 4100],
    ["Win back", "email", 550, 64, 1900],
  ] as const
).map(([name, channel, spend, signUps, clicks]) => ({
  name,
  channel,
  spend,
  signUps,
  clicks,
}))

export function ScatterBubble() {
  return (
    <ChartCard title="Campaigns" description="Larger circles have more clicks">
      <ScatterChart
        data={CAMPAIGNS}
        x="spend"
        y="signUps"
        size="clicks"
        name="name"
        category="channel"
        config={{
          search: { label: "Search" },
          social: { label: "Social" },
          email: { label: "Email" },
        }}
        xAxisLabel="Spend"
        yAxisLabel="Sign-ups"
        sizeLabel="Clicks"
        valueFormatter={{ x: (value) => `$${value.toLocaleString("en-US")}` }}
        label="Spend and sign-ups of 12 campaigns. Email costs the least per sign-up"
      />
    </ChartCard>
  )
}
