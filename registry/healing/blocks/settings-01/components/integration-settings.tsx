"use client"

import * as React from "react"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"

import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Button } from "@/registry/healing/ui/button"
import { ChoiceCard } from "@/registry/healing/ui/choice-card"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/registry/healing/ui/input-group"
import { SectionHeader } from "@/registry/healing/ui/page-header"
import { Switch } from "@/registry/healing/ui/switch"

// Nội dung tab Integrations của block settings-01 (Figma Settings page type integrations): Section header có Browse apps,
// ô tìm app (lọc ngay khi gõ), danh sách Switch card (ChoiceCard + Switch, Avatar lg đầu thẻ, tên, loại app, mô tả) cách 12.

const APPS = [
  { name: "Layers", kind: "Project management", hint: "Sync tasks and due dates with your workspace.", on: true },
  { name: "Quotient", kind: "Analytics", hint: "Send product events to your dashboards.", on: true },
  { name: "Hourglass", kind: "Time tracking", hint: "Log time against tasks automatically.", on: false },
  { name: "Command+R", kind: "Developer tools", hint: "Link pull requests to tasks and releases.", on: true },
  { name: "Sisyphus", kind: "Customer support", hint: "Turn support tickets into tasks.", on: false },
]

export function IntegrationSettings() {
  const [query, setQuery] = React.useState("")
  const q = query.trim().toLowerCase()
  const apps = APPS.filter((a) => !q || `${a.name} ${a.kind}`.toLowerCase().includes(q))
  return (
    <div className="flex flex-col gap-4xl">
      <SectionHeader
        size="md"
        title="Integrations"
        description="Connect the tools your team already uses."
        divider
        actions={
          <Button hierarchy="secondary" size="sm">
            Browse apps
          </Button>
        }
      />
      <InputGroup>
        <InputGroupAddon>
          <MagnifierIcon />
        </InputGroupAddon>
        <InputGroupInput type="search" aria-label="Search apps" placeholder="Search apps" value={query} onChange={(event) => setQuery(event.target.value)} />
      </InputGroup>
      <ul aria-label="Apps" className="flex flex-col gap-xl">
        {apps.map((a) => (
          <li key={a.name}>
            <ChoiceCard
              control={<Switch name={a.name} defaultChecked={a.on} />}
              controlPosition="end"
              icon={
                <Avatar size="lg">
                  <AvatarFallback>{a.name.slice(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
              }
              title={a.name}
              subtext={a.kind}
              description={a.hint}
            />
          </li>
        ))}
      </ul>
      <p role="status" className="text-sm text-tertiary empty:hidden">
        {apps.length === 0 ? `No apps match “${query}”.` : ""}
      </p>
    </div>
  )
}
